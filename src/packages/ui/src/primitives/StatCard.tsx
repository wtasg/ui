"use client";

import * as React from "react";
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { cn } from "../utils/cn";

/** Direction indicator for a stat card trend. */
export type StatCardTrendDirection = "up" | "down" | "flat";

/** Semantic sentiment used to color a stat card trend. */
export type StatCardTrendSentiment = "positive" | "negative" | "neutral";

/** Optional trend summary displayed in a {@link StatCard}. */
export interface StatCardTrend {
    /** Formatted trend value, such as `"+12.5%"`. */
    value: React.ReactNode;
    /** Arrow direction. Defaults to `"flat"`. */
    direction?: StatCardTrendDirection;
    /** Sentiment color. Defaults from the direction when omitted. */
    sentiment?: StatCardTrendSentiment;
    /** Supporting comparison label, such as `"vs last month"`. */
    label?: React.ReactNode;
}

export interface StatCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
    /** Short metric label. */
    label: React.ReactNode;
    /** Primary metric value. */
    value: React.ReactNode;
    /** Optional icon or visual accent. */
    icon?: React.ReactNode;
    /** Supporting metric description. */
    description?: React.ReactNode;
    /** Trend summary shown beside the value. */
    trend?: StatCardTrend;
    /** Shows loading skeleton placeholders. */
    loading?: boolean;
    /** Optional footer content. */
    footer?: React.ReactNode;
}

const sentimentClasses: Record<StatCardTrendSentiment, string> = {
    positive: "text-[var(--ui-color-success-text)]",
    negative: "text-[var(--ui-color-danger-text)]",
    neutral: "text-muted-foreground",
};

const directionIcons = {
    up: ArrowUpRight,
    down: ArrowDownRight,
    flat: Minus,
} as const;

function resolveSentiment(
    direction: StatCardTrendDirection,
    sentiment?: StatCardTrendSentiment,
): StatCardTrendSentiment {
    if (sentiment) {
        return sentiment;
    }
    if (direction === "up") {
        return "positive";
    }
    if (direction === "down") {
        return "negative";
    }
    return "neutral";
}

/**
 * Compact metric card for dashboards, billing summaries, and analytics.
 */
const StatCard = React.forwardRef<HTMLDivElement, StatCardProps>(
    (
        { label, value, icon, description, trend, loading = false, footer, className, ...props },
        ref,
    ) => {
        const direction = trend?.direction ?? "flat";
        const sentiment = resolveSentiment(direction, trend?.sentiment);
        const TrendIcon = directionIcons[direction];

        return (
            <div
                ref={ref}
                aria-busy={loading || undefined}
                className={cn(
                    "flex h-full flex-col gap-4 rounded-lg border border-border bg-surface p-5 text-foreground shadow-subtle",
                    className,
                )}
                {...props}
            >
                <div className="flex items-start justify-between gap-4">
                    <p className="text-sm font-medium text-muted-foreground">{label}</p>
                    {icon ? (
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-muted text-muted-foreground">
                            {icon}
                        </span>
                    ) : null}
                </div>

                {loading ? (
                    <div className="space-y-2" role="status">
                        <span className="sr-only">Loading metric</span>
                        <div className="h-8 w-28 animate-pulse rounded bg-surface-muted" />
                        <div className="h-4 w-20 animate-pulse rounded bg-surface-muted" />
                    </div>
                ) : (
                    <>
                        <div className="flex flex-wrap items-baseline gap-2">
                            <p className="text-3xl font-semibold tracking-tight">{value}</p>
                            {trend ? (
                                <span
                                    className={cn(
                                        "inline-flex items-center gap-1 text-xs font-medium",
                                        sentimentClasses[sentiment],
                                    )}
                                >
                                    <TrendIcon aria-hidden="true" className="h-3.5 w-3.5" />
                                    {trend.value}
                                    {trend.label ? (
                                        <span className="font-normal text-muted-foreground">
                                            {trend.label}
                                        </span>
                                    ) : null}
                                </span>
                            ) : null}
                        </div>
                        {description ? (
                            <p className="text-xs text-muted-foreground">{description}</p>
                        ) : null}
                    </>
                )}

                {footer ? (
                    <div className="mt-auto border-t border-border pt-4 text-xs text-muted-foreground">
                        {footer}
                    </div>
                ) : null}
            </div>
        );
    },
);
StatCard.displayName = "StatCard";

export { StatCard };
