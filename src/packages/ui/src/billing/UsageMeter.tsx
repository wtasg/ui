"use client";

import * as React from "react";
import { cn } from "../utils/cn";
import { Progress } from "../primitives/Progress";

export interface UsageMeterProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Usage category label, such as `"API requests"`. */
    label: React.ReactNode;
    /** Amount currently consumed. */
    used: number;
    /** Plan limit. Omit or pass `null` for unlimited usage. */
    limit?: number | null;
    /** Optional unit suffix, such as `"requests"` or `"GB"`. */
    unit?: string;
    /** Supporting description under the label. */
    description?: React.ReactNode;
    /** Percentage at which usage is flagged as approaching the limit. Defaults to `80`. */
    warningThreshold?: number;
    /** Custom value formatter. Defaults to localized numbers. */
    formatValue?: (value: number) => string;
    /** Shows the usage percentage beside the label. Defaults to `true`. */
    showPercentage?: boolean;
    /** Locale used by the default number formatter. Defaults to `"en-US"`. */
    locale?: string;
    /** Accessible label for the progress bar. Defaults to `"Usage"`. */
    ariaLabel?: string;
}

type UsageStatus = "normal" | "warning" | "exceeded" | "unlimited";

const statusLabels: Record<UsageStatus, string> = {
    normal: "Within limit",
    warning: "Approaching limit",
    exceeded: "Over limit",
    unlimited: "Unlimited",
};

const statusClasses: Record<UsageStatus, string> = {
    normal: "text-[var(--ui-color-success-text)]",
    warning: "text-[var(--ui-color-warning-text)]",
    exceeded: "text-[var(--ui-color-danger-text)]",
    unlimited: "text-muted-foreground",
};

function defaultFormatValue(locale: string) {
    const formatter = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
    return (value: number) => formatter.format(Number.isFinite(value) ? value : 0);
}

/**
 * Usage metering panel for subscription quotas, API limits, and storage
 * consumption with warning and overage states.
 */
const UsageMeter = React.forwardRef<HTMLDivElement, UsageMeterProps>(
    (
        {
            label,
            used,
            limit,
            unit,
            description,
            warningThreshold = 80,
            formatValue,
            showPercentage = true,
            locale = "en-US",
            ariaLabel = "Usage",
            className,
            ...props
        },
        ref,
    ) => {
        const format = React.useMemo(
            () => formatValue ?? defaultFormatValue(locale),
            [formatValue, locale],
        );
        const safeUsed = Number.isFinite(used) ? Math.max(0, used) : 0;
        const effectiveLimit =
            limit !== undefined && limit !== null && Number.isFinite(limit) && limit >= 0
                ? limit
                : null;
        const unitSuffix = unit ? ` ${unit}` : "";

        let status: UsageStatus;
        let percentage: number | null = null;
        if (effectiveLimit === null) {
            status = "unlimited";
        } else if (effectiveLimit === 0) {
            percentage = safeUsed > 0 ? 100 : 0;
            status = safeUsed > 0 ? "exceeded" : "normal";
        } else {
            percentage = (safeUsed / effectiveLimit) * 100;
            if (percentage > 100) {
                status = "exceeded";
            } else if (percentage >= warningThreshold) {
                status = "warning";
            } else {
                status = "normal";
            }
        }

        const displayPercentage = percentage === null ? null : Math.round(percentage);
        const progressValue = percentage === null ? 0 : Math.min(100, Math.max(0, percentage));

        return (
            <div
                ref={ref}
                className={cn(
                    "space-y-3 rounded-lg border border-border bg-surface p-4 text-foreground",
                    className,
                )}
                {...props}
            >
                <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-0.5">
                        <p className="text-sm font-medium">{label}</p>
                        {description ? (
                            <p className="text-xs text-muted-foreground">{description}</p>
                        ) : null}
                    </div>
                    <div className="flex items-center gap-2 text-xs font-medium">
                        {showPercentage && displayPercentage !== null ? (
                            <span className="text-foreground">{displayPercentage}%</span>
                        ) : null}
                        <span className={statusClasses[status]}>{statusLabels[status]}</span>
                    </div>
                </div>
                {effectiveLimit !== null ? (
                    <Progress
                        value={progressValue}
                        aria-label={ariaLabel}
                        indicatorClassName={cn(
                            status === "warning" && "bg-[var(--ui-color-warning)]",
                            status === "exceeded" && "bg-[var(--ui-color-danger)]",
                        )}
                    />
                ) : null}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                    <span>
                        {effectiveLimit !== null
                            ? `${format(safeUsed)} of ${format(effectiveLimit)}${unitSuffix}`
                            : `${format(safeUsed)}${unitSuffix} used`}
                    </span>
                    {status === "exceeded" && effectiveLimit !== null ? (
                        <span className="font-medium text-[var(--ui-color-danger-text)]">
                            {format(safeUsed - effectiveLimit)}
                            {unitSuffix} over limit
                        </span>
                    ) : null}
                </div>
            </div>
        );
    },
);
UsageMeter.displayName = "UsageMeter";

export { UsageMeter };
