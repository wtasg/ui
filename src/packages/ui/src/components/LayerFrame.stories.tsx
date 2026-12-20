import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import componentMeta from "../component-meta.json";
import {
    computeLayerZIndex,
    LayerFrame,
    LayerItem,
    LayerStack,
    PanelDockProvider,
    PanelDockTray,
    useLayerContext,
    useLayerState,
} from "@repo/ui";

const meta: Meta<typeof LayerFrame> = {
    title: "Components/LayerFrame",
    component: LayerFrame,
    parameters: {
        status: componentMeta.status.LayerFrame,
        layout: "padded",
    },
};

export default meta;
type Story = StoryObj<typeof LayerFrame>;

export const Default: Story = {
    render: () => (
        <div className="mx-auto max-w-xl">
            <LayerFrame title="Layers" className="h-64">
                <LayerStack>
                    <LayerItem layerId="overview" label="Overview" className="bg-sky-50 p-6">
                        <h3 className="text-base font-semibold text-sky-900">Overview Layer</h3>
                        <p className="mt-2 text-sm text-sky-800">
                            First subcontainer layered via z-index inside the component.
                        </p>
                    </LayerItem>
                    <LayerItem layerId="details" label="Details" className="bg-amber-50 p-6">
                        <h3 className="text-base font-semibold text-amber-900">Details Layer</h3>
                        <p className="mt-2 text-sm text-amber-800">
                            Second subcontainer promoted above siblings when cycled.
                        </p>
                    </LayerItem>
                    <LayerItem layerId="metrics" label="Metrics" className="bg-emerald-50 p-6">
                        <h3 className="text-base font-semibold text-emerald-900">Metrics Layer</h3>
                        <p className="mt-2 text-sm text-emerald-800">
                            Third subcontainer accessible via Previous/Next or the Drawer.
                        </p>
                    </LayerItem>
                </LayerStack>
            </LayerFrame>
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(
            canvasElement.querySelector('[data-layer-id="overview"]'),
        ).toHaveAttribute("data-layer-active", "true");

        await userEvent.click(canvas.getByRole("button", { name: "Next layer" }));
        await expect(
            canvasElement.querySelector('[data-layer-id="details"]'),
        ).toHaveAttribute("data-layer-active", "true");

        await userEvent.click(canvas.getByRole("button", { name: "Toggle layer drawer" }));
        const drawer = canvasElement.querySelector("[data-layer-drawer]");
        await expect(drawer).not.toBeNull();

        await userEvent.click(canvas.getByRole("button", { name: /Metrics/i }));
        await expect(
            canvasElement.querySelector('[data-layer-id="metrics"]'),
        ).toHaveAttribute("data-layer-active", "true");
    },
};

export const NonLooping: Story = {
    render: () => {
        const helperState = useLayerState(["step-1", "step-2", "step-3"], { loop: false });
        const sampleZ = computeLayerZIndex(helperState.activeIndex, helperState.activeIndex, 3);
        const ContextProbe = () => {
            const ctx = useLayerContext();
            return (
                <span className="sr-only">
                    Active {ctx.activeId} z:{sampleZ}
                </span>
            );
        };
        return (
            <div className="mx-auto max-w-xl">
                <LayerFrame title="Wizard Layers" loop={false} className="h-56">
                    <ContextProbe />
                    <LayerStack>
                        <LayerItem layerId="step-1" label="Step 1" className="bg-neutral-50 p-6">
                            <p className="text-sm font-medium">Step 1 (Previous disabled)</p>
                        </LayerItem>
                        <LayerItem layerId="step-2" label="Step 2" className="bg-neutral-100 p-6">
                            <p className="text-sm font-medium">Step 2</p>
                        </LayerItem>
                        <LayerItem layerId="step-3" label="Step 3" className="bg-neutral-200 p-6">
                            <p className="text-sm font-medium">Step 3 (Next disabled)</p>
                        </LayerItem>
                    </LayerStack>
                </LayerFrame>
            </div>
        );
    },
};

export const WithPanel: Story = {
    render: () => (
        <PanelDockProvider>
            <div className="mx-auto max-w-xl">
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
                    className="h-72"
                >
                    <LayerStack>
                        <LayerItem layerId="canvas" label="Canvas" className="bg-indigo-50 p-6">
                            <h3 className="text-base font-semibold text-indigo-900">Canvas</h3>
                            <p className="mt-2 text-sm text-indigo-800">
                                Layer controls live in the center of the unified PanelFrame top bar.
                            </p>
                        </LayerItem>
                        <LayerItem
                            layerId="inspector"
                            label="Inspector"
                            className="bg-rose-50 p-6"
                        >
                            <h3 className="text-base font-semibold text-rose-900">Inspector</h3>
                            <p className="mt-2 text-sm text-rose-800">
                                Float, minimize, maximize, dock, or close while preserving the
                                active layer.
                            </p>
                        </LayerItem>
                        <LayerItem
                            layerId="history"
                            label="History"
                            className="bg-teal-50 p-6"
                        >
                            <h3 className="text-base font-semibold text-teal-900">History</h3>
                            <p className="mt-2 text-sm text-teal-800">
                                Press Escape while the drawer is open inside a maximized panel to
                                close the drawer first.
                            </p>
                        </LayerItem>
                    </LayerStack>
                </LayerFrame>
            </div>
            <PanelDockTray />
        </PanelDockProvider>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        // Unified single top bar
        await expect(canvasElement.querySelectorAll("[data-panel-header]").length).toBe(1);
        await expect(canvasElement.querySelectorAll("[data-layer-header]").length).toBe(0);

        // Cycle layer, minimize, restore -> active layer preserved
        await userEvent.click(canvas.getByRole("button", { name: "Next layer" }));
        await expect(
            canvasElement.querySelector('[data-layer-id="inspector"]'),
        ).toHaveAttribute("data-layer-active", "true");

        await userEvent.click(canvas.getByRole("button", { name: "Minimize panel" }));
        await expect(canvasElement.querySelector("[data-panel-minimized='true']")).not.toBeNull();

        await userEvent.click(canvas.getByRole("button", { name: "Restore panel" }));
        await expect(
            canvasElement.querySelector('[data-layer-id="inspector"]'),
        ).toHaveAttribute("data-layer-active", "true");
    },
};
