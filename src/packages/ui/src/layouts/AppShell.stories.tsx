import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { Home, CreditCard, Settings, Users } from "lucide-react";
import componentMeta from "../component-meta.json";
import {
    AppShell,
    NotificationCenter,
    Sidebar,
    WorkspaceSwitcher,
    createAppCommandItems,
    Button,
    type NotificationItem,
    type SidebarNavGroup,
    type WorkspaceOption,
} from "@repo/ui";

const workspaces: WorkspaceOption[] = [
    { id: "acme", name: "Acme Corp", role: "Owner" },
    { id: "northwind", name: "Northwind", role: "Admin" },
    { id: "globex", name: "Globex", role: "Member" },
];

const initialNotifications: NotificationItem[] = [
    {
        id: "n1",
        title: "Deployment completed",
        description: "v0.7.0 is live in production.",
        timestamp: "5m ago",
        read: false,
    },
    {
        id: "n2",
        title: "New team member",
        description: "Ada Lovelace joined Acme Corp.",
        timestamp: "1h ago",
        read: true,
    },
];

function AppShellWorkbench() {
    const [activeRoute, setActiveRoute] = React.useState("overview");
    const [activeWs, setActiveWs] = React.useState("acme");
    const [mobileOpen, setMobileOpen] = React.useState(false);
    const [commandOpen, setCommandOpen] = React.useState(false);
    const [notifications, setNotifications] = React.useState(initialNotifications);

    const navGroups: SidebarNavGroup[] = [
        {
            id: "main",
            label: "Workspace",
            items: [
                {
                    id: "overview",
                    label: "Overview",
                    icon: <Home className="h-4 w-4" />,
                    active: activeRoute === "overview",
                    onSelect: () => setActiveRoute("overview"),
                },
                {
                    id: "team",
                    label: "Team",
                    icon: <Users className="h-4 w-4" />,
                    badge: "8",
                    active: activeRoute === "team",
                    onSelect: () => setActiveRoute("team"),
                },
                {
                    id: "billing",
                    label: "Billing",
                    icon: <CreditCard className="h-4 w-4" />,
                    active: activeRoute === "billing",
                    onSelect: () => setActiveRoute("billing"),
                },
            ],
        },
        {
            id: "system",
            label: "System",
            items: [
                {
                    id: "settings",
                    label: "Settings",
                    icon: <Settings className="h-4 w-4" />,
                    active: activeRoute === "settings",
                    onSelect: () => setActiveRoute("settings"),
                },
            ],
        },
    ];

    const commandItems = createAppCommandItems({
        navGroups,
        workspaces,
        onSelectWorkspace: (ws) => setActiveWs(ws.id),
    });

    return (
        <>
            <AppShell
                className="min-h-[30rem] rounded-xl border border-border"
                onOpenMobileNav={() => setMobileOpen(true)}
                commandItems={commandItems}
                commandOpen={commandOpen}
                onCommandOpenChange={setCommandOpen}
                sidebar={
                    <Sidebar
                        groups={navGroups}
                        mobileOpen={mobileOpen}
                        onMobileOpenChange={setMobileOpen}
                        header={
                            <WorkspaceSwitcher
                                workspaces={workspaces}
                                activeWorkspaceId={activeWs}
                                onSelectWorkspace={(ws) => setActiveWs(ws.id)}
                            />
                        }
                    />
                }
                header={
                    <div className="flex w-full items-center justify-between gap-2">
                        <span className="text-sm font-semibold capitalize">{activeRoute}</span>
                        <div className="flex items-center gap-2">
                            <Button
                                size="xs"
                                priority="secondary"
                                onClick={() => setCommandOpen(true)}
                            >
                                Cmd+K
                            </Button>
                            <NotificationCenter
                                notifications={notifications}
                                onMarkAsRead={(id) =>
                                    setNotifications((prev) =>
                                        prev.map((item) =>
                                            item.id === id ? { ...item, read: true } : item,
                                        ),
                                    )
                                }
                                onMarkAllRead={() =>
                                    setNotifications((prev) =>
                                        prev.map((item) => ({ ...item, read: true })),
                                    )
                                }
                            />
                        </div>
                    </div>
                }
                inspector={
                    <div className="space-y-2 text-xs text-muted-foreground">
                        <p className="font-semibold text-foreground">Inspector</p>
                        <p>Active workspace: {activeWs}</p>
                        <p>Active route: {activeRoute}</p>
                    </div>
                }
            >
                <div className="space-y-2">
                    <h1 className="text-xl font-bold capitalize">{activeRoute}</h1>
                    <p className="text-sm text-muted-foreground">
                        Authenticated SaaS shell with collapsible sidebar, workspace switcher,
                        notification center, and Command Palette wiring.
                    </p>
                </div>
            </AppShell>
        </>
    );
}

const meta = {
    title: "Layouts/AppShell",
    component: AppShellWorkbench,
    parameters: {
        status: componentMeta.status.AppShell,
        layout: "fullscreen",
    },
} satisfies Meta<typeof AppShellWorkbench>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByRole("heading", { name: "overview" })).toBeVisible();
        await userEvent.click(canvas.getByRole("button", { name: /Billing/i }));
        await expect(canvas.getByRole("heading", { name: "billing" })).toBeVisible();
    },
};

export const SidebarStandalone: Story = {
    parameters: {
        status: componentMeta.status.Sidebar,
    },
    render: () => (
        <div className="flex h-80 border border-border">
            <Sidebar
                groups={[
                    {
                        id: "demo",
                        label: "Menu",
                        items: [
                            {
                                id: "a",
                                label: "Dashboard",
                                icon: <Home className="h-4 w-4" />,
                                active: true,
                            },
                            { id: "b", label: "Settings", icon: <Settings className="h-4 w-4" /> },
                        ],
                    },
                ]}
            />
            <div className="flex-1 p-4 text-sm text-muted-foreground">Content area</div>
        </div>
    ),
};

export const SwitcherAndNotifications: Story = {
    parameters: {
        status: componentMeta.status.WorkspaceSwitcher,
    },
    render: () => (
        <div className="flex items-center gap-3 p-6">
            <div className="w-56">
                <WorkspaceSwitcher
                    workspaces={workspaces}
                    activeWorkspaceId="acme"
                    onSelectWorkspace={() => undefined}
                    onCreateWorkspace={() => undefined}
                />
            </div>
            <NotificationCenter
                notifications={initialNotifications}
                onMarkAsRead={() => undefined}
                onMarkAllRead={() => undefined}
            />
        </div>
    ),
};
