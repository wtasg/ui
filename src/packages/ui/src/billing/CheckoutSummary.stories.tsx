import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import componentMeta from "../component-meta.json";
import { CheckoutSummary } from "@repo/ui";

const meta = {
    title: "Billing/CheckoutSummary",
    component: CheckoutSummary,
    parameters: {
        status: componentMeta.status.CheckoutSummary,
        layout: "centered",
    },
    args: {
        planName: "Team",
        interval: "month",
        lineItems: [{ id: "seats", label: "Team seats", amount: 24, quantity: 3 }],
        discount: 12,
        tax: 5,
    },
} satisfies Meta<typeof CheckoutSummary>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => (
        <div className="w-[26rem] max-w-full">
            <CheckoutSummary
                planName="Team"
                interval="month"
                lineItems={[{ id: "seats", label: "Team seats", amount: 24, quantity: 3 }]}
                discount={12}
                tax={5}
                onCheckout={async () => {
                    await Promise.resolve();
                }}
            />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getAllByText("$72.00")).toHaveLength(2);
        await expect(canvas.getByText("$65.00")).toBeVisible();
        await userEvent.click(canvas.getByRole("button", { name: "Continue to secure checkout" }));
    },
};

export const AnnualWithSessionUrl: Story = {
    render: () => (
        <div className="w-[26rem] max-w-full">
            <CheckoutSummary
                planName="Scale"
                interval="year"
                lineItems={[
                    {
                        id: "scale",
                        label: "Scale plan",
                        description: "Annual billing",
                        amount: 790,
                    },
                ]}
                checkoutUrl="https://checkout.stripe.com/c/pay/cs_example"
                checkoutLabel="Pay with Stripe"
            />
        </div>
    ),
};
