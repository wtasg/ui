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
                    "rounded-md border border-ui-success-border bg-ui-success-soft p-4 text-sm text-ui-success-text",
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
