"use client";

import * as React from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { cn } from "../utils/cn";

export interface RadioGroupProps extends React.ComponentPropsWithoutRef<
    typeof RadioGroupPrimitive.Root
> {}

/**
 * Group for mutually exclusive radio options.
 */
const RadioGroup = React.forwardRef<
    React.ComponentRef<typeof RadioGroupPrimitive.Root>,
    RadioGroupProps
>(({ className, ...props }, ref) => (
    <RadioGroupPrimitive.Root ref={ref} className={cn("grid gap-2", className)} {...props} />
));
RadioGroup.displayName = "RadioGroup";

export interface RadioGroupItemProps extends Omit<
    React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item>,
    "className"
> {
    className?: string;
    label?: React.ReactNode;
    description?: React.ReactNode;
}

/**
 * Individual radio option with optional label and description.
 */
const RadioGroupItem = React.forwardRef<
    React.ComponentRef<typeof RadioGroupPrimitive.Item>,
    RadioGroupItemProps
>(({ className, label, description, id, "aria-describedby": ariaDescribedBy, ...props }, ref) => {
    const generatedId = React.useId();
    const itemId = id ?? generatedId;
    const descriptionId = description ? `${itemId}-description` : undefined;
    const describedBy = [ariaDescribedBy, descriptionId].filter(Boolean).join(" ") || undefined;
    const item = (
        <RadioGroupPrimitive.Item
            ref={ref}
            id={itemId}
            aria-describedby={describedBy}
            className={cn(
                "aspect-square h-4 w-4 rounded-full border border-border text-primary-600 shadow-subtle transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:border-primary-600",
                className,
            )}
            {...props}
        >
            <RadioGroupPrimitive.Indicator className="flex items-center justify-center">
                <span className="h-2 w-2 rounded-full bg-primary-600" />
            </RadioGroupPrimitive.Indicator>
        </RadioGroupPrimitive.Item>
    );

    if (!label && !description) {
        return item;
    }

    return (
        <div className="flex items-start gap-2">
            {item}
            <div className="grid gap-0.5 leading-none">
                {label ? (
                    <label htmlFor={itemId} className="text-sm font-medium text-foreground">
                        {label}
                    </label>
                ) : null}
                {description ? (
                    <p id={descriptionId} className="text-xs text-muted-foreground">
                        {description}
                    </p>
                ) : null}
            </div>
        </div>
    );
});
RadioGroupItem.displayName = "RadioGroupItem";

export { RadioGroup, RadioGroupItem };
