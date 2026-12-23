import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import componentMeta from "../component-meta.json";
import { PanelWorkspace, createWorkspaceLayout, type WorkspacePanelDefinition } from "@repo/ui";

const demoPanels: WorkspacePanelDefinition[] = [
    {
        id: "explorer",
        title: "Explorer",
        content: (
            <div className="space-y-2 text-xs text-neutral-600 dark:text-neutral-300">
                <p className="font-semibold text-neutral-900 dark:text-neutral-100">
                    Project files
                </p>
                <ul className="space-y-1 font-mono">
                    <li>src/components/SplitPane.tsx</li>
                    <li>src/components/PanelWorkspace.tsx</li>
                    <li>src/hooks/useWorkspaceLayout.ts</li>
                </ul>
            </div>
        ),
    },
    {
        id: "editor",
        title: "Editor",
        content: (
            <div className="space-y-2 text-xs text-neutral-600 dark:text-neutral-300">
                <p className="font-semibold text-neutral-900 dark:text-neutral-100">Active file</p>
                <p>Drag tabs between slots, resize panes, float panels, or press Cmd/Ctrl+K.</p>
            </div>
        ),
    },
    {
        id: "preview",
        title: "Preview",
        content: (
            <div className="text-xs text-neutral-600 dark:text-neutral-300">
                Live preview tab content inside the center slot.
            </div>
        ),
    },
    {
        id: "inspector",
        title: "Inspector",
        content: (
            <div className="text-xs text-neutral-600 dark:text-neutral-300">
                Properties and diagnostics panel.
            </div>
        ),
    },
    {
        id: "terminal",
        title: "Terminal",
        content: (
            <pre className="font-mono text-xs text-emerald-700 dark:text-emerald-400">
                $ npm run check{"\n"}All checks passed.
            </pre>
        ),
    },
];

const defaultLayout = createWorkspaceLayout({
    slots: {
        left: ["explorer"],
        center: ["editor", "preview"],
        right: ["inspector"],
        bottom: ["terminal"],
    },
    horizontalSizes: [22, 56, 22],
    verticalSizes: [70, 30],
});

const focusLayout = createWorkspaceLayout({
    slots: {
        left: [],
        center: ["editor", "preview"],
        right: [],
        bottom: [],
    },
    closed: ["explorer", "inspector", "terminal"],
});

const meta = {
    title: "Components/PanelWorkspace",
    component: PanelWorkspace,
    parameters: {
        status: componentMeta.status.PanelWorkspace,
        layout: "padded",
    },
    args: {
        panels: demoPanels,
        defaultLayout,
    },
} satisfies Meta<typeof PanelWorkspace>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => (
        <div className="h-[34rem] w-full">
            <PanelWorkspace
                panels={demoPanels}
                defaultLayout={defaultLayout}
                defaultPresets={[
                    { id: "default", name: "Default", layout: defaultLayout },
                    { id: "focus", name: "Focus", layout: focusLayout },
                ]}
            />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByText("Project files")).toBeVisible();

        const previewTab = canvas.getByRole("tab", { name: "Preview" });
        await userEvent.click(previewTab);
        await expect(canvas.getByText(/Live preview tab content/i)).toBeVisible();

        await userEvent.click(canvas.getByRole("button", { name: "Focus" }));
        await expect(canvas.queryByText("Project files")).not.toBeInTheDocument();

        await userEvent.click(canvas.getByRole("button", { name: "Default" }));
        await expect(canvas.getByText("Project files")).toBeVisible();
    },
};

export const MinimalNoToolbar: Story = {
    render: () => (
        <div className="h-80 w-full">
            <PanelWorkspace
                panels={demoPanels.slice(0, 3)}
                defaultLayout={createWorkspaceLayout({
                    slots: {
                        left: ["explorer"],
                        center: ["editor", "preview"],
                        right: [],
                        bottom: [],
                    },
                })}
                showToolbar={false}
                enableCommandPalette={false}
            />
        </div>
    ),
};
