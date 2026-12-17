import type { Meta, StoryObj } from "@storybook/react-vite";
import componentMeta from "../component-meta.json";
import { Heading } from "@repo/ui";

const meta = {
    title: "Primitives/Heading",
    component: Heading,
    parameters: {
        status: componentMeta.status.Heading,
        layout: "padded",
    },
    args: {
        children: "Build interfaces with confidence",
        size: "xl",
    },
    argTypes: {
        size: {
            control: "select",
            options: ["xs", "sm", "default", "lg", "xl", "2xl"],
        },
        as: {
            control: "select",
            options: ["h1", "h2", "h3", "h4", "h5", "h6"],
        },
    },
} satisfies Meta<typeof Heading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
    render: () => (
        <div className="max-w-3xl space-y-4">
            <Heading as="h1" size="2xl">
                Extra large heading
            </Heading>
            <Heading as="h2" size="xl">
                Large heading
            </Heading>
            <Heading as="h3" size="lg">
                Medium heading
            </Heading>
            <Heading as="h4" size="default">
                Default heading
            </Heading>
            <Heading as="h5" size="sm">
                Small heading
            </Heading>
            <Heading as="h6" size="xs">
                Extra small heading
            </Heading>
        </div>
    ),
};

export const AsChild: Story = {
    args: {
        asChild: true,
        children: <a href="#heading">Heading as a link</a>,
    },
};
