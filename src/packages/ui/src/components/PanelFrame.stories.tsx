import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import componentMeta from "../component-meta.json";
import {
    Alert,
    AlertDescription,
    AlertTitle,
    Button,
    Calendar,
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
    Grid,
    LayerFrame,
    LayerItem,
    LayerStack,
    PanelDockProvider,
    PanelFrame,
    panelFrameVariants,
    resolvePanelConfig,
    wrapWithPanelFrame,
} from "@repo/ui";

const meta = {
    title: "Components/PanelFrame",
    component: PanelFrame,
    parameters: {
        status: componentMeta.status.PanelFrame,
        layout: "padded",
    },
    args: {
        title: "Inspector panel",
        floatable: true,
        maximizable: true,
        minimizable: true,
        closeable: true,
        children: (
            <div className="p-4 text-sm text-neutral-600 dark:text-neutral-300">
                Use the toolbar controls to float, maximize, minimize, or close this panel.
            </div>
        ),
    },
} satisfies Meta<typeof PanelFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole("button", { name: "Minimize panel" }));
        await expect(canvasElement.querySelector("[data-panel-minimized='true']")).not.toBeNull();

        await userEvent.click(canvas.getByRole("button", { name: "Restore panel" }));
        await expect(canvasElement.querySelector("[data-panel-minimized='true']")).toBeNull();
    },
};

export const Floating: Story = {
    args: {
        title: "Floating widget (drag header)",
        floatable: true,
        maximizable: true,
        minimizable: true,
        closeable: true,
        defaultPlacement: "floating",
        defaultPosition: { x: 48, y: 48 },
        frameClassName: "w-80",
        children: (
            <div className="p-4 text-sm text-neutral-600 dark:text-neutral-300">
                Drag this header bar to move the panel anywhere inside the viewport.
            </div>
        ),
    },
};

export const RightFixed: Story = {
    args: {
        title: "Right sidebar",
        fixed: "right",
        dockWidth: 320,
        floatable: true,
        maximizable: true,
        minimizable: true,
        closeable: true,
    },
};

export const LeftFixed: Story = {
    args: {
        title: "Left navigation",
        fixed: "left",
        dockWidth: 280,
        minimizable: true,
        closeable: true,
    },
};

export const Minimized: Story = {
    args: {
        title: "Collapsed by default",
        minimizable: true,
        defaultMinimized: true,
        closeable: true,
    },
};

export const CardWithPanelProp: Story = {
    render: () => (
        <Card
            panel={{
                title: "Summary Card",
                floatable: true,
                maximizable: true,
                minimizable: true,
                closeable: true,
            }}
            className="max-w-md border-0 shadow-none"
        >
            <CardHeader>
                <CardTitle>Weekly metrics</CardTitle>
                <CardDescription>Detach, collapse, maximize, or hide this card.</CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
                <p className="text-sm text-neutral-600 dark:text-neutral-300">
                    Active users increased by 18% this week.
                </p>
            </CardContent>
        </Card>
    ),
};

export const ControlledRestore: Story = {
    render: () => {
        const [closed, setClosed] = React.useState(false);

        return (
            <div className="space-y-4">
                {closed ? (
                    <Button size="sm" onClick={() => setClosed(false)}>
                        Restore panel
                    </Button>
                ) : null}

                <PanelFrame
                    title="Controlled panel"
                    floatable
                    maximizable
                    minimizable
                    closeable
                    closed={closed}
                    onClosedChange={setClosed}
                    frameClassName="max-w-md"
                >
                    <div className="p-4 text-sm text-neutral-600 dark:text-neutral-300">
                        Close this panel using the <strong>×</strong> button, then bring it back
                        with the external Restore button.
                    </div>
                </PanelFrame>
            </div>
        );
    },
};

