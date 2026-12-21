"use client";

import * as React from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "../utils/cn";

/** A single breadcrumb entry. */
export interface BreadcrumbItem {
    /** Optional stable key. Defaults to the item index. */
    id?: string;
    /** Visible label content. */
    label: React.ReactNode;
    /** Destination URL for navigable items. */
    href?: string;
    /** Click handler for button-style items without an `href`. */
    onClick?: React.MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
    /** Optional leading icon. */
    icon?: React.ReactNode;
    /** Marks the item as the current page. The last item is current by default. */
    current?: boolean;
}

export interface BreadcrumbsProps extends React.HTMLAttributes<HTMLElement> {
    /** Ordered breadcrumb items from root to current page. */
    items: BreadcrumbItem[];
    /** Separator rendered between items. Defaults to a chevron icon. */
    separator?: React.ReactNode;
    /** Collapses long trails while keeping the first and final items visible. */
    maxItems?: number;
    /** Accessible label for the navigation landmark. */
    ariaLabel?: string;
}

type BreadcrumbEntry =
    | { type: "item"; item: BreadcrumbItem; index: number; current: boolean }
    | { type: "ellipsis"; key: string };

/**
 * Accessible breadcrumb navigation with anchor, button, and current-page
 * semantics, plus optional collapsing for long trails.
 */
const Breadcrumbs = React.forwardRef<HTMLElement, BreadcrumbsProps>(
    ({ items, separator, maxItems, ariaLabel = "Breadcrumb", className, ...props }, ref) => {
        const entries: BreadcrumbEntry[] = [];
        const shouldCollapse =
            typeof maxItems === "number" && maxItems >= 2 && items.length > maxItems;

        if (shouldCollapse) {
            items.forEach((item, index) => {
                const isLast = index === items.length - 1;
                if (index === 0) {
                    entries.push({ type: "item", item, index, current: false });
                }
                if (index === 1) {
                    entries.push({ type: "ellipsis", key: "ellipsis" });
                }
                if (index >= items.length - (maxItems - 1)) {
                    entries.push({
                        type: "item",
                        item,
                        index,
                        current: item.current ?? isLast,
                    });
                }
            });
        } else {
            items.forEach((item, index) => {
                entries.push({
                    type: "item",
                    item,
                    index,
                    current: item.current ?? index === items.length - 1,
                });
            });
        }

        return (
            <nav
                ref={ref}
                aria-label={ariaLabel}
                className={cn("flex items-center text-sm text-muted-foreground", className)}
                {...props}
            >
                <ol className="flex flex-wrap items-center gap-1.5">
                    {entries.map((entry, entryIndex) => (
                        <li
                            key={entry.type === "item" ? (entry.item.id ?? entry.index) : entry.key}
                            className="flex items-center gap-1.5"
                        >
                            {entryIndex > 0 ? (
                                <span aria-hidden="true" className="text-muted-foreground/70">
                                    {separator ?? <ChevronRight className="h-4 w-4" />}
                                </span>
                            ) : null}
                            {entry.type === "ellipsis" ? (
                                <span
                                    role="img"
                                    aria-label="More breadcrumbs"
                                    className="inline-flex h-6 w-6 items-center justify-center rounded text-muted-foreground"
                                >
                                    &hellip;
                                </span>
                            ) : entry.current ? (
                                <span
                                    aria-current="page"
                                    className="inline-flex items-center gap-1.5 font-medium text-foreground"
                                >
                                    {entry.item.icon}
                                    {entry.item.label}
                                </span>
                            ) : entry.item.href ? (
                                <a
                                    href={entry.item.href}
                                    onClick={entry.item.onClick}
                                    className="inline-flex items-center gap-1.5 rounded-sm transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
                                >
                                    {entry.item.icon}
                                    {entry.item.label}
                                </a>
                            ) : entry.item.onClick ? (
                                <button
                                    type="button"
                                    onClick={entry.item.onClick}
                                    className="inline-flex items-center gap-1.5 rounded-sm transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
                                >
                                    {entry.item.icon}
                                    {entry.item.label}
                                </button>
                            ) : (
                                <span className="inline-flex items-center gap-1.5">
                                    {entry.item.icon}
                                    {entry.item.label}
                                </span>
                            )}
                        </li>
                    ))}
                </ol>
            </nav>
        );
    },
);
Breadcrumbs.displayName = "Breadcrumbs";

export { Breadcrumbs };
