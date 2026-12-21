"use client";

import * as React from "react";
import { cn } from "../utils/cn";

export interface EmptyStateProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
    /** Optional decorative icon or illustration. */
    icon?: React.ReactNode;
    /** Primary empty-state heading. */
    title: React.ReactNode;
    /** Supporting explanation. */
    description?: React.ReactNode;
    /** Primary action rendered below the message. */
    action?: React.ReactNode;
    /** Secondary action rendered beside the primary action. */
    secondaryAction?: React.ReactNode;
    /** Vertical padding size. Defaults to `"default"`. */
    size?: "sm" | "default" | "lg";
}

const sizeClasses = {
    sm: "py-8",
    default: "py-12",
    lg: "py-16",
} as const;

/**
 * Composable empty-state panel with an optional icon, description, and actions.
 */
const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
    (
        {
            icon,
            title,
            description,
            action,
            secondaryAction,
            size = "default",
            className,
            children,
            ...props
        },
        ref,
    ) => (
        <div
            ref={ref}
            className={cn(
                "flex flex-col items-center justify-center gap-3 px-6 text-center",
                sizeClasses[size],
                className,
            )}
            {...props}
        >
            {icon ? (
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-muted text-muted-foreground">
                    {icon}
                </div>
            ) : null}
            <div className="space-y-1">
                <h3 className="text-base font-semibold text-foreground">{title}</h3>
                {description ? (
                    <p className="mx-auto max-w-sm text-sm text-muted-foreground">{description}</p>
                ) : null}
            </div>
            {children}
            {action || secondaryAction ? (
                <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
                    {action}
                    {secondaryAction}
                </div>
            ) : null}
        </div>
    ),
);
EmptyState.displayName = "EmptyState";

export { EmptyState };
