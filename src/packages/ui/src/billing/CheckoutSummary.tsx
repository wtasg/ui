"use client";

import * as React from "react";
import { Lock } from "lucide-react";
import { cn } from "../utils/cn";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../primitives/Card";
import { formatBillingInterval, formatCurrency, type BillingInterval } from "./BillingFormatters";
import { StripeCheckoutButton } from "./StripeActions";

/** Single line item rendered inside {@link CheckoutSummary}. */
export interface CheckoutLineItem {
    /** Optional stable row key. Defaults to the item index. */
    id?: string;
    /** Product or plan label. */
    label: React.ReactNode;
    /** Optional secondary description. */
    description?: React.ReactNode;
    /** Unit price in major currency units. */
    amount: number;
    /** Quantity being purchased. Defaults to `1`. */
    quantity?: number;
}

export interface CheckoutSummaryProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
    /** Line items included in the order. */
    lineItems: CheckoutLineItem[];
    /** ISO 4217 currency code. Defaults to `"USD"`. */
    currency?: string;
    /** Locale used for currency formatting. Defaults to `"en-US"`. */
    locale?: string;
    /** Card heading. Defaults to `"Order summary"`. */
    title?: React.ReactNode;
    /** Optional plan name shown under the heading. */
    planName?: React.ReactNode;
    /** Optional billing interval shown alongside the plan name. */
    interval?: BillingInterval;
    /** Billing interval repetition count. Defaults to `1`. */
    intervalCount?: number;
    /** Positive discount amount in major currency units subtracted from the subtotal. */
    discount?: number;
    /** Tax amount in major currency units added to the total. */
    tax?: number;
    /** Server-created Stripe Checkout Session URL. */
    checkoutUrl?: string;
    /** Checkout button label. Defaults to `"Continue to secure checkout"`. */
    checkoutLabel?: React.ReactNode;
    /** Callback that creates a Checkout Session or redirects to Stripe. */
    onCheckout?: () => void | Promise<void>;
    /** Called with the thrown error when checkout fails. */
    onCheckoutError?: (error: unknown) => void;
    /** Externally controlled checkout loading state. */
    loading?: boolean;
    /** Disables checkout. */
    disabled?: boolean;
    /** Fallback error message when checkout fails without an Error message. */
    errorMessage?: string;
    /** Secure payment notice below the button. Pass `null` to hide it. */
    secureNotice?: React.ReactNode;
}

function describeCadence(interval: BillingInterval, intervalCount: number): string {
    if (interval === "month" && intervalCount === 1) {
        return "Billed monthly";
    }
    if (interval === "year" && intervalCount === 1) {
        return "Billed annually";
    }
    return `Billed every ${formatBillingInterval(interval, intervalCount)}`;
}

/**
 * Stripe checkout order summary with line items, computed subtotal/discount/tax/
 * total, and a checkout action that accepts a session URL or async callback.
 */
const CheckoutSummary = React.forwardRef<HTMLDivElement, CheckoutSummaryProps>(
    (
        {
            lineItems,
            currency = "USD",
            locale = "en-US",
            title = "Order summary",
            planName,
            interval,
            intervalCount = 1,
            discount = 0,
            tax = 0,
            checkoutUrl,
            checkoutLabel,
            onCheckout,
            onCheckoutError,
            loading = false,
            disabled = false,
            errorMessage,
            secureNotice = "Payments are processed securely by Stripe. You can cancel anytime.",
            className,
            ...props
        },
        ref,
    ) => {
        const subtotal = lineItems.reduce(
            (sum, item) =>
                sum + (Number.isFinite(item.amount) ? item.amount : 0) * (item.quantity ?? 1),
            0,
        );
        const safeDiscount = Math.max(0, Number.isFinite(discount) ? discount : 0);
        const appliedDiscount = Math.min(safeDiscount, Math.max(0, subtotal));
        const safeTax = Math.max(0, Number.isFinite(tax) ? tax : 0);
        const total = Math.max(0, subtotal - appliedDiscount + safeTax);
        const format = (amount: number) => formatCurrency(amount, { currency, locale });

        return (
            <Card ref={ref} className={cn("h-full", className)} {...props}>
                <CardHeader>
                    <CardTitle>{title}</CardTitle>
                    {planName || interval ? (
                        <CardDescription>
                            {planName}
                            {planName && interval ? " · " : null}
                            {interval ? describeCadence(interval, intervalCount) : null}
                        </CardDescription>
                    ) : null}
                </CardHeader>
                <CardContent className="space-y-4">
                    {lineItems.length > 0 ? (
                        <ul className="space-y-2">
                            {lineItems.map((item, index) => {
                                const quantity = item.quantity ?? 1;
                                return (
                                    <li
                                        key={item.id ?? index}
                                        className="flex items-start justify-between gap-4 text-sm"
                                    >
                                        <div>
                                            <p className="font-medium text-foreground">
                                                {item.label}
                                                {quantity > 1 ? (
                                                    <span className="ms-1 font-normal text-muted-foreground">
                                                        ×{quantity}
                                                    </span>
                                                ) : null}
                                            </p>
                                            {item.description ? (
                                                <p className="text-xs text-muted-foreground">
                                                    {item.description}
                                                </p>
                                            ) : null}
                                        </div>
                                        <span className="shrink-0 font-medium text-foreground">
                                            {format(item.amount * quantity)}
                                        </span>
                                    </li>
                                );
                            })}
                        </ul>
                    ) : (
                        <p className="text-sm text-muted-foreground">No line items.</p>
                    )}
                    <dl className="space-y-2 border-t border-border pt-4 text-sm">
                        <div className="flex items-center justify-between gap-4">
                            <dt className="text-muted-foreground">Subtotal</dt>
                            <dd className="font-medium text-foreground">{format(subtotal)}</dd>
                        </div>
                        {appliedDiscount > 0 ? (
                            <div className="flex items-center justify-between gap-4">
                                <dt className="text-muted-foreground">Discount</dt>
                                <dd className="font-medium text-[var(--ui-color-success-text)]">
                                    −{format(appliedDiscount)}
                                </dd>
                            </div>
                        ) : null}
                        {safeTax > 0 ? (
                            <div className="flex items-center justify-between gap-4">
                                <dt className="text-muted-foreground">Tax</dt>
                                <dd className="font-medium text-foreground">{format(safeTax)}</dd>
                            </div>
                        ) : null}
                        <div className="flex items-center justify-between gap-4 border-t border-border pt-2 text-base">
                            <dt className="font-semibold text-foreground">Total</dt>
                            <dd className="font-bold text-foreground">{format(total)}</dd>
                        </div>
                    </dl>
                    <StripeCheckoutButton
                        checkoutUrl={checkoutUrl}
                        onCheckout={onCheckout}
                        onError={onCheckoutError}
                        loading={loading}
                        disabled={disabled}
                        errorMessage={errorMessage}
                        fullWidth
                    >
                        {checkoutLabel ?? "Continue to secure checkout"}
                    </StripeCheckoutButton>
                    {secureNotice ? (
                        <p className="flex items-start gap-2 text-xs text-muted-foreground">
                            <Lock aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                            <span>{secureNotice}</span>
                        </p>
                    ) : null}
                </CardContent>
            </Card>
        );
    },
);
CheckoutSummary.displayName = "CheckoutSummary";

export { CheckoutSummary };
