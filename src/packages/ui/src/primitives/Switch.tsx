"use client";

import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import { cn } from "../utils/cn";

export interface SwitchProps extends Omit<
    React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root>,
    "className"
> {
    className?: string;
    label?: React.ReactNode;
    description?: React.ReactNode;
}

/**
 * Accessible on/off switch with optional label and description.
 */
const Switch = React.forwardRef<React.ComponentRef<typeof SwitchPrimitive.Root>, SwitchProps>(
    ({ className, label, description, id, "aria-describedby": ariaDescribedBy, ...props }, ref) => {
        const generatedId = React.useId();
        const switchId = id ?? generatedId;
        const descriptionId = description ? `${switchId}-description` : undefined;
        const describedBy = [ariaDescribedBy, descriptionId].filter(Boolean).join(" ") || undefined;
        const control = (
            <SwitchPrimitive.Root
                ref={ref}
                id={switchId}
                aria-describedby={describedBy}
                className={cn(
                    "peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent bg-[var(--ui-color-neutral-300)] transition-colors dark:bg-[var(--ui-color-neutral-700)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary-600",
                    className,
                )}
                {...props}
            >
                <SwitchPrimitive.Thumb className="pointer-events-none block h-4 w-4 rounded-full bg-white shadow-soft transition-transform data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0 rtl:data-[state=checked]:-translate-x-4" />
            </SwitchPrimitive.Root>
        );

        if (!label && !description) {
            return control;
        }

        return (
            <div className="flex items-start gap-2">
                {control}
                <div className="grid gap-0.5 leading-none">
                    {label ? (
                        <label htmlFor={switchId} className="text-sm font-medium text-foreground">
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
Switch.displayName = "Switch";

export { Switch };
