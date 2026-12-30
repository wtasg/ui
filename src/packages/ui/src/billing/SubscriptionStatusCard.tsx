"use client";

import * as React from "react";
import { cn } from "../utils/cn";
import { Badge, type BadgeProps } from "../primitives/Badge";
import { Button } from "../primitives/Button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "../primitives/Card";
import {
    formatBillingDate,
    formatBillingInterval,
    formatCurrency,
    type BillingInterval,
} from "./BillingFormatters";

/** Stripe subscription lifecycle states supported by the billing UI. */
export type SubscriptionStatus =
    | "active"
    | "trialing"
    | "past_due"
    | "canceled"
    | "incomplete"
    | "incomplete_expired"
    | "unpaid"
    | "paused";

/** Subscription details rendered inside {@link SubscriptionStatusCard}. */
export interface SubscriptionSummary {
    /** Current subscription status. */
    status: SubscriptionStatus;
    /** Human-readable plan name. */
    planName: string;
    /** Recurring price in major currency units. Omit for custom pricing. */
    price?: number;
    /** ISO 4217 currency code. Defaults to `"USD"`. */
    currency?: string;
    /** Billing interval unit. Defaults to `"month"`. */
    interval?: BillingInterval;
    /** Number of intervals between billings. Defaults to `1`. */
    intervalCount?: number;
    /** Start of the current billing period. */
    currentPeriodStart?: string | number | Date;
    /** End of the current billing period. */
    currentPeriodEnd?: string | number | Date;
    /** Whether cancellation is scheduled for the period end. */
    cancelAtPeriodEnd?: boolean;
    /** End of the active trial period. */
    trialEnd?: string | number | Date;
    /** Timestamp when the subscription was canceled. */
    canceledAt?: string | number | Date;
    /** Number of licensed seats, when applicable. */
    seats?: number;
}

export interface SubscriptionStatusCardProps extends Omit<
    React.HTMLAttributes<HTMLDivElement>,
    "title"
> {
    /** Subscription to summarize. */
    subscription: SubscriptionSummary;
    /** Small heading above the plan name. Defaults to `"Subscription"`. */
    title?: React.ReactNode;
    /** Locale used for dates and currency. Defaults to `"en-US"`. */
    locale?: string;
    /** Optional custom actions rendered before the built-in action buttons. */
    actions?: React.ReactNode;
    /** Shows a manage-billing action when provided. */
    onManage?: () => void;
    /** Manage-billing button label. Defaults to `"Manage billing"`. */
    manageLabel?: string;
    /** Shows a cancel-subscription action when provided. */
    onCancel?: () => void;
    /** Cancel button label. Defaults to `"Cancel subscription"`. */
    cancelLabel?: string;
    /** Shows a resume-subscription action when cancellation is scheduled. */
    onResume?: () => void;
    /** Resume button label. Defaults to `"Resume subscription"`. */
    resumeLabel?: string;
}

type StatusDisplay = {
    label: string;
    variant: NonNullable<BadgeProps["variant"]>;
};

const statusConfig: Record<SubscriptionStatus, StatusDisplay> = {
    active: { label: "Active", variant: "success" },
    trialing: { label: "Trialing", variant: "default" },
    past_due: { label: "Past due", variant: "warning" },
    canceled: { label: "Canceled", variant: "destructive" },
    incomplete: { label: "Incomplete", variant: "warning" },
    incomplete_expired: { label: "Expired", variant: "destructive" },
    unpaid: { label: "Unpaid", variant: "warning" },
    paused: { label: "Paused", variant: "secondary" },
};

const fallbackStatus: StatusDisplay = { label: "Unknown", variant: "secondary" };

function buildStatusMessage(subscription: SubscriptionSummary, locale: string): string {
    const periodEnd =
        subscription.currentPeriodEnd !== undefined
            ? formatBillingDate(subscription.currentPeriodEnd, locale)
            : null;

    if (subscription.cancelAtPeriodEnd) {
        return periodEnd
            ? `Cancels on ${periodEnd}.`
            : "Cancellation is scheduled for the end of the billing period.";
    }

    switch (subscription.status) {
        case "trialing":
            return subscription.trialEnd !== undefined
                ? `Trial ends ${formatBillingDate(subscription.trialEnd, locale)}.`
                : "Your trial is active.";
        case "active":
            return periodEnd ? `Renews on ${periodEnd}.` : "Your subscription is active.";
        case "canceled":
            return subscription.canceledAt !== undefined
                ? `Canceled on ${formatBillingDate(subscription.canceledAt, locale)}.`
                : "This subscription has been canceled.";
        case "past_due":
            return "Payment failed. Update your payment method to keep access.";
        case "incomplete":
            return "The initial payment is incomplete. Complete checkout to activate the subscription.";
        case "incomplete_expired":
            return "The initial payment expired before the subscription was activated.";
        case "unpaid":
            return "The latest invoice is unpaid. Update your payment method to restore service.";
        case "paused":
            return "This subscription is paused.";
        default:
            return "Subscription status is unavailable.";
    }
}

