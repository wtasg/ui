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
        const indeterminate = value === null || value === undefined;
        const clamped = indeterminate
            ? null
            : Math.min(Math.max(Number.isFinite(value) ? value : 0, 0), max);
        const percentage = clamped === null || max <= 0 ? 0 : (clamped / max) * 100;

        return (
            <ProgressPrimitive.Root
                ref={ref}
                value={clamped}
                max={max}
                className={cn(
                    "relative h-2 w-full overflow-hidden rounded-full bg-[var(--ui-color-neutral-200)] dark:bg-[var(--ui-color-neutral-700)]",
                    className,
                )}
                {...props}
            >
                <ProgressPrimitive.Indicator
                    className={cn(
                        indeterminate
                            ? "absolute inset-y-0 start-0 w-2/5 rounded-full bg-primary-600 animate-progress-indeterminate"
                            : "h-full w-full flex-1 bg-primary-600 transition-all",
                        indicatorClassName,
                    )}
                    style={
                        indeterminate
                            ? undefined
                            : { transform: `translateX(-${100 - percentage}%)` }
                    }
                />
            </ProgressPrimitive.Root>
        );
    },
);
Progress.displayName = "Progress";

export { Progress };
