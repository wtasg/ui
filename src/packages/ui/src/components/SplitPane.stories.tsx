import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import componentMeta from "../component-meta.json";
import { SplitPane, SplitPanePanel, normalizeSplitSizes, resizeAdjacentPanes } from "@repo/ui";

const meta = {
    title: "Components/SplitPane",
    component: SplitPane,
    subcomponents: { SplitPanePanel },
    parameters: {
        status: componentMeta.status.SplitPane,
        layout: "padded",
    },
} satisfies Meta<typeof SplitPane>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
    render: () => (
        <div className="h-72 w-full rounded-lg border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
            <SplitPane orientation="horizontal" defaultSizes={[30, 70]}>
                <SplitPanePanel id="sidebar" minSize={15} maxSize={60} className="p-4">
                    <h3 className="text-sm font-semibold">Sidebar</h3>
                    <p className="mt-1 text-xs text-neutral-500">
                        Drag the handle or focus it and press Arrow keys.
                    </p>
                </SplitPanePanel>
                <SplitPanePanel id="main" minSize={30} className="p-4">
                    <h3 className="text-sm font-semibold">Main Content</h3>
                    <p className="mt-1 text-xs text-neutral-500">
                        Responsive split container with min/max constraints and RTL support.
                    </p>
                </SplitPanePanel>
            </SplitPane>
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const separator = canvas.getByRole("separator");
        await expect(separator).toHaveAttribute("aria-valuenow", "30");
        separator.focus();
        await userEvent.keyboard("{ArrowRight}");
        await expect(separator).toHaveAttribute("aria-valuenow", "32");
    },
};

export const Vertical: Story = {
    render: () => (
        <div className="h-80 w-full rounded-lg border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
            <SplitPane orientation="vertical" defaultSizes={[65, 35]}>
                <SplitPanePanel id="editor" minSize={30} className="p-4">
                    <h3 className="text-sm font-semibold">Editor</h3>
                    <p className="mt-1 text-xs text-neutral-500">Primary working region.</p>
                </SplitPanePanel>
                <SplitPanePanel id="terminal" minSize={15} collapsible className="p-4">
                    <h3 className="text-sm font-semibold">Terminal (collapsible)</h3>
                    <p className="mt-1 text-xs text-neutral-500">
                        Drag below threshold or press Home/End to resize quickly.
                    </p>
                </SplitPanePanel>
            </SplitPane>
        </div>
    ),
};

export const Helpers: Story = {
    render: () => {
        const normalized = normalizeSplitSizes([1, 2, 1], 3);
        const resized = resizeAdjacentPanes([50, 50], 0, 10, [
            { minSize: 20, maxSize: 80, collapsible: false },
            { minSize: 20, maxSize: 80, collapsible: false },
        ]);
        return (
            <div className="space-y-2 font-mono text-xs">
                <div>normalizeSplitSizes([1, 2, 1], 3) = {JSON.stringify(normalized)}</div>
                <div>resizeAdjacentPanes([50, 50], 0, 10, ...) = {JSON.stringify(resized)}</div>
            </div>
        );
    },
};

export const ThreePaneNested: Story = {
    render: () => (
        <div className="h-80 w-full rounded-lg border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
            <SplitPane orientation="horizontal" defaultSizes={[20, 55, 25]}>
                <SplitPanePanel id="files" minSize={12} className="p-3 text-xs">
                    <strong>Files</strong>
                </SplitPanePanel>
                <SplitPanePanel id="workspace" minSize={30}>
                    <SplitPane orientation="vertical" defaultSizes={[70, 30]}>
                        <SplitPanePanel id="canvas" minSize={30} className="p-3 text-xs">
                            <strong>Canvas</strong>
                        </SplitPanePanel>
                        <SplitPanePanel id="logs" minSize={15} className="p-3 text-xs">
                            <strong>Logs</strong>
                        </SplitPanePanel>
                    </SplitPane>
                </SplitPanePanel>
                <SplitPanePanel id="inspector" minSize={15} className="p-3 text-xs">
                    <strong>Inspector</strong>
                </SplitPanePanel>
            </SplitPane>
        </div>
    ),
};
