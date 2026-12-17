import type { Meta, StoryObj } from "@storybook/react-vite";
import componentMeta from "../component-meta.json";
import type { ReactNode } from "react";
import { Stack } from "@repo/ui";

const meta = {
    title: "Primitives/Stack",
    component: Stack,
    parameters: {
        status: componentMeta.status.Stack,
        layout: "padded",
    },
    argTypes: {
        direction: {
            control: "select",
            options: ["vertical", "horizontal"],
        },
        gap: {
            control: "select",
            options: ["none", "xs", "sm", "default", "lg", "xl", "2xl"],
        },
        align: {
            control: "select",
            options: ["start", "center", "end", "stretch", "baseline"],
        },
        justify: {
            control: "select",
            options: ["start", "center", "end", "between", "around", "evenly"],
        },
        wrap: { control: "boolean" },
    },
} satisfies Meta<typeof Stack>;

export default meta;
type Story = StoryObj<typeof meta>;

const Box = ({ children }: { children: ReactNode }) => (
    <div className="rounded-md bg-primary-100 px-4 py-2 text-sm font-medium text-primary-700">
        {children}
    </div>
);

export const Vertical: Story = {
    args: {
        direction: "vertical",
        gap: "default",
        children: (
            <>
                <Box>One</Box>
                <Box>Two</Box>
                <Box>Three</Box>
            </>
        ),
    },
};

export const Horizontal: Story = {
    args: {
        direction: "horizontal",
        gap: "default",
        align: "center",
        children: (
            <>
                <Box>One</Box>
                <Box>Two</Box>
                <Box>Three</Box>
            </>
        ),
    },
};

export const SpaceBetween: Story = {
    args: {
        direction: "horizontal",
        gap: "default",
        justify: "between",
        align: "center",
        children: (
            <>
                <Box>Left</Box>
                <Box>Right</Box>
            </>
        ),
    },
};

export const Wrapping: Story = {
    args: {
        direction: "horizontal",
        gap: "sm",
        wrap: true,
        children: Array.from({ length: 8 }, (_, index) => (
            <Box key={String(index)}>Item {index + 1}</Box>
        )),
    },
};