/**
 * Summary card for the current subscription with Stripe lifecycle status,
 * renewal or cancellation messaging, billing period details, and actions.
 */
const SubscriptionStatusCard = React.forwardRef<HTMLDivElement, SubscriptionStatusCardProps>(
    (
        {
            subscription,
            title = "Subscription",
            locale = "en-US",
            actions,
            onManage,
            manageLabel = "Manage billing",
            onCancel,
            cancelLabel = "Cancel subscription",
            onResume,
            resumeLabel = "Resume subscription",
            className,
            ...props
        },
        ref,
    ) => {
        const status = statusConfig[subscription.status] ?? fallbackStatus;
        const currency = subscription.currency ?? "USD";
        const interval = subscription.interval ?? "month";
        const intervalCount = subscription.intervalCount ?? 1;
        const priceSummary =
            subscription.price === undefined
                ? "Custom pricing"
                : `${formatCurrency(subscription.price, { currency, locale })} / ${formatBillingInterval(
                      interval,
                      intervalCount,
                  )}`;
        const message = buildStatusMessage(subscription, locale);
        const hasPeriod =
            subscription.currentPeriodStart !== undefined ||
            subscription.currentPeriodEnd !== undefined;
        const periodLabel = [
            subscription.currentPeriodStart !== undefined
                ? formatBillingDate(subscription.currentPeriodStart, locale)
                : null,
            subscription.currentPeriodEnd !== undefined
                ? formatBillingDate(subscription.currentPeriodEnd, locale)
                : null,
        ]
            .filter(Boolean)
            .join(" – ");
        const showCancelAction =
            onCancel !== undefined &&
            !subscription.cancelAtPeriodEnd &&
            subscription.status !== "canceled" &&
            subscription.status !== "incomplete_expired";
        const showResumeAction = onResume !== undefined && Boolean(subscription.cancelAtPeriodEnd);
        const hasBuiltInActions = Boolean(onManage || showCancelAction || showResumeAction);

        return (
            <Card ref={ref} className={cn("h-full", className)} {...props}>
                <CardHeader className="gap-1">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="space-y-1">
                            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                                {title}
                            </p>
                            <CardTitle>{subscription.planName}</CardTitle>
                        </div>
                        <Badge
                            variant={status.variant}
                            className={
                                status.variant === "success"
                                    ? "bg-[var(--ui-color-success-fill)]"
                                    : status.variant === "warning"
                                      ? "bg-[var(--ui-color-warning-fill)]"
                                      : undefined
                            }
                        >
                            {status.label}
                        </Badge>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-1">
                        <p className="text-2xl font-semibold tracking-tight text-foreground">
                            {priceSummary}
                        </p>
                        <p className="text-sm text-muted-foreground">{message}</p>
                    </div>
                    {hasPeriod ||
                    subscription.trialEnd !== undefined ||
                    subscription.canceledAt !== undefined ||
                    subscription.seats !== undefined ? (
                        <dl className="grid gap-2 text-sm sm:grid-cols-2">
                            {hasPeriod ? (
                                <div>
                                    <dt className="text-xs text-muted-foreground">
                                        Current period
                                    </dt>
                                    <dd className="font-medium text-foreground">{periodLabel}</dd>
                                </div>
                            ) : null}
                            {subscription.trialEnd !== undefined ? (
                                <div>
                                    <dt className="text-xs text-muted-foreground">Trial ends</dt>
                                    <dd className="font-medium text-foreground">
                                        {formatBillingDate(subscription.trialEnd, locale)}
                                    </dd>
                                </div>
                            ) : null}
                            {subscription.canceledAt !== undefined ? (
                                <div>
                                    <dt className="text-xs text-muted-foreground">Canceled</dt>
                                    <dd className="font-medium text-foreground">
                                        {formatBillingDate(subscription.canceledAt, locale)}
                                    </dd>
                                </div>
                            ) : null}
                            {subscription.seats !== undefined ? (
                                <div>
                                    <dt className="text-xs text-muted-foreground">Seats</dt>
                                    <dd className="font-medium text-foreground">
                                        {subscription.seats}{" "}
                                        {subscription.seats === 1 ? "seat" : "seats"}
                                    </dd>
                                </div>
                            ) : null}
                        </dl>
                    ) : null}
                </CardContent>
                {actions || hasBuiltInActions ? (
                    <CardFooter className="flex-wrap gap-2">
                        {actions}
                        {onManage ? (
                            <Button type="button" size="sm" priority="secondary" onClick={onManage}>
                                {manageLabel}
                            </Button>
                        ) : null}
                        {showResumeAction ? (
                            <Button type="button" size="sm" onClick={onResume}>
                                {resumeLabel}
                            </Button>
                        ) : null}
                        {showCancelAction ? (
                            <Button type="button" size="sm" priority="tertiary" onClick={onCancel}>
                                {cancelLabel}
                            </Button>
                        ) : null}
                    </CardFooter>
                ) : null}
            </Card>
        );
    },
);
SubscriptionStatusCard.displayName = "SubscriptionStatusCard";

export { SubscriptionStatusCard };
