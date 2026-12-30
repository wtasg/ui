"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../utils/cn";

const skeletonVariants = cva(
    "animate-pulse bg-[var(--ui-color-neutral-200)] dark:bg-[var(--ui-color-neutral-800)]",
    {
        variants: {
            shape: {
                rectangle: "rounded-md",
                circle: "rounded-full",
                text: "h-4 rounded",
            },
        },
        defaultVariants: {
            shape: "rectangle",
        },
    },
);

export interface SkeletonProps
    extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof skeletonVariants> {}

/**
 * Loading placeholder used while content is being fetched.
 */
const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
    ({ className, shape, ...props }, ref) => (
        <div
            ref={ref}
            aria-hidden="true"
            className={cn(skeletonVariants({ shape }), className)}
            {...props}
        />
    ),
);
Skeleton.displayName = "Skeleton";

export { Skeleton, skeletonVariants };
