import type { Meta, StoryObj } from "@storybook/react-vite";
import componentMeta from "../component-meta.json";
import { Grid } from "@repo/ui";

const meta = {
    title: "Primitives/Grid",
    component: Grid,
    parameters: {
        status: componentMeta.status.Grid,
        layout: "padded",
    },
    argTypes: {
        cols: {
            control: "select",
            options: [1, 2, 3, 4, 5, 6],
        },
        gap: {
            control: "select",
            options: ["none", "sm", "default", "lg", "xl"],
        },
    },
} satisfies Meta<typeof Grid>;

export default meta;
type Story = StoryObj<typeof meta>;

const items = Array.from({ length: 6 }, (_, index) => index + 1);

export const Default: Story = {
    render: (args) => (
        <Grid {...args}>
            {items.map((item) => (
                <div
                    key={item}
                    className="flex h-20 items-center justify-center rounded-lg bg-primary-50 text-sm font-medium text-primary-700"
                >
                    Item {item}
                </div>
            ))}
        </Grid>
    ),
};

export const Columns: Story = {
    render: () => (
        <div className="space-y-6">
            {([2, 3, 4] as const).map((cols) => (
                <Grid key={cols} cols={cols} gap="default">
                    {items.slice(0, cols).map((item) => (
                        <div
                            key={item}
                            className="flex h-16 items-center justify-center rounded-lg bg-neutral-100 text-sm text-neutral-600"
                        >
                            {cols} columns
                        </div>
                    ))}
                </Grid>
            ))}
        </div>
    ),
};

export const Gaps: Story = {
    render: () => (
        <div className="space-y-6">
            {(["sm", "default", "lg", "xl"] as const).map((gap) => (
                <Grid key={gap} cols={3} gap={gap}>
                    {[1, 2, 3].map((item) => (
                        <div
                            key={item}
                            className="flex h-12 items-center justify-center rounded bg-accent-50 text-xs text-accent-700"
                        >
                            gap {gap}
                        </div>
                    ))}
                </Grid>
            ))}
        </div>
    ),
};
