"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../utils/cn";

const inputVariants = cva(
    "flex w-full rounded-md border bg-white text-sm text-[var(--ui-color-neutral-900)] transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-[var(--ui-color-neutral-400)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[var(--ui-color-neutral-900)] dark:text-[var(--ui-color-neutral-100)] dark:placeholder:text-[var(--ui-color-neutral-500)]",
    {
        variants: {
            variant: {
                default:
                    "border-[var(--ui-color-neutral-300)] dark:border-[var(--ui-color-neutral-700)]",
                error: "border-[var(--ui-color-danger)] focus-visible:ring-[var(--ui-color-danger)]",
            },
            inputSize: {
                sm: "h-9 px-3 text-xs",
                default: "h-10 px-3 py-2",
                lg: "h-11 px-4 text-base",
            },
        },
        defaultVariants: {
            variant: "default",
            inputSize: "default",
        },
    },
);

/**
 * Props for the Input component.
 */
export interface InputProps
    extends
        Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
        VariantProps<typeof inputVariants> {}

/**
 * Input component for text field inputs.
 * Supports sizes (`sm`, `default`, `lg`) and variants (`default`, `error`).
 */
const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, variant, inputSize, type, ...props }, ref) => (
        <input
            type={type}
            className={cn(inputVariants({ variant, inputSize, className }))}
            ref={ref}
            {...props}
        />
    ),
);
Input.displayName = "Input";

export { Input, inputVariants };
