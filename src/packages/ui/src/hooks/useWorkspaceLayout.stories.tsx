import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import componentMeta from "../component-meta.json";
import {
    Button,
    WORKSPACE_SLOT_IDS,
    createWorkspaceLayout,
    useWorkspaceLayout,
    validateWorkspaceLayout,
} from "@repo/ui";

const initialLayout = createWorkspaceLayout({
    slots: {
        left: ["nav"],
        center: ["main"],
        right: ["details"],
        bottom: [],
    },
});

function WorkspaceLayoutDemo() {
    const ws = useWorkspaceLayout({ defaultLayout: initialLayout });
    const isValid = validateWorkspaceLayout(ws.layout) !== null;

    return (
        <div className="space-y-3 text-xs">
            <div className="flex flex-wrap gap-2">
                <Button size="xs" priority="secondary" onClick={() => ws.movePanel("nav", "right")}>
                    Move nav right
                </Button>
                <Button size="xs" priority="ghost" disabled={!ws.canUndo} onClick={ws.undo}>
                    Undo
                </Button>
                <Button size="xs" priority="ghost" onClick={ws.resetLayout}>
                    Reset
                </Button>
            </div>
            <div className="font-mono text-neutral-600 dark:text-neutral-300">
                <div>Slots: {WORKSPACE_SLOT_IDS.join(", ")}</div>
                <div>Valid schema: {String(isValid)}</div>
                <div>Left: {JSON.stringify(ws.layout.slots.left)}</div>
                <div>Right: {JSON.stringify(ws.layout.slots.right)}</div>
            </div>
        </div>
    );
}

const meta = {
    title: "Hooks/useWorkspaceLayout",
    component: WorkspaceLayoutDemo,
    parameters: {
        status: componentMeta.status.useWorkspaceLayout,
        layout: "padded",
    },
} satisfies Meta<typeof WorkspaceLayoutDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByText(/Valid schema: true/)).toBeVisible();
        await userEvent.click(canvas.getByRole("button", { name: "Move nav right" }));
        await expect(canvas.getByText(/Right: \["details","nav"\]/)).toBeVisible();
        await userEvent.click(canvas.getByRole("button", { name: "Undo" }));
        await expect(canvas.getByText(/Left: \["nav"\]/)).toBeVisible();
    },
};
