import type { Meta, StoryObj } from "@storybook/react-vite";
import componentMeta from "../component-meta.json";
import { CopyField } from "@repo/ui";

const meta = {
    title: "Primitives/CopyField",
    component: CopyField,
    parameters: {
        status: componentMeta.status.CopyField,
        layout: "centered",
    },
} satisfies Meta<typeof CopyField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        label: "API endpoint",
        value: "https://api.example.com/v1/workspaces/ws_123",
        description: "Use this endpoint for server-to-server requests.",
    },
};

export const MaskedSecret: Story = {
    args: {
        label: "Signing secret",
        value: "whsec_1234567890abcdef",
        maskValue: true,
        revealable: true,
        copyLabel: "Copy secret",
        description: "Rotate the secret if it is exposed.",
    },
};
