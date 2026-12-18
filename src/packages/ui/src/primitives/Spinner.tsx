"use client";

import * as React from "react";
import { LoaderCircle } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../utils/cn";

const spinnerVariants = cva("animate-spin text-current", {
    variants: {
        size: {
            sm: "h-3 w-3",
            default: "h-4 w-4",
            lg: "h-6 w-6",
            xl: "h-8 w-8",
        },
    },
    defaultVariants: {
        size: "default",
    },
});

export interface SpinnerProps
    extends
        Omit<React.HTMLAttributes<HTMLSpanElement>, "children">,
        VariantProps<typeof spinnerVariants> {
    /** Accessible status text announced to assistive technology. */
    label?: string;
}

/**
 * Loading spinner with a screen-reader status label.
 */
const Spinner = React.forwardRef<HTMLSpanElement, SpinnerProps>(
    ({ className, size, label = "Loading", ...props }, ref) => (
        <span
            ref={ref}
            role="status"
            aria-live="polite"
            className={cn("inline-flex items-center justify-center", className)}
            {...props}
        >
            <LoaderCircle aria-hidden="true" className={spinnerVariants({ size })} />
            <span className="sr-only">{label}</span>
        </span>
    ),
);
Spinner.displayName = "Spinner";

export { Spinner, spinnerVariants };
