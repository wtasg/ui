import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import componentMeta from "../component-meta.json";
import { StripeCheckoutButton, StripePortalButton } from "@repo/ui";

function StripeActionsDemo() {
    return (
        <div className="w-96 space-y-4">
            <StripeCheckoutButton
                onCheckout={async () => {
                    await Promise.resolve();
                }}
            />
            <StripePortalButton
                onOpenPortal={async () => {
                    await Promise.resolve();
                }}
            />
        </div>
    );
}

const meta = {
    title: "Billing/StripeActions",
    component: StripeActionsDemo,
    parameters: {
        status: componentMeta.status.StripeActions,
        layout: "centered",
    },
} satisfies Meta<typeof StripeActionsDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => <StripeActionsDemo />,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole("button", { name: "Continue to secure checkout" }));
        await userEvent.click(canvas.getByRole("button", { name: "Manage billing" }));
        await expect(canvas.getByRole("button", { name: "Manage billing" })).toBeEnabled();
    },
};

export const LinksAndErrors: Story = {
    render: () => (
        <div className="w-96 space-y-4">
            <StripeCheckoutButton checkoutUrl="https://checkout.stripe.com/c/pay/cs_example" />
            <StripePortalButton portalUrl="https://billing.stripe.com/p/session_example" />
            <StripeCheckoutButton
                onCheckout={async () => {
                    throw new Error("Checkout session could not be created.");
                }}
            />
        </div>
    ),
};
