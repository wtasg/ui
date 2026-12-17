import type { Meta, StoryObj } from "@storybook/react-vite";
import componentMeta from "../component-meta.json";
import { Avatar } from "@repo/ui";

const meta = {
    title: "Primitives/Avatar",
    component: Avatar,
    parameters: {
        status: componentMeta.status.Avatar,
        layout: "centered",
    },
    args: {
        fallback: "AL",
    },
    argTypes: {
        size: {
            control: "select",
            options: ["xs", "sm", "default", "lg", "xl", "2xl"],
        },
    },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Fallback: Story = {};

export const Sizes: Story = {
    render: () => (
        <div className="flex flex-wrap items-end gap-4">
            {(["xs", "sm", "default", "lg", "xl", "2xl"] as const).map((size) => (
                <Avatar key={size} size={size} fallback={size.slice(0, 2).toUpperCase()} />
            ))}
        </div>
    ),
};

export const InitialFromAlt: Story = {
    args: {
        alt: "Ada Lovelace",
        fallback: undefined,
    },
};

export const Image: Story = {
    args: {
        src: "/sample.png",
        alt: "Sample portrait",
    },
};
