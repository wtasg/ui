"use client";

import * as React from "react";
import { cn } from "../utils/cn";
import { baseInputClasses } from "./FormInput";

export interface FormTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    hasError?: boolean;
}

const FormTextarea = React.forwardRef<HTMLTextAreaElement, FormTextareaProps>(
    ({ className, hasError = false, ...props }, ref) => {
        return (
            <textarea
                ref={ref}
                className={cn(
                    baseInputClasses,
                    "min-h-30 resize-y py-3",
                    hasError
                        ? "border-ui-danger focus:ring-ui-danger"
                        : "border-ui-neutral-300 dark:border-ui-neutral-700",
                    className,
                )}
                {...props}
            />
        );
    },
);

FormTextarea.displayName = "FormTextarea";

export { FormTextarea };
