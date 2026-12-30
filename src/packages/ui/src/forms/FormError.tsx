"use client";

import * as React from "react";
import { cn } from "../utils/cn";

export interface FormErrorProps extends React.HTMLAttributes<HTMLParagraphElement> {}

const FormError = React.forwardRef<HTMLParagraphElement, FormErrorProps>(
    ({ className, ...props }, ref) => {
        return (
            <p
                ref={ref}
                role="alert"
                aria-live="polite"
                className={cn("mt-1 text-sm text-[var(--ui-color-danger-text)]", className)}
                {...props}
            />
        );
    },
);

FormError.displayName = "FormError";

export { FormError };
