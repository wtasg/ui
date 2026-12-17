import type { Meta, StoryObj } from "@storybook/react-vite";
import componentMeta from "../component-meta.json";
import { Textarea } from "@repo/ui";

const meta = {
    title: "Primitives/Textarea",
    component: Textarea,
    parameters: {
        status: componentMeta.status.Textarea,
        layout: "centered",
    },
    args: {
        placeholder: "Write a message...",
        rows: 4,
    },
    argTypes: {
        variant: {
            control: "select",
            options: ["default", "error"],
        },
    },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Error: Story = {
    args: {
        variant: "error",
        defaultValue: "Too short",
        "aria-invalid": true,
    },
};

export const Disabled: Story = {
    args: {
        disabled: true,
        defaultValue: "Disabled textarea",
    },
};

export const Sizes: Story = {
    render: () => (
        <div className="w-80 space-y-4">
            <Textarea rows={2} placeholder="Two rows" />
            <Textarea rows={4} placeholder="Four rows" />
            <Textarea rows={8} placeholder="Eight rows" />
        </div>
    ),
};
