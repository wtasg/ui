"use client";

import * as React from "react";
import { AlertTriangle, Check, Info, X } from "lucide-react";
import { cn } from "../utils/cn";

/** Semantic tone of a timeline event marker. */
export type TimelineItemStatus = "default" | "info" | "success" | "warning" | "error";

/** A single event in a {@link Timeline}. */
export interface TimelineItemData {
    /** Optional stable key. Defaults to the item index. */
    id?: string;
    /** Event title. */
    title: React.ReactNode;
    /** Event details. */
    description?: React.ReactNode;
    /** Formatted date, time, or relative timestamp. */
    timestamp?: React.ReactNode;
    /** Custom marker icon. Overrides the default status icon. */
    icon?: React.ReactNode;
    /** Marker tone. Defaults to `"default"`. */
    status?: TimelineItemStatus;
    /** Optional trailing action rendered below the event content. */
    action?: React.ReactNode;
}

export interface TimelineProps extends Omit<React.HTMLAttributes<HTMLOListElement>, "children"> {
    /** Ordered timeline events. */
    items: TimelineItemData[];
    /** Accessible label for the timeline list. */
    ariaLabel?: string;
}

const markerClasses: Record<TimelineItemStatus, string> = {
    default: "border-border bg-surface text-muted-foreground",
    info: "border-[var(--ui-color-info-border)] bg-[var(--ui-color-info-soft)] text-[var(--ui-color-info-text)]",
    success:
        "border-[var(--ui-color-success-border)] bg-[var(--ui-color-success-soft)] text-[var(--ui-color-success-text)]",
    warning:
        "border-[var(--ui-color-warning-border)] bg-[var(--ui-color-warning-soft)] text-[var(--ui-color-warning-text)]",
    error: "border-[var(--ui-color-danger-border)] bg-[var(--ui-color-danger-soft)] text-[var(--ui-color-danger-text)]",
};

function DefaultMarkerIcon({ status }: { status: TimelineItemStatus }) {
    if (status === "success") {
        return <Check aria-hidden="true" className="h-4 w-4" />;
    }
    if (status === "warning") {
        return <AlertTriangle aria-hidden="true" className="h-4 w-4" />;
    }
    if (status === "error") {
        return <X aria-hidden="true" className="h-4 w-4" />;
    }
    if (status === "info") {
        return <Info aria-hidden="true" className="h-4 w-4" />;
    }
    return <span aria-hidden="true" className="h-2 w-2 rounded-full bg-current" />;
}

/**
 * Vertical activity timeline for audit logs, deployment history, and
 * notification feeds.
 */
const Timeline = React.forwardRef<HTMLOListElement, TimelineProps>(
    ({ items, ariaLabel = "Timeline", className, ...props }, ref) => (
        <ol ref={ref} aria-label={ariaLabel} className={cn("space-y-0", className)} {...props}>
            {items.map((item, index) => {
                const status = item.status ?? "default";
                const isLast = index === items.length - 1;

                return (
                    <li
                        key={item.id ?? index}
                        className={cn("relative flex gap-4", !isLast && "pb-6")}
                    >
                        {!isLast ? (
                            <span
                                aria-hidden="true"
                                className="absolute start-4 top-8 h-[calc(100%-2rem)] w-px bg-border"
                            />
                        ) : null}
                        <span
                            aria-hidden="true"
                            className={cn(
                                "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border",
                                markerClasses[status],
                            )}
                        >
                            {item.icon ?? <DefaultMarkerIcon status={status} />}
                        </span>
                        <div className="min-w-0 flex-1 pt-1">
                            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                                <p className="text-sm font-medium text-foreground">{item.title}</p>
                                {item.timestamp ? (
                                    <span className="text-xs text-muted-foreground">
                                        {item.timestamp}
                                    </span>
                                ) : null}
                            </div>
                            {item.description ? (
                                <div className="mt-1 text-sm text-muted-foreground">
                                    {item.description}
                                </div>
                            ) : null}
                            {item.action ? <div className="mt-2">{item.action}</div> : null}
                        </div>
                    </li>
                );
            })}
        </ol>
    ),
);
Timeline.displayName = "Timeline";

export { Timeline };
