"use client";

import * as React from "react";
import { cn } from "../utils/cn";

export interface PageHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
    /** Page title content. */
    title: React.ReactNode;
    /** Supporting description shown below the title. */
    description?: React.ReactNode;
    /** Breadcrumbs or other navigation rendered above the title. */
    breadcrumbs?: React.ReactNode;
    /** Primary and secondary page actions. */
    actions?: React.ReactNode;
    /** Optional badge or status next to the title. */
    badge?: React.ReactNode;
    /** Optional metadata row below the description. */
    metadata?: React.ReactNode;
    /** Heading level for the title. Defaults to `"h1"`. */
    titleAs?: "h1" | "h2";
}

/**
 * Page-level header with optional breadcrumbs, badge, description, metadata,
 * and action slots.
 */
const PageHeader = React.forwardRef<HTMLElement, PageHeaderProps>(
    (
        {
            title,
            description,
            breadcrumbs,
            actions,
            badge,
            metadata,
            titleAs = "h1",
            className,
            ...props
        },
        ref,
    ) => {
        const HeadingTag = titleAs;

        return (
            <header
                ref={ref}
                className={cn(
                    "flex flex-col gap-4 border-b border-border pb-6 text-foreground",
                    className,
                )}
                {...props}
            >
                {breadcrumbs ? <div className="min-w-0">{breadcrumbs}</div> : null}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                            <HeadingTag className="text-2xl font-semibold tracking-tight sm:text-3xl">
                                {title}
                            </HeadingTag>
                            {badge}
                        </div>
                        {description ? (
                            <p className="max-w-2xl text-sm text-muted-foreground">{description}</p>
                        ) : null}
                        {metadata ? (
                            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-muted-foreground">
                                {metadata}
                            </div>
                        ) : null}
                    </div>
                    {actions ? (
                        <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>
                    ) : null}
                </div>
            </header>
        );
    },
);
PageHeader.displayName = "PageHeader";

export { PageHeader };
