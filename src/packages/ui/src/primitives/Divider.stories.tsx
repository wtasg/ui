import type { Meta, StoryObj } from "@storybook/react-vite";
import componentMeta from "../component-meta.json";
import { Divider } from "@repo/ui";

const meta = {
    title: "Primitives/Divider",
    component: Divider,
    parameters: {
        status: componentMeta.status.Divider,
        layout: "padded",
    },
    argTypes: {
        orientation: {
            control: "select",
            options: ["horizontal", "vertical"],
        },
        spacing: {
            control: "select",
            options: ["none", "sm", "default", "lg"],
        },
        decorative: { control: "boolean" },
    },
} satisfies Meta<typeof Divider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
    args: {
        orientation: "horizontal",
        spacing: "default",
    },
};

export const Vertical: Story = {
    render: () => (
        <div className="flex h-16 items-center gap-4">
            <span className="text-sm">Item one</span>
            <Divider orientation="vertical" spacing="default" className="h-8" />
            <span className="text-sm">Item two</span>
            <Divider orientation="vertical" spacing="default" className="h-8" />
            <span className="text-sm">Item three</span>
        </div>
    ),
};

export const Spacings: Story = {
    render: () => (
        <div className="w-80">
            {(["sm", "default", "lg"] as const).map((spacing) => (
                <div key={spacing}>
                    <p className="text-xs text-neutral-500">spacing {spacing}</p>
                    <Divider spacing={spacing} />
                </div>
            ))}
        </div>
    ),
};

export const SemanticSeparator: Story = {
    args: {
        decorative: false,
        orientation: "horizontal",
    },
};
