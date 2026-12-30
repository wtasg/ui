"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../utils/cn";

const textareaVariants = cva(
    "flex min-h-[80px] w-full rounded-md border bg-white px-3 py-2 text-sm text-[var(--ui-color-neutral-900)] transition-colors placeholder:text-[var(--ui-color-neutral-400)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[var(--ui-color-neutral-900)] dark:text-[var(--ui-color-neutral-100)] dark:placeholder:text-[var(--ui-color-neutral-500)]",
    {
        variants: {
            variant: {
                default:
                    "border-[var(--ui-color-neutral-300)] dark:border-[var(--ui-color-neutral-700)]",
                error: "border-[var(--ui-color-danger)] focus-visible:ring-[var(--ui-color-danger)]",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    },
);

export interface TextareaProps
    extends
        React.TextareaHTMLAttributes<HTMLTextAreaElement>,
        VariantProps<typeof textareaVariants> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ className, variant, ...props }, ref) => (
        <textarea className={cn(textareaVariants({ variant, className }))} ref={ref} {...props} />
    ),
);
Textarea.displayName = "Textarea";

export { Textarea, textareaVariants };
