"use client";

import * as React from "react";
import { cn } from "../utils/cn";
import { Button, type ButtonPriority, type ButtonSize } from "../primitives/Button";

export interface StripeCheckoutButtonProps {
    /** Server-created Stripe Checkout Session URL. Unsafe URLs are not linked. */
    checkoutUrl?: string;
    /** Callback that creates a Checkout Session or redirects to Stripe. Used when no `checkoutUrl` is set. */
    onCheckout?: () => void | Promise<void>;
    /** Button label. Defaults to `"Continue to secure checkout"`. */
    children?: React.ReactNode;
    /** Externally controlled loading state. */
    loading?: boolean;
    /** Disables the button. */
    disabled?: boolean;
    /** Fallback error message when checkout fails without an Error message. */
    errorMessage?: string;
    /** Called with the thrown error when checkout fails. */
    onError?: (error: unknown) => void;
    /** Button size. Defaults to `"lg"`. */
    size?: ButtonSize;
    /** Button visual priority. Defaults to `"primary"`. */
    priority?: ButtonPriority;
    /** Expands the button to the wrapper width. Defaults to `true`. */
    fullWidth?: boolean;
    /** Optional accessible label overriding the visible children. */
    ariaLabel?: string;
    /** Optional class name for the button wrapper. */
    className?: string;
}

export interface StripePortalButtonProps {
    /** Server-created Stripe Customer Portal URL. Unsafe URLs are not linked. */
    portalUrl?: string;
    /** Callback that creates a portal session or redirects to Stripe. Used when no `portalUrl` is set. */
    onOpenPortal?: () => void | Promise<void>;
    /** Button label. Defaults to `"Manage billing"`. */
    children?: React.ReactNode;
    /** Externally controlled loading state. */
    loading?: boolean;
    /** Disables the button. */
    disabled?: boolean;
    /** Fallback error message when opening the portal fails without an Error message. */
    errorMessage?: string;
    /** Called with the thrown error when opening the portal fails. */
    onError?: (error: unknown) => void;
    /** Button size. Defaults to `"md"`. */
    size?: ButtonSize;
    /** Button visual priority. Defaults to `"secondary"`. */
    priority?: ButtonPriority;
    /** Expands the button to the wrapper width. Defaults to `false`. */
    fullWidth?: boolean;
    /** Optional accessible label overriding the visible children. */
    ariaLabel?: string;
    /** Optional class name for the button wrapper. */
    className?: string;
}

interface StripeAsyncActionButtonProps {
    url?: string;
    onAction?: () => void | Promise<void>;
    onError?: (error: unknown) => void;
    errorMessage: string;
    loading?: boolean;
    disabled?: boolean;
    size: ButtonSize;
    priority: ButtonPriority;
    fullWidth: boolean;
    ariaLabel?: string;
    className?: string;
    children: React.ReactNode;
}

function StripeAsyncActionButton({
    url,
    onAction,
    onError,
    errorMessage,
    loading = false,
    disabled = false,
    size,
    priority,
    fullWidth,
    ariaLabel,
    className,
    children,
}: StripeAsyncActionButtonProps) {
    const [pending, setPending] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);
    const runIdRef = React.useRef(0);
    const busy = loading || pending;
    const isLink = typeof url === "string" && url.length > 0;
    const unavailable = !isLink && onAction === undefined;

    React.useEffect(
        () => () => {
            runIdRef.current += 1;
        },
        [],
    );

    const handleAction = async () => {
        if (!onAction || busy) {
            return;
        }
        const runId = ++runIdRef.current;
        setError(null);
        setPending(true);
        try {
            await onAction();
        } catch (caughtError) {
            if (runIdRef.current !== runId) {
                return;
            }
            setError(
                caughtError instanceof Error && caughtError.message
                    ? caughtError.message
                    : errorMessage,
            );
            onError?.(caughtError);
        } finally {
            if (runIdRef.current === runId) {
                setPending(false);
            }
        }
    };

    return (
        <div className={cn("space-y-2", fullWidth && "w-full", className)}>
            <Button
                type={isLink ? undefined : "button"}
                href={isLink ? url : undefined}
                size={size}
                priority={priority}
                fullWidth={fullWidth}
                loading={busy}
                disabled={disabled || unavailable}
                ariaLabel={ariaLabel}
                onClick={isLink ? undefined : () => void handleAction()}
            >
                {children}
            </Button>
            {error ? (
                <p
                    role="alert"
                    className="rounded-md border border-[var(--ui-color-danger-border)] bg-[var(--ui-color-danger-soft)] px-3 py-2 text-sm text-[var(--ui-color-danger-text)]"
                >
                    {error}
                </p>
            ) : null}
        </div>
    );
}

/**
 * Button for starting a Stripe Checkout flow from either a server-created
 * session URL or an async session-creation callback, with loading and error
 * feedback.
 */
function StripeCheckoutButton({
    checkoutUrl,
    onCheckout,
    children = "Continue to secure checkout",
    loading = false,
    disabled = false,
    errorMessage = "Unable to start checkout. Please try again.",
    onError,
    size = "lg",
    priority = "primary",
    fullWidth = true,
    ariaLabel,
    className,
}: StripeCheckoutButtonProps) {
    return (
        <StripeAsyncActionButton
            url={checkoutUrl}
            onAction={onCheckout}
            onError={onError}
            errorMessage={errorMessage}
            loading={loading}
            disabled={disabled}
            size={size}
            priority={priority}
            fullWidth={fullWidth}
            ariaLabel={ariaLabel}
            className={className}
        >
            {children}
        </StripeAsyncActionButton>
    );
}

/**
 * Button for opening the Stripe Customer Portal from either a server-created
 * portal URL or an async session-creation callback, with loading and error
 * feedback.
 */
function StripePortalButton({
    portalUrl,
    onOpenPortal,
    children = "Manage billing",
    loading = false,
    disabled = false,
    errorMessage = "Unable to open the billing portal. Please try again.",
    onError,
    size = "md",
    priority = "secondary",
    fullWidth = false,
    ariaLabel,
    className,
}: StripePortalButtonProps) {
    return (
        <StripeAsyncActionButton
            url={portalUrl}
            onAction={onOpenPortal}
            onError={onError}
            errorMessage={errorMessage}
            loading={loading}
            disabled={disabled}
            size={size}
            priority={priority}
            fullWidth={fullWidth}
            ariaLabel={ariaLabel}
            className={className}
        >
            {children}
        </StripeAsyncActionButton>
    );
}

StripeCheckoutButton.displayName = "StripeCheckoutButton";
StripePortalButton.displayName = "StripePortalButton";

export { StripeCheckoutButton, StripePortalButton };
