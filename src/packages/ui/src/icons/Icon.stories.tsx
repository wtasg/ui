import type { Meta, StoryObj } from "@storybook/react-vite";
import { Bell, Check, Settings } from "lucide-react";
import componentMeta from "../component-meta.json";
import { Icon } from "@repo/ui";

const meta = {
    title: "Icons/Icon",
    component: Icon,
    parameters: {
        status: componentMeta.status.Icon,
        layout: "centered",
    },
    args: {
        icon: Check,
        label: "Check",
    },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
    render: () => (
        <div className="flex items-center gap-4">
            <Icon icon={Bell} label="Notifications" className="h-4 w-4" />
            <Icon icon={Bell} label="Notifications" className="h-6 w-6" />
            <Icon icon={Bell} label="Notifications" className="h-8 w-8" />
            <Icon icon={Settings} aria-hidden="true" className="h-6 w-6" />
        </div>
    ),
};
