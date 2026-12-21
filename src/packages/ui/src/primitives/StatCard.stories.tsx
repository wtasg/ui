import type { Meta, StoryObj } from "@storybook/react-vite";
import { DollarSign, Users } from "lucide-react";
import componentMeta from "../component-meta.json";
import { StatCard } from "@repo/ui";

const meta = {
    title: "Primitives/StatCard",
    component: StatCard,
    parameters: {
        status: componentMeta.status.StatCard,
        layout: "centered",
    },
    args: {
        label: "Metric",
        value: "0",
    },
} satisfies Meta<typeof StatCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DashboardCards: Story = {
    render: () => (
        <div className="grid w-[42rem] gap-4 sm:grid-cols-2">
            <StatCard
                label="Monthly recurring revenue"
                value="$48,290"
                icon={<DollarSign aria-hidden="true" className="h-4 w-4" />}
                trend={{ value: "+12.5%", direction: "up", label: "vs last month" }}
                description="Active subscriptions across all plans."
                footer="Updated 5 minutes ago"
            />
            <StatCard
                label="Active seats"
                value="1,248"
                icon={<Users aria-hidden="true" className="h-4 w-4" />}
                trend={{ value: "-2.1%", direction: "down", label: "vs last month" }}
            />
        </div>
    ),
};

export const Loading: Story = {
    args: {
        label: "Churn rate",
        value: "2.4%",
        loading: true,
    },
};
