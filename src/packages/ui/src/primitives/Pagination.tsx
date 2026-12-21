"use client";

import * as React from "react";
import { ChevronFirst, ChevronLast, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../utils/cn";

export interface PaginationProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
    /** Current page number, starting at 1. */
    page: number;
    /** Total number of pages. */
    pageCount: number;
    /** Called with the next page number when navigation is requested. */
    onPageChange: (page: number) => void;
    /** Number of sibling pages shown around the current page. Defaults to 1. */
    siblingCount?: number;
    /** Shows first/last page buttons when true. Defaults to true. */
    showEdges?: boolean;
    /** Disables all pagination buttons. */
    disabled?: boolean;
    /** Accessible label for the navigation landmark. */
    ariaLabel?: string;
}

type PaginationItem = number | "ellipsis-start" | "ellipsis-end";

function range(start: number, end: number): number[] {
    return Array.from({ length: end - start + 1 }, (_, index) => start + index);
}

function getPaginationItems(
    page: number,
    pageCount: number,
    siblingCount: number,
): PaginationItem[] {
    const totalPageNumbers = siblingCount * 2 + 5;

    if (pageCount <= totalPageNumbers) {
        return range(1, pageCount);
    }

    const leftSiblingIndex = Math.max(page - siblingCount, 1);
    const rightSiblingIndex = Math.min(page + siblingCount, pageCount);
    const showLeftEllipsis = leftSiblingIndex > 2;
    const showRightEllipsis = rightSiblingIndex < pageCount - 1;

    if (!showLeftEllipsis && showRightEllipsis) {
        return [...range(1, 3 + siblingCount * 2), "ellipsis-end", pageCount];
    }

    if (showLeftEllipsis && !showRightEllipsis) {
        return [1, "ellipsis-start", ...range(pageCount - (3 + siblingCount * 2) + 1, pageCount)];
    }

    return [
        1,
        "ellipsis-start",
        ...range(leftSiblingIndex, rightSiblingIndex),
        "ellipsis-end",
        pageCount,
    ];
}

/**
 * Accessible pagination navigation with first/previous/next/last controls,
 * compact page ranges, and current-page announcements.
 */
const Pagination = React.forwardRef<HTMLElement, PaginationProps>(
    (
        {
            page,
            pageCount,
            onPageChange,
            siblingCount = 1,
            showEdges = true,
            disabled = false,
            ariaLabel = "Pagination",
            className,
            ...props
        },
        ref,
    ) => {
        if (!Number.isFinite(pageCount)) {
            return null;
        }
        const safePageCount = Math.max(1, Math.floor(pageCount));
        if (safePageCount <= 1) {
            return null;
        }

        const normalizedPage = Number.isFinite(page) ? Math.floor(page) : 1;
        const currentPage = Math.min(Math.max(normalizedPage, 1), safePageCount);
        const safeSiblings = Number.isFinite(siblingCount)
            ? Math.max(0, Math.floor(siblingCount))
            : 1;
        const items = getPaginationItems(currentPage, safePageCount, safeSiblings);

        const goTo = (nextPage: number) => {
            if (disabled || nextPage < 1 || nextPage > safePageCount || nextPage === currentPage) {
                return;
            }
            onPageChange(nextPage);
        };

        const buttonClasses =
            "inline-flex h-9 min-w-9 items-center justify-center rounded-md border border-border bg-surface px-2 text-sm font-medium text-foreground transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

        return (
            <nav
                ref={ref}
                aria-label={ariaLabel}
                className={cn("flex items-center justify-center gap-1", className)}
                {...props}
            >
                {showEdges ? (
                    <button
                        type="button"
                        aria-label="Go to first page"
                        disabled={disabled || currentPage === 1}
                        onClick={() => goTo(1)}
                        className={buttonClasses}
                    >
                        <ChevronFirst aria-hidden="true" className="h-4 w-4" />
                    </button>
                ) : null}
                <button
                    type="button"
                    aria-label="Go to previous page"
                    disabled={disabled || currentPage === 1}
                    onClick={() => goTo(currentPage - 1)}
                    className={buttonClasses}
                >
                    <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                </button>

                {items.map((item) =>
                    typeof item === "number" ? (
                        <button
                            key={item}
                            type="button"
                            aria-label={`Go to page ${item}`}
                            aria-current={item === currentPage ? "page" : undefined}
                            disabled={disabled}
                            onClick={() => goTo(item)}
                            className={cn(
                                buttonClasses,
                                item === currentPage &&
                                    "border-primary-600 bg-primary-600 text-white hover:bg-primary-600",
                            )}
                        >
                            {item}
                        </button>
                    ) : (
                        <span
                            key={item}
                            aria-hidden="true"
                            className="inline-flex h-9 w-6 items-center justify-center text-sm text-muted-foreground"
                        >
                            &hellip;
                        </span>
                    ),
                )}

                <button
                    type="button"
                    aria-label="Go to next page"
                    disabled={disabled || currentPage === safePageCount}
                    onClick={() => goTo(currentPage + 1)}
                    className={buttonClasses}
                >
                    <ChevronRight aria-hidden="true" className="h-4 w-4" />
                </button>
                {showEdges ? (
                    <button
                        type="button"
                        aria-label="Go to last page"
                        disabled={disabled || currentPage === safePageCount}
                        onClick={() => goTo(safePageCount)}
                        className={buttonClasses}
                    >
                        <ChevronLast aria-hidden="true" className="h-4 w-4" />
                    </button>
                ) : null}
            </nav>
        );
    },
);
Pagination.displayName = "Pagination";

export { Pagination };
