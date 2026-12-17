import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, userEvent, within } from "storybook/test";
import componentMeta from "../component-meta.json";
import {
    Toast,
    ToastAction,
    ToastClose,
    ToastDescription,
    ToastProvider,
    ToastTitle,
    ToastViewport,
} from "@repo/ui";

const meta = {
    title: "Components/Toast",
    component: Toast,
    subcomponents: {
        ToastProvider,
        ToastViewport,
        ToastTitle,
        ToastDescription,
        ToastClose,
        ToastAction,
    },
    parameters: {
        status: componentMeta.status.Toast,
        layout: "centered",
    },
    argTypes: {
        variant: {
            control: "select",
            options: ["default", "success", "destructive", "warning"],
        },
    },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => (
        <ToastProvider>
            <Toast open>
                <div className="grid gap-1">
                    <ToastTitle>Changes saved</ToastTitle>
                    <ToastDescription>Your component changes were saved locally.</ToastDescription>
                </div>
                <ToastClose />
            </Toast>
            <ToastViewport />
        </ToastProvider>
    ),
};

export const Variants: Story = {
    render: () => (
        <ToastProvider>
            <Toast open variant="success">
                <div className="grid gap-1">
                    <ToastTitle>Build complete</ToastTitle>
                    <ToastDescription>The package was built successfully.</ToastDescription>
                </div>
                <ToastClose />
            </Toast>
            <Toast open variant="warning">
                <div className="grid gap-1">
                    <ToastTitle>Deprecated prop</ToastTitle>
                    <ToastDescription>Replace `variant` with `priority`.</ToastDescription>
                </div>
                <ToastClose />
            </Toast>
            <Toast open variant="destructive">
                <div className="grid gap-1">
                    <ToastTitle>Upload failed</ToastTitle>
                    <ToastDescription>Check your connection and try again.</ToastDescription>
                </div>
                <ToastClose />
            </Toast>
            <ToastViewport />
        </ToastProvider>
    ),
};

function InteractiveToast() {
    const [open, setOpen] = React.useState(false);

    return (
        <ToastProvider>
            <button
                type="button"
                className="rounded-md border border-neutral-300 px-4 py-2 text-sm font-medium"
                onClick={() => setOpen(true)}
            >
                Show toast
            </button>
            <Toast open={open} onOpenChange={setOpen}>
                <div className="grid gap-1">
                    <ToastTitle>Changes saved</ToastTitle>
                    <ToastDescription>Your component changes were saved locally.</ToastDescription>
                </div>
                <ToastClose />
            </Toast>
            <ToastViewport />
        </ToastProvider>
    );
}

export const Interactive: Story = {
    render: () => <InteractiveToast />,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole("button", { name: "Show toast" }));
        await expect(screen.getByText("Changes saved")).toBeVisible();
    },
};

export const WithAction: Story = {
    render: () => (
        <ToastProvider>
            <Toast open>
                <div className="grid gap-1">
                    <ToastTitle>File archived</ToastTitle>
                    <ToastDescription>The document moved to the archive.</ToastDescription>
                </div>
                <ToastAction altText="Undo archive action">Undo</ToastAction>
                <ToastClose />
            </Toast>
            <ToastViewport />
        </ToastProvider>
    ),
};
