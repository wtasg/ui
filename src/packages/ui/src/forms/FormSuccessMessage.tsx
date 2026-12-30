"use client";

import * as React from "react";
import { cn } from "../utils/cn";

export interface FormSuccessMessageProps extends React.HTMLAttributes<HTMLDivElement> {}

const FormSuccessMessage = React.forwardRef<HTMLDivElement, FormSuccessMessageProps>(
    ({ className, ...props }, ref) => {
        return (
            <div
                ref={ref}
                className={cn(
                    "rounded-md border border-[var(--ui-color-success-border)] bg-[var(--ui-color-success-soft)] p-4 text-sm text-[var(--ui-color-success-text)]",
                    className,
                )}
                role="status"
                {...props}
            />
        );
    },
);

FormSuccessMessage.displayName = "FormSuccessMessage";

export { FormSuccessMessage };
