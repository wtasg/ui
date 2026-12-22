"use client";

import * as React from "react";
import { AlertTriangle, CheckCircle2, Clock, XCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle, type AlertProps } from "../primitives/Alert";
import { Button } from "../primitives/Button";

/** Checkout or payment statuses rendered by {@link PaymentStatusAlert}. */
export type PaymentStatus = "succeeded" | "processing" | "requires_action" | "canceled" | "failed";

export interface PaymentStatusAlertProps extends Omit<
    React.HTMLAttributes<HTMLDivElement>,
    "title"
> {
    /** Current Stripe payment or checkout status. */
    status: PaymentStatus;
    /** Optional title override. Pass `null` to hide the title. */
    title?: React.ReactNode;
    /** Optional description override. Pass `null` to hide the description. */
    description?: React.ReactNode;
    /** Optional Stripe payment intent or checkout session reference. */
    paymentId?: string;
    /** Optional custom action rendered beside the built-in retry button. */
    action?: React.ReactNode;
    /** Shows a retry action when provided. */
    onRetry?: () => void;
    /** Retry button label. Defaults to `"Try again"`. */
    retryLabel?: string;
}

interface PaymentStatusConfig {
    variant: NonNullable<AlertProps["variant"]>;
    title: string;
    description: string;
    role: "status" | "alert";
    icon: React.ComponentType<{ "aria-hidden"?: boolean; className?: string }>;
}

const fallbackPaymentStatusConfig: PaymentStatusConfig = {
    variant: "default",
    title: "Payment status unavailable",
    description: "We could not determine the current payment status.",
    role: "status",
    icon: Clock,
};

const paymentStatusConfig: Record<PaymentStatus, PaymentStatusConfig> = {
    succeeded: {
        variant: "success",
        title: "Payment successful",
        description: "Your payment was processed and a receipt will be emailed to you.",
        role: "status",
        icon: CheckCircle2,
    },
    processing: {
        variant: "info",
        title: "Payment processing",
        description: "We are waiting for confirmation from Stripe. This page will update shortly.",
        role: "status",
        icon: Clock,
    },
    requires_action: {
        variant: "warning",
        title: "Additional action required",
        description: "Complete the next step to finish your payment.",
        role: "status",
        icon: AlertTriangle,
    },
    canceled: {
        variant: "warning",
        title: "Checkout canceled",
        description: "No charge was made. You can resume checkout whenever you are ready.",
        role: "status",
        icon: XCircle,
    },
    failed: {
        variant: "destructive",
        title: "Payment failed",
        description:
            "Your payment could not be completed. Check your payment details and try again.",
        role: "alert",
        icon: XCircle,
    },
};

/**
 * Status banner for Stripe checkout return pages and payment feedback, with
 * semantic alert tones, icons, optional payment reference, and retry action.
 */
const PaymentStatusAlert = React.forwardRef<HTMLDivElement, PaymentStatusAlertProps>(
    (
        {
            status,
            title,
            description,
            paymentId,
            action,
            onRetry,
            retryLabel = "Try again",
            ...props
        },
        ref,
    ) => {
        const config = paymentStatusConfig[status] ?? fallbackPaymentStatusConfig;
        const Icon = config.icon;
        const resolvedTitle = title !== undefined ? title : config.title;
        const resolvedDescription = description !== undefined ? description : config.description;

        return (
            <Alert ref={ref} variant={config.variant} role={config.role} {...props}>
                <Icon aria-hidden={true} className="h-4 w-4" />
                {resolvedTitle ? <AlertTitle>{resolvedTitle}</AlertTitle> : null}
                {resolvedDescription || paymentId ? (
                    <AlertDescription>
                        {resolvedDescription ? <p>{resolvedDescription}</p> : null}
                        {paymentId ? (
                            <p className="mt-1 text-xs opacity-80">
                                Reference: <span className="font-mono">{paymentId}</span>
                            </p>
                        ) : null}
                    </AlertDescription>
                ) : null}
                {action || onRetry ? (
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                        {action}
                        {onRetry ? (
                            <Button
                                type="button"
                                size="sm"
                                priority={status === "failed" ? "primary" : "secondary"}
                                onClick={onRetry}
                            >
                                {retryLabel}
                            </Button>
                        ) : null}
                    </div>
                ) : null}
            </Alert>
        );
    },
);
PaymentStatusAlert.displayName = "PaymentStatusAlert";

export { PaymentStatusAlert };
