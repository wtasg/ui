"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../utils/cn";
import { wrapWithPanelFrame, type PanelFrameConfig } from "../components/PanelFrame";

const alertVariants = cva(
    "relative w-full rounded-lg border p-4 text-sm [&>svg]:absolute [&>svg]:start-4 [&>svg]:top-4 [&>svg]:h-4 [&>svg]:w-4 [&>svg~*]:ps-7",
    {
        variants: {
            variant: {
                default: "border-border bg-surface text-foreground",
                info: "border-blue-200 bg-blue-50 text-blue-900 dark:border-blue-900 dark:bg-blue-950 dark:text-blue-100",
                success:
                    "border-green-200 bg-green-50 text-green-900 dark:border-green-900 dark:bg-green-950 dark:text-green-100",
                warning:
                    "border-yellow-200 bg-yellow-50 text-yellow-900 dark:border-yellow-900 dark:bg-yellow-950 dark:text-yellow-100",
                destructive:
                    "border-red-200 bg-red-50 text-red-900 dark:border-red-900 dark:bg-red-950 dark:text-red-100",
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
