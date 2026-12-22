import type { Meta, StoryObj } from "@storybook/react-vite";
import componentMeta from "../component-meta.json";
import {
    formatBillingDate,
    formatBillingInterval,
    formatCurrency,
    formatStripeAmount,
    getStripeCurrencyMultiplier,
} from "@repo/ui";

function BillingFormattersDemo() {
    return (
        <dl className="grid gap-3 text-sm sm:grid-cols-2">
            <div>
                <dt className="font-medium text-neutral-900">formatCurrency</dt>
                <dd className="text-neutral-600">{formatCurrency(49, { currency: "USD" })}</dd>
            </div>
            <div>
                <dt className="font-medium text-neutral-900">formatStripeAmount</dt>
                <dd className="text-neutral-600">
                    {formatStripeAmount(4900, { currency: "USD" })}
                </dd>
            </div>
            <div>
                <dt className="font-medium text-neutral-900">getStripeCurrencyMultiplier</dt>
                <dd className="text-neutral-600">{getStripeCurrencyMultiplier("JPY")}</dd>
            </div>
            <div>
                <dt className="font-medium text-neutral-900">formatBillingInterval</dt>
                <dd className="text-neutral-600">{formatBillingInterval("month", 3)}</dd>
            </div>
            <div>
                <dt className="font-medium text-neutral-900">formatBillingDate</dt>
                <dd className="text-neutral-600">{formatBillingDate("2026-12-22")}</dd>
            </div>
        </dl>
    );
}

const meta = {
    title: "Billing/BillingFormatters",
    component: BillingFormattersDemo,
    parameters: {
        status: componentMeta.status.BillingFormatters,
        layout: "centered",
    },
} satisfies Meta<typeof BillingFormattersDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
