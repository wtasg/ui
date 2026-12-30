"use client";

import * as React from "react";
import { cn } from "../utils/cn";

export interface FormCheckboxProps extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "type"
> {
    label?: React.ReactNode;
    hasError?: boolean;
}

const FormCheckbox = React.forwardRef<HTMLInputElement, FormCheckboxProps>(
    ({ className, label, id, children, hasError = false, ...props }, ref) => {
        return (
            <label
                htmlFor={id}
                className="flex items-start gap-3 text-sm text-ui-neutral-700 dark:text-ui-neutral-300"
            >
                <input
                    ref={ref}
                    id={id}
                    type="checkbox"
                    className={cn(
                        "mt-0.5 h-4 w-4 rounded border text-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 disabled:cursor-not-allowed disabled:opacity-60",
                        hasError
                            ? "border-ui-danger ring-ui-danger"
                            : "border-ui-neutral-300 dark:border-ui-neutral-700",
                        className,
                    )}
                    aria-label={
                        !label && !children && typeof props["aria-label"] === "undefined"
                            ? "Checkbox"
                            : undefined
                    }
                    {...props}
                />
                {(label || children) && <span>{label ?? children}</span>}
            </label>
        );
    },
);

FormCheckbox.displayName = "FormCheckbox";

export { FormCheckbox };
