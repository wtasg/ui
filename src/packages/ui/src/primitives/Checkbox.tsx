"use client";

import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { Check } from "lucide-react";
import { cn } from "../utils/cn";

export interface CheckboxProps extends Omit<
    React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>,
    "className"
> {
    className?: string;
    /** Primary label rendered next to the checkbox. */
    label?: React.ReactNode;
    /** Supporting description rendered below the label. */
    description?: React.ReactNode;
}

/**
 * Accessible checkbox with optional label and description.
 */
const Checkbox = React.forwardRef<React.ComponentRef<typeof CheckboxPrimitive.Root>, CheckboxProps>(
    ({ className, label, description, id, "aria-describedby": ariaDescribedBy, ...props }, ref) => {
        const generatedId = React.useId();
        const checkboxId = id ?? generatedId;
        const descriptionId = description ? `${checkboxId}-description` : undefined;
        const describedBy = [ariaDescribedBy, descriptionId].filter(Boolean).join(" ") || undefined;
        const control = (
            <CheckboxPrimitive.Root
                ref={ref}
                id={checkboxId}
                aria-describedby={describedBy}
                className={cn(
                    "peer h-4 w-4 shrink-0 rounded border border-border bg-surface text-primary-600 shadow-subtle transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:border-primary-600 data-[state=checked]:bg-primary-600 data-[state=checked]:text-white",
                    className,
                )}
                {...props}
            >
                <CheckboxPrimitive.Indicator className="flex items-center justify-center text-current">
                    <Check aria-hidden="true" className="h-3 w-3" strokeWidth={3} />
                </CheckboxPrimitive.Indicator>
            </CheckboxPrimitive.Root>
        );

        if (!label && !description) {
            return control;
        }

        return (
            <div className="flex items-start gap-2">
                {control}
                <div className="grid gap-0.5 leading-none">
                    {label ? (
                        <label
                            htmlFor={checkboxId}
                            className="text-sm font-medium text-foreground peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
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
    },
);
Checkbox.displayName = "Checkbox";

export { Checkbox };
