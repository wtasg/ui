"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../utils/cn";
import { wrapWithPanelFrame } from "../components/panelFrame.wrap";
import type { PanelFrameConfig } from "../components/PanelFrame";

const alertVariants = cva(
    "relative w-full rounded-lg border p-4 text-sm [&>svg]:absolute [&>svg]:start-4 [&>svg]:top-4 [&>svg]:h-4 [&>svg]:w-4 [&>svg~*]:ps-7",
    {
        variants: {
            variant: {
                default: "border-border bg-surface text-foreground",
                info: "border-[var(--ui-color-info-border)] bg-[var(--ui-color-info-soft)] text-[var(--ui-color-info-text)]",
                success:
                    "border-[var(--ui-color-success-border)] bg-[var(--ui-color-success-soft)] text-[var(--ui-color-success-text)]",
                warning:
                    "border-[var(--ui-color-warning-border)] bg-[var(--ui-color-warning-soft)] text-[var(--ui-color-warning-text)]",
                destructive:
                    "border-[var(--ui-color-danger-border)] bg-[var(--ui-color-danger-soft)] text-[var(--ui-color-danger-text)]",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    },
);

export interface AlertProps
    extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof alertVariants> {
    /** Opt-in panel chrome flags (floatable, left/right fixed, maximizable, minimizable, closeable). */
    panel?: PanelFrameConfig | boolean;
}

/**
 * Inline status message with semantic alert styling.
 */
const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
    ({ className, variant, panel, ...props }, ref) =>
        wrapWithPanelFrame(
            panel,
            <div
                ref={ref}
                role="alert"
                className={cn(alertVariants({ variant }), className)}
                {...props}
            />,
        ),
);
Alert.displayName = "Alert";

const AlertTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
    ({ className, ...props }, ref) => (
        <h5
            ref={ref}
            className={cn("mb-1 font-medium leading-none tracking-tight", className)}
            {...props}
        />
    ),
);
AlertTitle.displayName = "AlertTitle";

const AlertDescription = React.forwardRef<
    HTMLParagraphElement,
    React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
    <div ref={ref} className={cn("text-sm [&_p]:leading-relaxed", className)} {...props} />
));
AlertDescription.displayName = "AlertDescription";

export { Alert, AlertTitle, AlertDescription, alertVariants };
