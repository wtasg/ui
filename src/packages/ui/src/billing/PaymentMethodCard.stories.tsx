import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import componentMeta from "../component-meta.json";
import { PaymentMethodCard, type PaymentMethodSummary } from "@repo/ui";

const paymentMethod: PaymentMethodSummary = {
    id: "pm_123",
    brand: "visa",
    last4: "4242",
    expMonth: 12,
    expYear: 2028,
    cardholderName: "Ada Lovelace",
    billingEmail: "billing@acme.example",
    isDefault: true,
};

const meta = {
    title: "Billing/PaymentMethodCard",
    component: PaymentMethodCard,
    parameters: {
        status: componentMeta.status.PaymentMethodCard,
        layout: "centered",
    },
    args: {
        paymentMethod,
    },
} satisfies Meta<typeof PaymentMethodCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => (
        <div className="w-[26rem] max-w-full">
            <PaymentMethodCard
                paymentMethod={paymentMethod}
                onEdit={() => undefined}
                onRemove={() => undefined}
            />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByText("Default")).toBeVisible();
        await expect(canvas.getByText("12/2028")).toBeVisible();
        await userEvent.click(canvas.getByRole("button", { name: "Edit Visa ending in 4242" }));
    },
};

export const SetAsDefault: Story = {
    render: () => (
        <div className="w-[26rem] max-w-full">
            <PaymentMethodCard
                paymentMethod={{
                    id: "pm_456",
                    brand: "mastercard",
                    last4: "4444",
                    expMonth: 4,
                    expYear: 2029,
                }}
                onSetDefault={() => undefined}
                onRemove={() => undefined}
            />
        </div>
    ),
};
