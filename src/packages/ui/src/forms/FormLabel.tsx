"use client";

import * as React from "react";
import { cn } from "../utils/cn";

export interface FormLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {}

const FormLabel = React.forwardRef<HTMLLabelElement, FormLabelProps>(
    ({ className, ...props }, ref) => {
        return (
            <label
                ref={ref}
                className={cn(
                    "text-sm font-medium text-ui-neutral-900 dark:text-ui-neutral-100",
                    className,
                )}
                {...props}
            />
        );
    },
);

FormLabel.displayName = "FormLabel";

export { FormLabel };
