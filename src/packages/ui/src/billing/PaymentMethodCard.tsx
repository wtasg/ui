"use client";

import * as React from "react";
import { CreditCard } from "lucide-react";
import { cn } from "../utils/cn";
import { Badge } from "../primitives/Badge";
import { Button } from "../primitives/Button";
import { Card, CardContent } from "../primitives/Card";

/** Card brands supported by Stripe payment method UI. */
export type PaymentMethodBrand =
    | "visa"
    | "mastercard"
    | "amex"
    | "american_express"
    | "discover"
    | "diners"
    | "jcb"
    | "unionpay"
    | "link"
    | "cartes_bancaires"
    | "eftpos_au"
    | "unknown";

/** Payment method details rendered inside {@link PaymentMethodCard}. */
export interface PaymentMethodSummary {
    /** Stripe payment method identifier. */
    id: string;
    /** Card network brand. */
    brand: PaymentMethodBrand;
    /** Last four digits of the card. */
    last4: string;
    /** Expiration month (1-12). */
    expMonth: number;
    /** Four-digit expiration year. */
    expYear: number;
    /** Optional cardholder name. */
    cardholderName?: string;
    /** Optional billing email associated with the card. */
    billingEmail?: string;
    /** Marks this as the customer's default payment method. */
    isDefault?: boolean;
}

export interface PaymentMethodCardProps extends Omit<
    React.HTMLAttributes<HTMLDivElement>,
    "title"
> {
    /** Payment method to display. */
    paymentMethod: PaymentMethodSummary;
    /** Shows a set-as-default action when the method is not already default. */
    onSetDefault?: (paymentMethod: PaymentMethodSummary) => void;
    /** Shows an edit action when provided. */
    onEdit?: (paymentMethod: PaymentMethodSummary) => void;
    /** Shows a remove action when provided. */
    onRemove?: (paymentMethod: PaymentMethodSummary) => void;
    /** Optional custom actions rendered after the built-in actions. */
    actions?: React.ReactNode;
}

const brandLabels: Record<PaymentMethodBrand, string> = {
    visa: "Visa",
    mastercard: "Mastercard",
    amex: "American Express",
    american_express: "American Express",
    discover: "Discover",
    diners: "Diners Club",
    jcb: "JCB",
    unionpay: "UnionPay",
    link: "Link",
    cartes_bancaires: "Cartes Bancaires",
    eftpos_au: "Eftpos Australia",
    unknown: "Card",
};

function formatExpiry(month: number, year: number): string {
    const normalizedMonth = Number.isFinite(month)
        ? Math.min(12, Math.max(1, Math.trunc(month)))
        : 1;
    const normalizedYear = Number.isFinite(year) ? Math.trunc(year) : new Date().getFullYear();
    return `${String(normalizedMonth).padStart(2, "0")}/${normalizedYear}`;
}

/**
 * Payment method card for Stripe cards with brand recognition, default state,
 * expiry metadata, and set-default, edit, and remove actions.
 */
const PaymentMethodCard = React.forwardRef<HTMLDivElement, PaymentMethodCardProps>(
    ({ paymentMethod, onSetDefault, onEdit, onRemove, actions, className, ...props }, ref) => {
        const brandLabel = brandLabels[paymentMethod.brand] ?? brandLabels.unknown;
        const methodLabel = `${brandLabel} ending in ${paymentMethod.last4}`;
        const showSetDefault = onSetDefault !== undefined && !paymentMethod.isDefault;

        return (
            <Card ref={ref} className={cn("h-full", className)} {...props}>
                <CardContent className="space-y-4 pt-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-muted text-muted-foreground">
                                <CreditCard aria-hidden="true" className="h-5 w-5" />
                            </span>
                            <div>
                                <p className="font-semibold text-foreground">{brandLabel}</p>
                                <p className="text-sm text-muted-foreground">
                                    •••• •••• •••• {paymentMethod.last4}
                                </p>
                            </div>
                        </div>
                        {paymentMethod.isDefault ? (
                            <Badge variant="success" className="bg-[var(--ui-color-success-fill)]">
                                Default
                            </Badge>
                        ) : null}
                    </div>
                    <dl className="grid gap-2 text-sm sm:grid-cols-2">
                        <div>
                            <dt className="text-xs text-muted-foreground">Expires</dt>
                            <dd className="font-medium text-foreground">
                                {formatExpiry(paymentMethod.expMonth, paymentMethod.expYear)}
                            </dd>
                        </div>
                        {paymentMethod.cardholderName ? (
                            <div>
                                <dt className="text-xs text-muted-foreground">Cardholder</dt>
                                <dd className="font-medium text-foreground">
                                    {paymentMethod.cardholderName}
                                </dd>
                            </div>
                        ) : null}
                        {paymentMethod.billingEmail ? (
                            <div>
                                <dt className="text-xs text-muted-foreground">Billing email</dt>
                                <dd className="font-medium text-foreground">
                                    {paymentMethod.billingEmail}
                                </dd>
                            </div>
                        ) : null}
                    </dl>
                    {showSetDefault || onEdit || onRemove || actions ? (
                        <div className="flex flex-wrap gap-2 border-t border-border pt-4">
                            {showSetDefault ? (
                                <Button
                                    type="button"
                                    size="sm"
                                    priority="secondary"
                                    ariaLabel={`Set ${methodLabel} as default`}
                                    onClick={() => onSetDefault?.(paymentMethod)}
                                >
                                    Set as default
                                </Button>
                            ) : null}
                            {onEdit ? (
                                <Button
                                    type="button"
                                    size="sm"
                                    priority="tertiary"
                                    ariaLabel={`Edit ${methodLabel}`}
                                    onClick={() => onEdit(paymentMethod)}
                                >
                                    Edit
                                </Button>
                            ) : null}
                            {onRemove ? (
                                <Button
                                    type="button"
                                    size="sm"
                                    priority="tertiary"
                                    ariaLabel={`Remove ${methodLabel}`}
                                    onClick={() => onRemove(paymentMethod)}
                                >
                                    Remove
                                </Button>
                            ) : null}
                            {actions}
                        </div>
                    ) : null}
                </CardContent>
            </Card>
        );
    },
);
PaymentMethodCard.displayName = "PaymentMethodCard";

export { PaymentMethodCard };
