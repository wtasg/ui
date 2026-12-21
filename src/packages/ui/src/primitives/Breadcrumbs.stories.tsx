import type { Meta, StoryObj } from "@storybook/react-vite";
import { Home } from "lucide-react";
import componentMeta from "../component-meta.json";
import { Breadcrumbs } from "@repo/ui";

const meta = {
    title: "Primitives/Breadcrumbs",
    component: Breadcrumbs,
    parameters: {
        status: componentMeta.status.Breadcrumbs,
        layout: "centered",
    },
} satisfies Meta<typeof Breadcrumbs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        items: [
            {
                label: "Workspace",
                href: "#workspace",
                icon: <Home aria-hidden="true" className="h-3.5 w-3.5" />,
            },
            { label: "Settings", href: "#settings" },
            { label: "Billing" },
        ],
    },
};

export const Collapsed: Story = {
    args: {
        maxItems: 3,
        items: [
            { label: "Workspace", href: "#workspace" },
            { label: "Team", href: "#team" },
            { label: "Settings", href: "#settings" },
            { label: "Billing", href: "#billing" },
            { label: "Invoices" },
        ],
    },
};
