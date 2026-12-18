import type { Meta, StoryObj } from "@storybook/react-vite";
import componentMeta from "../component-meta.json";
import { Section } from "@repo/ui";

const meta = {
    title: "Primitives/Section",
    component: Section,
    parameters: {
        status: componentMeta.status.Section,
        layout: "fullscreen",
    },
    argTypes: {
        spacing: {
            control: "select",
            options: ["none", "sm", "default", "lg", "xl"],
        },
        background: {
            control: "select",
            options: ["default", "muted", "primary", "accent", "dark"],
        },
        as: {
            control: "select",
            options: ["section", "div", "article", "aside"],
        },
    },
} satisfies Meta<typeof Section>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        spacing: "default",
        background: "default",
        children: (
            <div className="mx-auto max-w-3xl px-6">
                <h2 className="text-2xl font-bold text-neutral-900">Section content</h2>
                <p className="mt-2 text-neutral-600">
                    Sections control vertical spacing and background color for page regions.
                </p>
            </div>
        ),
    },
};

export const Backgrounds: Story = {
    render: () => (
        <div>
            {(["default", "muted", "primary", "accent", "dark"] as const).map((background) => (
                <Section key={background} background={background} spacing="sm">
                    <div className="mx-auto max-w-3xl px-6">
                        <h3 className="text-lg font-semibold capitalize">
                            {background} background
                        </h3>
                    </div>
                </Section>
            ))}
        </div>
    ),
};

export const Spacing: Story = {
    render: () => (
        <div>
            {(["none", "sm", "default", "lg", "xl"] as const).map((spacing) => (
                <Section
                    key={spacing}
                    spacing={spacing}
                    background="muted"
                    className="border-b border-neutral-200"
                >
                    <div className="mx-auto max-w-3xl px-6 text-sm text-neutral-600">
                        spacing {spacing}
                    </div>
                </Section>
            ))}
        </div>
    ),
};
