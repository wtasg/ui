"use client";

import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { cn } from "../utils/cn";

export interface LabelProps extends React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root> {
    /** Displays a required indicator after the label text. */
    required?: boolean;
}

/**
 * Accessible form label built on Radix Label with an optional required indicator.
 */
const Label = React.forwardRef<React.ComponentRef<typeof LabelPrimitive.Root>, LabelProps>(
    ({ className, required = false, children, ...props }, ref) => (
        <LabelPrimitive.Root
            ref={ref}
            className={cn(
                "text-sm font-medium leading-none text-foreground peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
                className,
            )}
            {...props}
        >
            {children}
            {required ? (
                <span aria-hidden="true" className="ms-0.5 text-[var(--ui-color-danger-text)]">
                    *
                </span>
            ) : null}
        </LabelPrimitive.Root>
    ),
);
Label.displayName = "Label";

export { Label };
