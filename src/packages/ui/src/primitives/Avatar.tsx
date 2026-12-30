"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../utils/cn";
import { sanitizeImageSrc } from "../utils/url";

const avatarVariants = cva(
    "relative inline-flex shrink-0 overflow-hidden rounded-full bg-[var(--ui-color-neutral-200)] dark:bg-[var(--ui-color-neutral-800)]",
    {
        variants: {
            size: {
                xs: "h-6 w-6",
                sm: "h-8 w-8",
                default: "h-10 w-10",
                lg: "h-12 w-12",
                xl: "h-16 w-16",
                "2xl": "h-20 w-20",
            },
        },
        defaultVariants: {
            size: "default",
        },
    },
);

export interface AvatarProps
    extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof avatarVariants> {
    src?: string;
    alt?: string;
    fallback?: string;
}

const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
    ({ className, size, src, alt, fallback, ...props }, ref) => {
        const safeSrc = sanitizeImageSrc(src);
        return (
            <div ref={ref} className={cn(avatarVariants({ size, className }))} {...props}>
                {safeSrc ? (
                    <img
                        src={safeSrc}
                        alt={alt || ""}
                        className="aspect-square h-full w-full object-cover"
                    />
                ) : (
                    <span className="flex h-full w-full items-center justify-center bg-[var(--ui-color-neutral-300)] text-sm font-medium text-[var(--ui-color-neutral-700)] dark:bg-[var(--ui-color-neutral-700)] dark:text-[var(--ui-color-neutral-200)]">
                        {fallback || alt?.charAt(0)?.toUpperCase() || "?"}
                    </span>
                )}
            </div>
        );
    },
);
Avatar.displayName = "Avatar";

export { Avatar, avatarVariants };
