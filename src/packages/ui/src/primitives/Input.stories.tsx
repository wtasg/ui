import type { Meta, StoryObj } from "@storybook/react-vite";
import componentMeta from "../component-meta.json";
import { Input } from "@repo/ui";

const meta = {
    title: "Primitives/Input",
    component: Input,
    parameters: {
        status: componentMeta.status.Input,
        layout: "centered",
    },
    args: {
        placeholder: "you@example.com",
    },
    argTypes: {
        variant: {
            control: "select",
            options: ["default", "error"],
        },
        inputSize: {
            control: "select",
            options: ["sm", "default", "lg"],
        },
    },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
    render: () => (
        <div className="w-80 space-y-4">
            <Input inputSize="sm" placeholder="Small input" />
            <Input inputSize="default" placeholder="Default input" />
            <Input inputSize="lg" placeholder="Large input" />
        </div>
    ),
};

export const Error: Story = {
    args: {
        variant: "error",
        defaultValue: "not-an-email",
        "aria-invalid": true,
    },
};

export const Disabled: Story = {
    args: {
        disabled: true,
        defaultValue: "Disabled value",
    },
};

export const FileInput: Story = {
    args: {
        type: "file",
    },
};
