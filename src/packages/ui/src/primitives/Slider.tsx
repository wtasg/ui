"use client";

import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";
import { cn } from "../utils/cn";

export interface SliderProps extends Omit<
    React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>,
    "value" | "defaultValue" | "onValueChange" | "className"
> {
    className?: string;
    value?: number[];
    defaultValue?: number[];
    onValueChange?: (value: number[]) => void;
    /** Displays the current value next to the slider. */
    showValue?: boolean;
    /** Custom formatter for the displayed value. */
    formatValue?: (value: number) => string;
}

/**
 * Accessible single or range slider with optional value display.
 */
const Slider = React.forwardRef<React.ComponentRef<typeof SliderPrimitive.Root>, SliderProps>(
    (
        {
            className,
            value,
            defaultValue,
            onValueChange,
            min = 0,
            max = 100,
            showValue = false,
            formatValue = (current) => String(current),
            "aria-label": ariaLabel,
            "aria-labelledby": ariaLabelledBy,
            ...props
        },
        ref,
    ) => {
        const [internalValues, setInternalValues] = React.useState<number[]>(
            () => defaultValue ?? [min],
        );
        const values = value ?? internalValues;
        const handleValueChange = (nextValues: number[]) => {
            if (value === undefined) {
                setInternalValues(nextValues);
            }
            onValueChange?.(nextValues);
        };
        const root = (
            <SliderPrimitive.Root
                ref={ref}
                value={value}
                defaultValue={defaultValue}
                onValueChange={handleValueChange}
                min={min}
                max={max}
                className={cn(
                    "relative flex w-full touch-none select-none items-center data-[disabled]:opacity-50",
                    !showValue && className,
                )}
                {...props}
            >
                <SliderPrimitive.Track className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-[var(--ui-color-neutral-200)] dark:bg-[var(--ui-color-neutral-700)]">
                    <SliderPrimitive.Range className="absolute h-full bg-primary-600" />
                </SliderPrimitive.Track>
                {values.map((_, index) => (
                    <SliderPrimitive.Thumb
                        key={index}
                        aria-label={ariaLabel}
                        aria-labelledby={ariaLabelledBy}
                        className="block h-4 w-4 rounded-full border-2 border-primary-600 bg-surface shadow-soft transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
                    />
                ))}
            </SliderPrimitive.Root>
        );

        if (!showValue) {
            return root;
        }

        return (
            <div className={cn("flex items-center gap-3", className)}>
                <div className="flex-1" data-testid="slider-root">
                    {root}
                </div>
                <span className="min-w-10 text-end text-sm tabular-nums text-muted-foreground">
                    {values.map((current) => formatValue(current)).join(" – ")}
                </span>
            </div>
        );
    },
);
Slider.displayName = "Slider";

export { Slider };
