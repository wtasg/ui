"use client";

import * as React from "react";
import { cn } from "../utils/cn";

export interface FormDividerProps extends React.HTMLAttributes<HTMLHRElement> {}

const FormDivider = React.forwardRef<HTMLHRElement, FormDividerProps>(
    ({ className, children, ...props }, ref) => {
        if (children) {
            return (
                <div className={cn("relative flex items-center py-4", className)}>
                    <div className="flex-grow border-t border-ui-neutral-200 dark:border-ui-neutral-800" />
                    <span className="mx-4 flex-shrink text-sm font-medium text-ui-neutral-500 dark:text-ui-neutral-400">
                        {children}
                    </span>
                    <div className="flex-grow border-t border-ui-neutral-200 dark:border-ui-neutral-800" />
                </div>
            );
        }
        return (
            <hr
                ref={ref}
                className={cn("border-ui-neutral-200 dark:border-ui-neutral-800", className)}
                {...props}
            />
        );
    },
);

FormDivider.displayName = "FormDivider";

export { FormDivider };
