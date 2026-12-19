import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import componentMeta from "../component-meta.json";
import { Button, clampPanelPosition, hasAnyPanelFlag, usePanelState } from "@repo/ui";

function PanelStateDemo() {
    const panel = usePanelState({
        floatable: true,
        fixed: "right",
        maximizable: true,
        minimizable: true,
        closeable: true,
        defaultPlacement: "normal",
    });

    const clamped = clampPanelPosition({ x: 9999, y: -20 }, 320, 40);
    const flagsActive = hasAnyPanelFlag({ floatable: true });

    return (
        <div className="w-96 space-y-3 rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
            <div className="space-y-1 text-sm text-neutral-700 dark:text-neutral-300">
                <p>placement: {panel.placement}</p>
                <p>maximized: {String(panel.maximized)}</p>
                <p>minimized: {String(panel.minimized)}</p>
                <p>closed: {String(panel.closed)}</p>
                <p>hasAnyPanelFlag: {String(flagsActive)}</p>
                <p>
                    clamped sample: ({clamped.x}, {clamped.y})
                </p>
            </div>
            <div className="flex flex-wrap gap-2">
                <Button size="xs" onClick={panel.toggleFloat}>
                    Toggle Float
                </Button>
                <Button size="xs" priority="secondary" onClick={() => panel.dock("right")}>
                    Toggle Right
                </Button>
                <Button size="xs" priority="secondary" onClick={panel.toggleMaximize}>
                    Toggle Maximize
                </Button>
                <Button size="xs" priority="tertiary" onClick={panel.toggleMinimize}>
                    Toggle Minimize
                </Button>
                <Button size="xs" priority="danger" onClick={panel.close}>
                    Close
                </Button>
                <Button size="xs" priority="ghost" onClick={panel.restore}>
                    Restore
                </Button>
            </div>
        </div>
    );
}

const meta = {
    title: "Hooks/usePanelState",
    component: PanelStateDemo,
    parameters: {
        status: componentMeta.status.usePanelState,
        layout: "centered",
    },
} satisfies Meta<typeof PanelStateDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText("placement: normal")).toBeVisible();
        await userEvent.click(canvas.getByRole("button", { name: "Toggle Float" }));
        await expect(canvas.getByText("placement: floating")).toBeVisible();

        await userEvent.click(canvas.getByRole("button", { name: "Toggle Maximize" }));
        await expect(canvas.getByText("maximized: true")).toBeVisible();

        await userEvent.click(canvas.getByRole("button", { name: "Close" }));
        await expect(canvas.getByText("closed: true")).toBeVisible();

        await userEvent.click(canvas.getByRole("button", { name: "Restore" }));
        await expect(canvas.getByText("closed: false")).toBeVisible();
    },
};
