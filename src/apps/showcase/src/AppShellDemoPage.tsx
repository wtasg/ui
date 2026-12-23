import * as React from "react";
import { CreditCard, Home, Settings, Users } from "lucide-react";
import {
    AppShell,
    Button,
    NotificationCenter,
    Sidebar,
    WorkspaceSwitcher,
    createAppCommandItems,
    type NotificationItem,
    type SidebarNavGroup,
    type WorkspaceOption,
} from "@wtasnorg/ui";

const WORKSPACES: WorkspaceOption[] = [
    { id: "acme", name: "Acme Corp", role: "Owner" },
    { id: "northwind", name: "Northwind", role: "Admin" },
    { id: "globex", name: "Globex", role: "Member" },
];

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
    {
        id: "n1",
        title: "Production deploy succeeded",
        description: "Release v0.7.0 is live.",
        timestamp: "3m ago",
        read: false,
    },
    {
        id: "n2",
        title: "Invoice paid",
        description: "Monthly Team plan renewed.",
        timestamp: "2h ago",
        read: true,
    },
];

export default function AppShellDemoPage() {
    const [activeRoute, setActiveRoute] = React.useState("overview");
    const [activeWorkspace, setActiveWorkspace] = React.useState("acme");
    const [mobileOpen, setMobileOpen] = React.useState(false);
    const [commandOpen, setCommandOpen] = React.useState(false);
    const [notifications, setNotifications] = React.useState(INITIAL_NOTIFICATIONS);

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
                    badge: "12",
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
        workspaces: WORKSPACES,
        onSelectWorkspace: (ws) => setActiveWorkspace(ws.id),
    });

    return (
        <div className="space-y-6">
            <header>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-700">
                    App Shell &amp; Navigation Kit
                </p>
                <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-neutral-900">
                    AppShell, Sidebar, WorkspaceSwitcher &amp; NotificationCenter
                </h1>
                <p className="mt-1 max-w-2xl text-sm text-neutral-600">
                    Composable authenticated application shell with collapsible rail, mobile drawer
                    fallback, workspace switcher, notification feed, and Command Palette wiring.
                </p>
            </header>

            <div className="rounded-xl border border-neutral-200 bg-white shadow-subtle">
                <AppShell
                    className="min-h-[30rem]"
                    onOpenMobileNav={() => setMobileOpen(true)}
                    commandItems={commandItems}
                    commandOpen={commandOpen}
                    onCommandOpenChange={setCommandOpen}
                    sidebar={
                        <Sidebar
                            groups={navGroups}
                            persistenceKey="wtasg-showcase-sidebar-collapsed"
                            mobileOpen={mobileOpen}
                            onMobileOpenChange={setMobileOpen}
                            header={
                                <WorkspaceSwitcher
                                    workspaces={WORKSPACES}
                                    activeWorkspaceId={activeWorkspace}
                                    onSelectWorkspace={(ws) => setActiveWorkspace(ws.id)}
                                />
                            }
                        />
                    }
                    header={
                        <div className="flex w-full items-center justify-between gap-2">
                            <span className="text-sm font-semibold capitalize text-neutral-900">
                                {activeRoute}
                            </span>
                            <div className="flex items-center gap-2">
                                <Button
                                    size="xs"
                                    priority="secondary"
                                    onClick={() => setCommandOpen(true)}
                                >
                                    Commands
                                </Button>
                                <NotificationCenter
                                    notifications={notifications}
                                    onMarkAsRead={(id) =>
                                        setNotifications((prev) =>
                                            prev.map((n) =>
                                                n.id === id ? { ...n, read: true } : n,
                                            ),
                                        )
                                    }
                                    onMarkAllRead={() =>
                                        setNotifications((prev) =>
                                            prev.map((n) => ({ ...n, read: true })),
                                        )
                                    }
                                />
                            </div>
                        </div>
                    }
                    inspector={
                        <div className="space-y-2 text-xs text-neutral-600">
                            <p className="font-semibold text-neutral-900">Inspector</p>
                            <p>Workspace: {activeWorkspace}</p>
                            <p>Section: {activeRoute}</p>
                        </div>
                    }
                >
                    <div className="space-y-2">
                        <h2 className="text-xl font-bold capitalize text-neutral-900">
                            {activeRoute}
                        </h2>
                        <p className="text-sm text-neutral-600">
                            Try collapsing the sidebar, switching workspaces, opening notifications,
                            or pressing the Commands button.
                        </p>
                    </div>
                </AppShell>
            </div>
        </div>
    );
}
