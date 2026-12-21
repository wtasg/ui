import type { Meta, StoryObj } from "@storybook/react-vite";
import { Inbox } from "lucide-react";
import componentMeta from "../component-meta.json";
import { Button, EmptyState } from "@repo/ui";

const meta = {
    title: "Primitives/EmptyState",
    component: EmptyState,
    parameters: {
        status: componentMeta.status.EmptyState,
        layout: "centered",
    },
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        icon: <Inbox aria-hidden="true" className="h-5 w-5" />,
        title: "No invoices yet",
        description: "Create your first invoice to start collecting payments.",
        action: <Button>New invoice</Button>,
        secondaryAction: <Button priority="secondary">Import CSV</Button>,
    },
};

export const Small: Story = {
    args: {
        size: "sm",
        title: "No results found",
        description: "Try adjusting your search or filters.",
    },
};
