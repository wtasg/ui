import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import {
    AppShell,
    NotificationCenter,
    Sidebar,
    WorkspaceSwitcher,
    createAppCommandItems,
    type NotificationItem,
    type SidebarNavGroup,
    type WorkspaceOption,
} from "../../src/packages/ui/src/layouts";

afterEach(() => {
    window.localStorage.clear();
});

const UNSAFE_SCRIPT_URL = ["javascript", "alert(1)"].join(":");

const navGroups: SidebarNavGroup[] = [
    {
        id: "main",
        label: "General",
        items: [
            { id: "home", label: "Dashboard", href: "/dashboard", active: true },
            { id: "unsafe", label: "Unsafe", href: UNSAFE_SCRIPT_URL },
            { id: "billing", label: "Billing", href: "/billing", badge: "Pro" },
        ],
    },
];

const workspaces: WorkspaceOption[] = [
    { id: "acme", name: "Acme Corp", role: "Owner" },
    { id: "globex", name: "Globex", role: "Admin" },
];

const notifications: NotificationItem[] = [
    {
        id: "n1",
        title: "Build succeeded",
        description: "Production deploy finished",
        timestamp: "2m ago",
        read: false,
        href: "https://example.com/builds/1",
    },
    {
        id: "n2",
        title: "Unsafe link",
        timestamp: "5m ago",
        read: true,
        href: UNSAFE_SCRIPT_URL,
    },
];

describe("Sidebar", () => {
    it("sanitizes unsafe hrefs, toggles collapse, and persists state", () => {
        const { unmount } = render(
            <Sidebar groups={navGroups} persistenceKey="test-sidebar-collapse" />,
        );

        const dashboardLink = screen.getByRole("link", { name: "Dashboard" });
        expect(dashboardLink.getAttribute("aria-current")).toBe("page");

        // Unsafe javascript: href is dropped and rendered as a button instead of <a>
        expect(screen.queryByRole("link", { name: "Unsafe" })).toBeNull();
        expect(screen.getByRole("button", { name: "Unsafe" })).toBeTruthy();

        fireEvent.click(screen.getByRole("button", { name: "Collapse sidebar" }));
        expect(document.querySelector("[data-sidebar]")?.getAttribute("data-collapsed")).toBe(
            "true",
        );
        unmount();

        render(<Sidebar groups={navGroups} persistenceKey="test-sidebar-collapse" />);
        expect(document.querySelector("[data-sidebar]")?.getAttribute("data-collapsed")).toBe(
            "true",
        );
    });
});

describe("WorkspaceSwitcher", () => {
    it("filters workspaces, switches active workspace, and invokes create action", () => {
        const onSelectWorkspace = vi.fn();
        const onCreateWorkspace = vi.fn();

        render(
            <WorkspaceSwitcher
                workspaces={workspaces}
                activeWorkspaceId="acme"
                onSelectWorkspace={onSelectWorkspace}
                onCreateWorkspace={onCreateWorkspace}
            />,
        );

        fireEvent.click(
            screen.getByRole("button", { name: "Switch workspace, current: Acme Corp" }),
        );
        fireEvent.change(screen.getByLabelText("Search workspaces..."), {
            target: { value: "Globex" },
        });
        fireEvent.click(screen.getByRole("button", { name: /Globex/i }));
        expect(onSelectWorkspace).toHaveBeenCalledWith(workspaces[1]);

        fireEvent.click(
            screen.getByRole("button", { name: "Switch workspace, current: Acme Corp" }),
        );
        fireEvent.click(screen.getByRole("button", { name: "Create workspace" }));
        expect(onCreateWorkspace).toHaveBeenCalledTimes(1);
    });
});

