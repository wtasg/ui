import type { Meta, StoryObj } from "@storybook/react-vite";
import componentMeta from "../component-meta.json";
import { UsageMeter } from "@repo/ui";

const meta = {
    title: "Billing/UsageMeter",
    component: UsageMeter,
    parameters: {
        status: componentMeta.status.UsageMeter,
        layout: "centered",
    },
    args: {
        label: "API requests",
        used: 6400,
        limit: 10000,
        unit: "requests",
    },
} satisfies Meta<typeof UsageMeter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WarningAndOverage: Story = {
    render: () => (
        <div className="w-[28rem] space-y-4">
            <UsageMeter
                label="API requests"
                description="Resets on the first of the month."
                used={8600}
                limit={10000}
                unit="requests"
            />
            <UsageMeter label="Storage" used={128} limit={100} unit="GB" warningThreshold={75} />
            <UsageMeter label="Seats" used={12} unit="seats" />
        </div>
    ),
};
