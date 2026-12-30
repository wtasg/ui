"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../utils/cn";
import { wrapWithPanelFrame } from "../components/panelFrame.wrap";
import type { PanelFrameConfig } from "../components/PanelFrame";

const cardVariants = cva(
    "rounded-lg border bg-white text-[var(--ui-color-neutral-900)] dark:bg-[var(--ui-color-neutral-900)] dark:text-[var(--ui-color-neutral-100)]",
    {
        variants: {
            variant: {
                default:
                    "border-[var(--ui-color-neutral-200)] shadow-soft dark:border-[var(--ui-color-neutral-800)]",
                outlined:
                    "border-[var(--ui-color-neutral-300)] dark:border-[var(--ui-color-neutral-700)]",
                elevated: "border-transparent shadow-medium",
                ghost: "border-transparent shadow-none",
            },
            padding: {
                none: "",
                sm: "p-4",
                default: "p-6",
                lg: "p-8",
            },
        },
        defaultVariants: {
            variant: "default",
            padding: "default",
        },
    },
);

export interface CardProps
    extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof cardVariants> {
    /** Opt-in panel chrome flags (floatable, left/right fixed, maximizable, minimizable, closeable). */
    panel?: PanelFrameConfig | boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
    ({ className, variant, padding, panel, ...props }, ref) =>
        wrapWithPanelFrame(
            panel,
            <div
                ref={ref}
                className={cn(cardVariants({ variant, padding, className }))}
                {...props}
            />,
        ),
);
Card.displayName = "Card";

const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
    ({ className, ...props }, ref) => (
        <div ref={ref} className={cn("flex flex-col space-y-1.5", className)} {...props} />
    ),
);
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
    ({ className, ...props }, ref) => (
        <h3
            ref={ref}
            className={cn("text-xl font-semibold leading-none tracking-tight", className)}
            {...props}
        />
    ),
);
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<
    HTMLParagraphElement,
    React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
    <p
        ref={ref}
        className={cn(
            "text-sm text-[var(--ui-color-neutral-500)] dark:text-[var(--ui-color-neutral-400)]",
            className,
        )}
        {...props}
    />
));
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
    ({ className, ...props }, ref) => (
        <div ref={ref} className={cn("pt-0", className)} {...props} />
    ),
);
CardContent.displayName = "CardContent";

const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
    ({ className, ...props }, ref) => (
        <div ref={ref} className={cn("flex items-center pt-4", className)} {...props} />
    ),
);
CardFooter.displayName = "CardFooter";

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent, cardVariants };
