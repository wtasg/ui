import type { Meta, StoryObj } from "@storybook/react-vite";
import componentMeta from "../component-meta.json";
import { Badge } from "@repo/ui";

const meta = {
    title: "Primitives/Badge",
    component: Badge,
    parameters: {
        status: componentMeta.status.Badge,
        layout: "centered",
    },
    args: {
        children: "Badge",
    },
    argTypes: {
        variant: {
            control: "select",
            options: ["default", "secondary", "outline", "destructive", "success", "warning"],
        },
        size: {
            control: "select",
            options: ["sm", "default", "lg"],
        },
    },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
    render: () => (
        <div className="flex flex-wrap items-center gap-2">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
        </div>
    ),
};

export const Sizes: Story = {
    render: () => (
        <div className="flex items-center gap-2">
            <Badge variant="success" size="sm">
                Small
            </Badge>
            <Badge variant="success" size="default">
                Default
            </Badge>
            <Badge variant="success" size="lg">
                Large
            </Badge>
        </div>
    ),
};
