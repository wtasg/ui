"use client";

import * as React from "react";
import { AlertTriangle } from "lucide-react";
import { cn } from "../utils/cn";
import { Button } from "../primitives/Button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "./Dialog";

/** Visual tone of a {@link ConfirmDialog}. */
export type ConfirmDialogVariant = "default" | "destructive";

export interface ConfirmDialogProps {
    /** Controlled open state. */
    open?: boolean;
    /** Initial open state for uncontrolled usage. */
    defaultOpen?: boolean;
    /** Called whenever the dialog requests an open-state change. */
    onOpenChange?: (open: boolean) => void;
    /** Optional trigger element that opens the dialog. */
    trigger?: React.ReactNode;
    /** Dialog title. */
    title: React.ReactNode;
    /** Supporting dialog description. */
    description?: React.ReactNode;
    /** Additional confirmation details rendered in the dialog body. */
    children?: React.ReactNode;
    /** Confirm button label. */
    confirmLabel?: string;
    /** Cancel button label. */
    cancelLabel?: string;
    /** Called when the user confirms. Promises keep the dialog busy until settled. */
    onConfirm?: () => void | Promise<void>;
    /** Called when the user cancels. */
    onCancel?: () => void;
    /** Visual tone for the confirm button and icon. Defaults to `"default"`. */
    variant?: ConfirmDialogVariant;
    /** Optional custom icon shown before the title. */
    icon?: React.ReactNode;
    /** Shows the confirm button in a loading state. */
    loading?: boolean;
    /** Disables confirmation. */
    disabled?: boolean;
    /** Keeps the dialog open after a successful confirmation. */
    closeOnConfirm?: boolean;
    /** Fallback error message when confirmation rejects without an Error message. */
    errorMessage?: string;
    /** Optional class name for the dialog content. */
    className?: string;
}

/**
 * Accessible confirmation dialog built on the library Dialog with async
 * confirmation, busy state, error handling, and danger styling.
 */
function ConfirmDialog({
    open,
    defaultOpen = false,
    onOpenChange,
    trigger,
    title,
    description,
    children,
    confirmLabel = "Confirm",
    cancelLabel = "Cancel",
    onConfirm,
    onCancel,
    variant = "default",
    icon,
    loading = false,
    disabled = false,
    closeOnConfirm = true,
    errorMessage = "Something went wrong. Please try again.",
    className,
}: ConfirmDialogProps) {
    const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
    const [pending, setPending] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);
    const confirmRunIdRef = React.useRef(0);
    const isOpen = open ?? internalOpen;
    const busy = loading || pending;

    React.useEffect(() => {
        if (!isOpen) {
            confirmRunIdRef.current += 1;
            setPending(false);
            setError(null);
        }
    }, [isOpen]);

    const setOpen = (nextOpen: boolean) => {
        // Ignore close requests (Escape, backdrop, close button) while an
        // async confirmation is in flight so a late rejection cannot leave
        // a stale error for the next open. Consumers keep full control via
        // the controlled `open` prop.
        if (busy && !nextOpen) {
            return;
        }
        if (open === undefined) {
            setInternalOpen(nextOpen);
        }
        if (!nextOpen) {
            setError(null);
        }
        onOpenChange?.(nextOpen);
    };

    const handleCancel = () => {
        if (busy) {
            return;
        }
        onCancel?.();
        setOpen(false);
    };

    const handleConfirm = async () => {
        if (disabled || busy) {
            return;
        }
        const runId = ++confirmRunIdRef.current;
        setError(null);
        try {
            setPending(true);
            await onConfirm?.();
            if (confirmRunIdRef.current !== runId) {
                return;
            }
            if (closeOnConfirm) {
                setOpen(false);
            }
        } catch (caughtError) {
            if (confirmRunIdRef.current !== runId) {
                return;
            }
            setError(
                caughtError instanceof Error && caughtError.message
                    ? caughtError.message
                    : errorMessage,
            );
        } finally {
            if (confirmRunIdRef.current === runId) {
                setPending(false);
            }
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={setOpen}>
            {trigger ? <DialogTrigger asChild>{trigger}</DialogTrigger> : null}
            <DialogContent className={cn("sm:max-w-md", className)}>
                <DialogHeader>
                    {Boolean(icon) || variant === "destructive" ? (
                        <span
                            className={cn(
                                "mb-1 inline-flex h-10 w-10 items-center justify-center rounded-full",
                                variant === "destructive"
                                    ? "bg-[var(--ui-color-danger-soft)] text-[var(--ui-color-danger-text)]"
                                    : "bg-surface-muted text-muted-foreground",
                            )}
                        >
                            {icon ?? <AlertTriangle aria-hidden="true" className="h-5 w-5" />}
                        </span>
                    ) : null}
                    <DialogTitle>{title}</DialogTitle>
                    {description ? <DialogDescription>{description}</DialogDescription> : null}
                </DialogHeader>
                {children ? (
                    <div className="py-2 text-sm text-muted-foreground">{children}</div>
                ) : null}
                {error ? (
                    <p
                        role="alert"
                        className="rounded-md border border-[var(--ui-color-danger-border)] bg-[var(--ui-color-danger-soft)] px-3 py-2 text-sm text-[var(--ui-color-danger-text)]"
                    >
                        {error}
                    </p>
                ) : null}
                <DialogFooter>
                    <Button
                        type="button"
                        priority="secondary"
                        onClick={handleCancel}
                        disabled={busy}
                    >
                        {cancelLabel}
                    </Button>
                    <Button
                        type="button"
                        priority={variant === "destructive" ? "danger" : "primary"}
                        onClick={() => void handleConfirm()}
                        loading={busy}
                        disabled={disabled}
                    >
                        {confirmLabel}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
ConfirmDialog.displayName = "ConfirmDialog";

export { ConfirmDialog };
