"use client";

import * as React from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";
import { cn } from "../utils/cn";

export interface ProgressProps extends React.ComponentPropsWithoutRef<
    typeof ProgressPrimitive.Root
> {
    /** Optional class name for the filled progress indicator. */
    indicatorClassName?: string;
}

/**
 * Accessible determinate progress bar. Omit or pass `null` for an indeterminate bar.
 */
const Progress = React.forwardRef<React.ComponentRef<typeof ProgressPrimitive.Root>, ProgressProps>(
    ({ className, indicatorClassName, value, max = 100, ...props }, ref) => {
        const clamped =
            value === null || value === undefined ? null : Math.min(Math.max(value, 0), max);
        const percentage = clamped ?? 0;

        return (
            <ProgressPrimitive.Root
                ref={ref}
                value={clamped}
                max={max}
                className={cn(
                    "relative h-2 w-full overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-700",
                    className,
                )}
                {...props}
            >
                <ProgressPrimitive.Indicator
                    className={cn(
                        "h-full w-full flex-1 bg-primary-600 transition-all",
                        indicatorClassName,
                    )}
                    style={{ transform: `translateX(-${100 - percentage}%)` }}
                />
            </ProgressPrimitive.Root>
        );
    },
);
Progress.displayName = "Progress";

export { Progress };
