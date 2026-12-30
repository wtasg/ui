"use client";

import * as React from "react";
import { cn } from "../utils/cn";

const baseInputClasses =
    "block w-full rounded-md border bg-white px-3 py-2 text-sm text-[var(--ui-color-neutral-900)] transition placeholder:text-[var(--ui-color-neutral-400)] focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:cursor-not-allowed disabled:bg-[var(--ui-color-neutral-100)] disabled:opacity-60 dark:bg-[var(--ui-color-neutral-900)] dark:text-[var(--ui-color-neutral-100)] dark:placeholder:text-[var(--ui-color-neutral-500)] dark:disabled:bg-[var(--ui-color-neutral-800)]";

export interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    hasError?: boolean;
}

const FormInput = React.forwardRef<HTMLInputElement, FormInputProps>(
    ({ className, hasError = false, ...props }, ref) => {
        return (
            <input
                ref={ref}
                className={cn(
                    baseInputClasses,
                    hasError
                        ? "border-[var(--ui-color-danger)] focus:ring-[var(--ui-color-danger)]"
                        : "border-[var(--ui-color-neutral-300)] dark:border-[var(--ui-color-neutral-700)]",
                    className,
                )}
                {...props}
            />
        );
    },
);

FormInput.displayName = "FormInput";

export { FormInput, baseInputClasses };