export const DashboardBoard: Story = {
    name: "Board (Independent Panel Flags)",
    render: () => (
        <PanelDockProvider>
            <div className="space-y-4">
                <Alert
                    variant="info"
                    panel={{ title: "Status Notice", minimizable: true, closeable: true }}
                >
                    <AlertTitle>Per-instance panel controls</AlertTitle>
                    <AlertDescription>
                        Minimize or close any widget to send its restore trigger to the floating
                        footer dock.
                    </AlertDescription>
                </Alert>

                <Grid cols={3} gap="default">
                    <Card
                        panel={{
                            title: "Revenue (all flags)",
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
                            Float, maximize, minimize, or hide this card.
                        </CardContent>
                    </Card>

                    <Card className="h-full">
                        <CardHeader>
                            <CardTitle>Static Card</CardTitle>
                            <CardDescription>No panel prop — zero extra DOM</CardDescription>
                        </CardHeader>
                        <CardContent className="pt-2 text-sm text-neutral-600 dark:text-neutral-300">
                            Stays fixed inline with no toolbar chrome.
                        </CardContent>
                    </Card>

                    <Calendar
                        panel={{
                            title: "Schedule (minimizable + closeable)",
                            minimizable: true,
                            closeable: true,
                        }}
                    />
                </Grid>
            </div>
        </PanelDockProvider>
    ),
};

export const HelperUtilities: Story = {
    render: () => {
        const config = resolvePanelConfig({ title: "Wrapped helper", minimizable: true });
        return wrapWithPanelFrame(
            config,
            <div className={panelFrameVariants({ mode: "normal" })}>
                <div className="p-4 text-sm text-neutral-600 dark:text-neutral-300">
                    Rendered via <code>resolvePanelConfig</code>, <code>panelFrameVariants</code>,
                    and <code>wrapWithPanelFrame</code>.
                </div>
            </div>,
        );
    },
};

export const WithCallbacksAndErrorToast: Story = {
    name: "Callbacks & Error Toast",
    args: {
        title: "Server-synced panel",
        floatable: true,
        maximizable: true,
        minimizable: true,
        closeable: true,
        errorToastTitle: "Failed to save panel state",
        callbacks: {
            onPanelMinimize: async () => {
                throw new Error("Server returned 503 while saving minimized state.");
            },
            onPanelClose: async () => {
                throw new Error("Could not persist close event to server.");
            },
        },
        children: (
            <div className="p-4 text-sm text-neutral-600 dark:text-neutral-300">
                Click <strong>Minimize</strong> or <strong>Close</strong> to trigger a simulated
                async error and see the built-in destructive Toast notification.
            </div>
        ),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const body = within(document.body);

        await userEvent.click(canvas.getByRole("button", { name: "Minimize panel" }));
        await expect(
            await body.findByText("Failed to save panel state", { exact: true }),
        ).toBeVisible();
        await expect(
            body.getByText("Server returned 503 while saving minimized state.", { exact: true }),
        ).toBeVisible();
    },
};

export const WithLayers: Story = {
    render: () => (
        <PanelDockProvider>
            <LayerFrame
                title="Layered Panel"
                panel={{
                    floatable: true,
                    fixed: "right",
                    defaultPlacement: "normal",
                    minimizable: true,
                    maximizable: true,
                    closeable: true,
                }}
                className="h-64 max-w-xl"
            >
                <LayerStack>
                    <LayerItem layerId="layer-1" label="Overview" className="bg-sky-50 p-5">
                        <p className="text-sm font-semibold text-sky-900">Overview</p>
                        <p className="mt-1 text-xs text-sky-800">
                            Layer controls share the center of the PanelFrame top bar.
                        </p>
                    </LayerItem>
                    <LayerItem layerId="layer-2" label="Details" className="bg-amber-50 p-5">
                        <p className="text-sm font-semibold text-amber-900">Details</p>
                        <p className="mt-1 text-xs text-amber-800">
                            Cycle layers with Next/Previous or jump directly from the Drawer.
                        </p>
                    </LayerItem>
                </LayerStack>
            </LayerFrame>
        </PanelDockProvider>
    ),
};

export const Resizable: Story = {
    args: {
        title: "Resizable Inspector",
        floatable: true,
        fixed: "right",
        defaultPlacement: "normal",
        maximizable: true,
        minimizable: true,
        closeable: true,
        resizable: true,
        frameClassName: "w-80",
        children: (
            <div className="p-4 text-sm text-neutral-600 dark:text-neutral-300">
                Drag the inline-end edge, bottom edge, or bottom-end corner to resize. Focus a
                resize separator and use Arrow keys, Shift+Arrow, Home, or End.
            </div>
        ),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const widthHandle = canvas.getByRole("separator", {
            name: "Resize Resizable Inspector width",
        });
        await expect(widthHandle).toBeVisible();
        await expect(
            canvas.getByRole("separator", { name: "Resize Resizable Inspector height" }),
        ).toBeVisible();

        widthHandle.focus();
        await userEvent.keyboard("{ArrowRight}");
        const frame = canvasElement.querySelector("[data-panel-mode='normal']") as HTMLElement;
        await expect(frame).not.toBeNull();
        await expect(Number.parseInt(frame.style.width, 10)).toBeGreaterThan(0);
    },
};