describe("NotificationCenter", () => {
    it("shows unread count, sanitizes links, and calls mark-read callbacks", () => {
        const onMarkAsRead = vi.fn();
        const onMarkAllRead = vi.fn();

        render(
            <NotificationCenter
                notifications={notifications}
                onMarkAsRead={onMarkAsRead}
                onMarkAllRead={onMarkAllRead}
            />,
        );

        fireEvent.click(screen.getByRole("button", { name: "Notifications (1 unread)" }));
        expect(screen.getByRole("link", { name: "Build succeeded" })).toBeTruthy();
        expect(screen.queryByRole("link", { name: "Unsafe link" })).toBeNull();

        fireEvent.click(screen.getByRole("button", { name: "Mark Build succeeded as read" }));
        expect(onMarkAsRead).toHaveBeenCalledWith("n1");

        fireEvent.click(screen.getByRole("button", { name: "Mark all read" }));
        expect(onMarkAllRead).toHaveBeenCalledTimes(1);
    });
});

describe("AppShell and createAppCommandItems", () => {
    it("renders semantic landmarks, skip link, and command items helper", () => {
        const onSelectWorkspace = vi.fn();
        const onToggleTheme = vi.fn();
        const onNavigate = vi.fn();

        const commands = createAppCommandItems({
            navGroups,
            workspaces,
            onSelectWorkspace,
            onNavigate,
            onToggleTheme,
        });

        render(
            <AppShell
                header={<span>Top Bar</span>}
                sidebar={<Sidebar groups={navGroups} />}
                inspector={<div>Inspector Panel</div>}
                footer={<div>Dock Footer</div>}
                onOpenMobileNav={vi.fn()}
                commandItems={commands}
            >
                <h1>Main View</h1>
            </AppShell>,
        );

        expect(screen.getByText("Skip to main content")).toBeTruthy();
        expect(screen.getByRole("banner")).toBeTruthy();
        expect(screen.getByRole("main")).toBeTruthy();
        expect(screen.getByRole("complementary", { name: "Inspector" })).toBeTruthy();
        expect(screen.getByRole("contentinfo")).toBeTruthy();

        // href-only item navigates via onNavigate; unsafe javascript: URL is dropped
        const billingCmd = commands.find((c) => c.label === "Billing");
        expect(billingCmd).toBeTruthy();
        billingCmd?.onSelect?.();
        expect(onNavigate).toHaveBeenCalledWith("/billing");
        expect(commands.find((c) => c.label === "Unsafe")).toBeUndefined();

        expect(commands.some((c) => c.label === "Switch workspace: Globex")).toBe(true);
        expect(commands.some((c) => c.label === "Toggle color theme")).toBe(true);

        // Global Cmd/Ctrl+K opens CommandPalette
        fireEvent.keyDown(window, { key: "k", ctrlKey: true });
        expect(screen.getByRole("combobox", { name: "Command palette" })).toBeTruthy();
    });

    it("runs both onSelect and onNavigate when a nav item has both", () => {
        const onSelect = vi.fn();
        const onNavigate = vi.fn();
        const commands = createAppCommandItems({
            navGroups: [
                {
                    id: "both",
                    items: [{ id: "docs", label: "Docs", href: "/docs", onSelect }],
                },
            ],
            onNavigate,
        });

        commands[0]?.onSelect?.();
        expect(onSelect).toHaveBeenCalledTimes(1);
        expect(onNavigate).toHaveBeenCalledWith("/docs");
    });

    it("unmounts desktop aside when inspector drawer opens and hides inspector-only header at xl+", () => {
        render(
            <AppShell inspector={<div data-testid="inspector-content">Inspector Body</div>}>
                <p>Main</p>
            </AppShell>,
        );

        const header = screen.getByRole("banner");
        expect(header.className).toContain("xl:hidden");
        expect(screen.getAllByTestId("inspector-content")).toHaveLength(1);

        fireEvent.click(screen.getByRole("button", { name: "Toggle Inspector" }));
        expect(screen.queryByRole("complementary", { name: "Inspector" })).toBeNull();
        expect(screen.getAllByTestId("inspector-content")).toHaveLength(1);
    });
});
