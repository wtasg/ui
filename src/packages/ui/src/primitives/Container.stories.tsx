import type { Meta, StoryObj } from "@storybook/react-vite";
import componentMeta from "../component-meta.json";
import { Container, LayerFrame, LayerItem, LayerStack, PanelFrame } from "@repo/ui";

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

export const WithPanel: Story = {
    render: () => (
        <Container size="md" className="py-8">
            <PanelFrame
                title="Container Panel"
                floatable
                maximizable
                minimizable
                closeable
            >
                <div className="p-6 text-sm text-neutral-600">
                    Container wrapped in PanelFrame for float, dock, maximize, minimize, and close.
                </div>
            </PanelFrame>
        </Container>
    ),
};

export const WithLayers: Story = {
    render: () => (
        <Container size="md" className="py-8">
            <LayerFrame title="Layered Container" className="h-52">
                <LayerStack>
                    <LayerItem layerId="base" label="Base" className="bg-white p-6">
                        <p className="text-sm text-neutral-700">
                            Base container layer inside an isolated z-index stack.
                        </p>
                    </LayerItem>
                    <LayerItem layerId="overlay" label="Overlay" className="bg-neutral-50 p-6">
                        <p className="text-sm text-neutral-700">
                            Second container layer cycled via Next, Previous, or the Drawer.
                        </p>
                    </LayerItem>
                </LayerStack>
            </LayerFrame>
        </Container>
    ),
};
