import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import componentMeta from "../component-meta.json";
import {
    Alert,
    AlertDescription,
    AlertTitle,
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
    Grid,
    PanelDockProvider,
    PanelDockTray,
    usePanelDock,
} from "@repo/ui";

function DockCountBadge() {
    const dock = usePanelDock();
    return (
        <p className="text-xs text-neutral-500 dark:text-neutral-400">
            Docked in footer tray: <strong>{dock?.entries.length ?? 0}</strong>
        </p>
    );
}

const meta = {
    title: "Components/PanelDock",
    component: PanelDockProvider,
    subcomponents: { PanelDockTray },
    parameters: {
        status: componentMeta.status.PanelDock,
        layout: "padded",
    },
    args: {
        children: null,
    },
} satisfies Meta<typeof PanelDockProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => (
        <PanelDockProvider>
            <div className="space-y-4">
                <DockCountBadge />
                <Alert
                    variant="info"
                    panel={{ title: "Status Notice", minimizable: true, closeable: true }}
                >
                    <AlertTitle>Floating footer dock</AlertTitle>
                    <AlertDescription>
                        Minimize or close any panel below to move its restore trigger into the
                        floating footer menu.
                    </AlertDescription>
                </Alert>

                <Grid cols={2} gap="default">
                    <Card
                        panel={{
                            title: "Revenue",
                            floatable: true,
                            maximizable: true,
                            minimizable: true,
                            closeable: true,
                        }}
                        className="border-0 shadow-none"
                    >
                        <CardHeader>
                            <CardTitle>$48,290</CardTitle>
                            <CardDescription>Monthly recurring revenue</CardDescription>
                        </CardHeader>
                        <CardContent className="pt-2 text-sm text-neutral-600 dark:text-neutral-300">
                            Close or minimize me to see me in the footer dock.
                        </CardContent>
                    </Card>

                    <Card
                        panel={{
                            title: "Activity",
                            minimizable: true,
                            closeable: true,
                            defaultMinimized: true,
                        }}
                        className="border-0 shadow-none"
                    >
                        <CardHeader>
                            <CardTitle>Recent activity</CardTitle>
                            <CardDescription>Starts minimized in the footer dock.</CardDescription>
                        </CardHeader>
                        <CardContent className="pt-2 text-sm text-neutral-600 dark:text-neutral-300">
                            12 new deployments completed today.
                        </CardContent>
                    </Card>
                </Grid>
            </div>
        </PanelDockProvider>
    ),
};

export const StandaloneTray: Story = {
    render: () => (
        <PanelDockProvider showTray={false}>
            <div className="space-y-4">
                <Card
                    panel={{
                        title: "Custom Tray Panel",
                        minimizable: true,
                        closeable: true,
                        defaultClosed: true,
                    }}
                >
                    <CardHeader>
                        <CardTitle>Restored!</CardTitle>
                    </CardHeader>
                </Card>
                <PanelDockTray />
            </div>
        </PanelDockProvider>
    ),
};

export const GroupedDrawers: Story = {
    name: "Grouped Drawers (2+ per status)",
    render: () => (
        <PanelDockProvider>
            <div className="space-y-4">
                <p className="text-sm text-neutral-600 dark:text-neutral-300">
                    When 2 or more panels are minimized or closed, the floating footer dock groups
                    each status into an expandable drawer.
                </p>
                <Card
                    panel={{ title: "Metrics", minimizable: true, defaultMinimized: true }}
                    className="border-0 shadow-none"
                >
                    <CardContent className="p-4">Metrics body</CardContent>
                </Card>
                <Card
                    panel={{ title: "Logs", minimizable: true, defaultMinimized: true }}
                    className="border-0 shadow-none"
                >
                    <CardContent className="p-4">Logs body</CardContent>
                </Card>
                <Card
                    panel={{ title: "Alerts", closeable: true, defaultClosed: true }}
                    className="border-0 shadow-none"
                >
                    <CardContent className="p-4">Alerts body</CardContent>
                </Card>
                <Card
                    panel={{ title: "Billing", closeable: true, defaultClosed: true }}
                    className="border-0 shadow-none"
                >
                    <CardContent className="p-4">Billing body</CardContent>
                </Card>
            </div>
        </PanelDockProvider>
    ),
    play: async () => {
        const body = within(document.body);
        const tray = body.getByRole("region", { name: "Minimized and closed panels" });
        const trayScope = within(tray);

        await userEvent.click(trayScope.getByRole("button", { name: "Minimized panels (2)" }));
        const minDrawer = document.querySelector("[data-panel-dock-drawer='minimized']");
        await expect(minDrawer).not.toBeNull();
        await userEvent.click(
            within(minDrawer as HTMLElement).getByRole("button", { name: "Restore Metrics" }),
        );
        await expect(trayScope.getByRole("button", { name: "Restore Logs" })).toBeVisible();

        // Re-minimize Metrics so the story ends in its initial grouped state.
        const [metricsMinimize] = body.getAllByRole("button", { name: "Minimize panel" });
        if (metricsMinimize) {
            await userEvent.click(metricsMinimize);
        }
        await expect(trayScope.getByRole("button", { name: "Minimized panels (2)" })).toBeVisible();
    },
};
