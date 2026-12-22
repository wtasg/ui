import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, userEvent, waitFor, within } from "storybook/test";
import componentMeta from "../component-meta.json";
import { Button, ConfirmDialog } from "@repo/ui";

const meta = {
    title: "Components/ConfirmDialog",
    component: ConfirmDialog,
    parameters: {
        status: componentMeta.status.ConfirmDialog,
        layout: "centered",
    },
    args: {
        title: "Confirm action",
        description: "Are you sure you want to continue?",
    },
} satisfies Meta<typeof ConfirmDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

function DestructiveDemo() {
    const [status, setStatus] = React.useState("Workspace is active.");

    return (
        <div className="space-y-4 text-center">
            <ConfirmDialog
                variant="destructive"
                trigger={<Button priority="danger">Delete workspace</Button>}
                title="Delete workspace?"
                description="This action cannot be undone."
                confirmLabel="Delete workspace"
                cancelLabel="Keep workspace"
                onConfirm={() => setStatus("Workspace deleted.")}
            />
            <p role="status" className="text-sm text-neutral-600">
                {status}
            </p>
        </div>
    );
}

export const Destructive: Story = {
    render: () => <DestructiveDemo />,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole("button", { name: "Delete workspace" }));
        const dialog = await screen.findByRole("dialog");
        const heading = within(dialog).getByRole("heading", { name: "Delete workspace?" });
        await waitFor(() => expect(heading).toBeVisible());
        await userEvent.click(within(dialog).getByRole("button", { name: "Delete workspace" }));
        await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
        await expect(canvas.getByRole("status")).toHaveTextContent("Workspace deleted.");
    },
};

export const AsyncError: Story = {
    render: () => (
        <ConfirmDialog
            defaultOpen
            title="Publish changes?"
            description="Publish the current draft to production."
            confirmLabel="Publish"
            onConfirm={async () => {
                await Promise.resolve();
                throw new Error("Network unavailable. Try again.");
            }}
        >
            <p>3 pages and 2 assets will be published.</p>
        </ConfirmDialog>
    ),
    play: async () => {
        const dialog = await screen.findByRole("dialog");
        await userEvent.click(within(dialog).getByRole("button", { name: "Publish" }));
        await expect(await screen.findByRole("alert")).toHaveTextContent(
            "Network unavailable. Try again.",
        );
    },
};
