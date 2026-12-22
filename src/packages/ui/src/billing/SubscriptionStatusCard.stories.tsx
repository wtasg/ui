import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import componentMeta from "../component-meta.json";
import { SubscriptionStatusCard } from "@repo/ui";

const meta = {
    title: "Billing/SubscriptionStatusCard",
    component: SubscriptionStatusCard,
    parameters: {
        status: componentMeta.status.SubscriptionStatusCard,
        layout: "centered",
    },
    args: {
        subscription: {
            status: "active",
            planName: "Team",
            price: 24,
            currentPeriodStart: "2026-12-01",
            currentPeriodEnd: "2027-01-01",
            seats: 12,
        },
    },
} satisfies Meta<typeof SubscriptionStatusCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Active: Story = {
    render: () => (
        <div className="w-[28rem] max-w-full">
            <SubscriptionStatusCard
                subscription={{
                    status: "active",
                    planName: "Team",
                    price: 24,
                    currentPeriodStart: "2026-12-01",
                    currentPeriodEnd: "2027-01-01",
                    seats: 12,
                }}
                onManage={() => undefined}
                onCancel={() => undefined}
            />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByText("Active")).toBeVisible();
        await expect(canvas.getByText("Renews on Jan 1, 2027.")).toBeVisible();
        await userEvent.click(canvas.getByRole("button", { name: "Manage billing" }));
    },
};

export const CancellationScheduled: Story = {
    render: () => (
        <div className="w-[28rem] max-w-full">
            <SubscriptionStatusCard
                subscription={{
                    status: "active",
                    planName: "Team",
                    price: 240,
                    interval: "year",
                    currentPeriodEnd: "2027-12-01",
                    cancelAtPeriodEnd: true,
                }}
                onResume={() => undefined}
            />
        </div>
    ),
};

export const Trialing: Story = {
    render: () => (
        <div className="w-[28rem] max-w-full">
            <SubscriptionStatusCard
                subscription={{
                    status: "trialing",
                    planName: "Scale",
                    interval: "month",
                    intervalCount: 3,
                    price: 79,
                    trialEnd: "2026-12-29",
                }}
                actions={<span className="text-xs text-neutral-500">Trial terms apply.</span>}
            />
        </div>
    ),
};
