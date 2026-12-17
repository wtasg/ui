import type { Meta, StoryObj } from "@storybook/react-vite";
import componentMeta from "../component-meta.json";
import { Container } from "@repo/ui";

const meta = {
    title: "Primitives/Container",
    component: Container,
    parameters: {
        status: componentMeta.status.Container,
        layout: "fullscreen",
    },
    argTypes: {
        size: {
            control: "select",
            options: ["sm", "md", "lg", "xl", "2xl", "full"],
        },
    },
} satisfies Meta<typeof Container>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        children: (
            <div className="rounded-md border border-dashed border-neutral-400 bg-white p-6 text-center text-sm text-neutral-600">
                Container content
            </div>
        ),
    },
};

export const Sizes: Story = {
    render: () => (
        <div className="space-y-4 bg-neutral-100 py-8">
            {(["sm", "md", "lg", "xl", "2xl", "full"] as const).map((size) => (
                <Container key={size} size={size}>
                    <div className="rounded-md border border-dashed border-neutral-400 bg-white p-4 text-center text-sm text-neutral-600">
                        Container {size}
                    </div>
                </Container>
            ))}
        </div>
    ),
};
