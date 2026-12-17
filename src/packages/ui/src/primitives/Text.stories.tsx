import type { Meta, StoryObj } from "@storybook/react-vite";
import componentMeta from "../component-meta.json";
import { Text } from "@repo/ui";

const meta = {
    title: "Primitives/Text",
    component: Text,
    parameters: {
        status: componentMeta.status.Text,
        layout: "padded",
    },
    args: {
        children: "Default body copy with normal weight and neutral color.",
    },
    argTypes: {
        size: {
            control: "select",
            options: ["xs", "sm", "default", "lg", "xl"],
        },
        weight: {
            control: "select",
            options: ["light", "normal", "medium", "semibold", "bold"],
        },
        color: {
            control: "select",
            options: ["default", "muted", "primary", "accent", "inherit"],
        },
        leading: {
            control: "select",
            options: ["tight", "normal", "relaxed"],
        },
    },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
    render: () => (
        <div className="max-w-2xl space-y-4">
            <Text size="xl">Extra large text</Text>
            <Text size="lg">Large text</Text>
            <Text size="default">Default text</Text>
            <Text size="sm">Small text</Text>
            <Text size="xs">Extra small text</Text>
        </div>
    ),
};

export const Weights: Story = {
    render: () => (
        <div className="max-w-2xl space-y-2">
            <Text weight="light">Light weight</Text>
            <Text weight="normal">Normal weight</Text>
            <Text weight="medium">Medium weight</Text>
            <Text weight="semibold">Semibold weight</Text>
            <Text weight="bold">Bold weight</Text>
        </div>
    ),
};

export const Colors: Story = {
    render: () => (
        <div className="max-w-2xl space-y-2">
            <Text color="default">Default color</Text>
            <Text color="muted">Muted color</Text>
            <Text color="primary">Primary color</Text>
            <Text color="accent">Accent color</Text>
        </div>
    ),
};

export const SemanticElements: Story = {
    render: () => (
        <div className="max-w-2xl space-y-3">
            <Text as="p">Paragraph text</Text>
            <Text as="span">Inline span text</Text>
            <Text as="label">Label text</Text>
            <Text as="small">Small print</Text>
            <Text as="strong" weight="bold">
                Strong emphasis
            </Text>
            <Text as="em" weight="semibold">
                Emphasized text
            </Text>
        </div>
    ),
};
