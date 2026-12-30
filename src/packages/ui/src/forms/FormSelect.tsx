"use client";

import * as React from "react";
import { cn } from "../utils/cn";
import { baseInputClasses } from "./FormInput";

export interface FormSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    hasError?: boolean;
}

const FormSelect = React.forwardRef<HTMLSelectElement, FormSelectProps>(
    ({ className, label, id, hasError = false, ...props }, ref) => {
        const select = (
            <select
                ref={ref}
                id={id}
                className={cn(
                    baseInputClasses,
                    hasError
                        ? "border-[var(--ui-color-danger)] focus:ring-[var(--ui-color-danger)]"
                        : "border-[var(--ui-color-neutral-300)] dark:border-[var(--ui-color-neutral-700)]",
                    className,
                )}
                aria-label={!label ? props["aria-label"] || "Select option" : undefined}
                {...props}
            />
        );

        if (label) {
            return (
                <div className="space-y-1.5">
                    <label
                        htmlFor={id}
                        className="text-sm font-medium text-[var(--ui-color-neutral-700)] dark:text-[var(--ui-color-neutral-300)]"
                    >
                        {label}
                    </label>
                    {select}
                </div>
            );
        }

        return select;
    },
);

FormSelect.displayName = "FormSelect";

export { FormSelect };
