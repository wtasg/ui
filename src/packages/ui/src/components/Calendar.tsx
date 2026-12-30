"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../utils/cn";
import { wrapWithPanelFrame } from "./panelFrame.wrap";
import type { PanelFrameConfig } from "./PanelFrame";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export function startOfMonth(date: Date): Date {
    return new Date(date.getFullYear(), date.getMonth(), 1);
}

export function startOfDay(date: Date): Date {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function addMonths(date: Date, amount: number): Date {
    return new Date(date.getFullYear(), date.getMonth() + amount, 1);
}

export function isSameDay(first: Date, second: Date): boolean {
    return (
        first.getFullYear() === second.getFullYear() &&
        first.getMonth() === second.getMonth() &&
        first.getDate() === second.getDate()
    );
}

export function isDateOutOfRange(date: Date, minDate?: Date, maxDate?: Date): boolean {
    const normalized = startOfDay(date);
    if (minDate && normalized < startOfDay(minDate)) {
        return true;
    }
    if (maxDate && normalized > startOfDay(maxDate)) {
        return true;
    }
    return false;
}

export function formatDateLabel(date: Date): string {
    return date.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
    });
}

function getCalendarDays(month: Date): Array<Date | null> {
    const year = month.getFullYear();
    const monthIndex = month.getMonth();
    const firstWeekday = new Date(year, monthIndex, 1).getDay();
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

    return Array.from({ length: 42 }, (_, index) => {
        const day = index - firstWeekday + 1;
        if (day < 1 || day > daysInMonth) {
            return null;
        }
        return new Date(year, monthIndex, day);
    });
}

export interface CalendarProps extends Omit<
    React.HTMLAttributes<HTMLDivElement>,
    "onChange" | "defaultValue"
> {
    value?: Date | null;
    defaultValue?: Date | null;
    onChange?: (date: Date) => void;
    month?: Date;
    defaultMonth?: Date;
    onMonthChange?: (month: Date) => void;
    minDate?: Date;
    maxDate?: Date;
    disabled?: boolean;
    disableWeekends?: boolean;
    /** Opt-in panel chrome flags (floatable, left/right fixed, maximizable, minimizable, closeable). */
    panel?: PanelFrameConfig | boolean;
}

/**
 * Accessible month calendar for picking a single date.
 */
const Calendar = React.forwardRef<HTMLDivElement, CalendarProps>(
    (
        {
            value,
            defaultValue,
            onChange,
            month,
            defaultMonth,
            onMonthChange,
            minDate,
            maxDate,
            disabled = false,
            disableWeekends = false,
            panel,
            className,
            ...props
        },
        ref,
    ) => {
        const [internalValue, setInternalValue] = React.useState<Date | null>(defaultValue ?? null);
        const selectedValue = value !== undefined ? value : internalValue;
        const [internalMonth, setInternalMonth] = React.useState(() =>
            startOfMonth(defaultMonth ?? defaultValue ?? value ?? new Date()),
        );
        const activeMonth = startOfMonth(month ?? internalMonth);
        const days = React.useMemo(() => getCalendarDays(activeMonth), [activeMonth]);
        const monthLabel = activeMonth.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
        });

        const changeMonth = (offset: number) => {
            if (disabled) {
                return;
            }
            const nextMonth = addMonths(activeMonth, offset);
            if (month === undefined) {
                setInternalMonth(nextMonth);
            }
            onMonthChange?.(nextMonth);
        };

        const handleSelect = (date: Date) => {
            if (value === undefined) {
                setInternalValue(date);
            }
            onChange?.(date);
        };

        return wrapWithPanelFrame(
            panel,
            <div
                ref={ref}
                className={cn(
                    "w-fit rounded-lg border border-border bg-surface p-3 text-foreground",
                    className,
                )}
                {...props}
            >
                <div className="mb-2 flex items-center justify-between gap-2">
                    <button
                        type="button"
                        aria-label="Previous month"
                        disabled={disabled}
                        onClick={() => changeMonth(-1)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-[var(--ui-color-neutral-100)] hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40 dark:hover:bg-[var(--ui-color-neutral-800)]"
                    >
                        <ChevronLeft aria-hidden="true" className="h-4 w-4 rtl:rotate-180" />
                    </button>
                    <h2 className="text-sm font-semibold" aria-live="polite">
                        {monthLabel}
                    </h2>
                    <button
                        type="button"
                        aria-label="Next month"
                        disabled={disabled}
                        onClick={() => changeMonth(1)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-[var(--ui-color-neutral-100)] hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40 dark:hover:bg-[var(--ui-color-neutral-800)]"
                    >
                        <ChevronRight aria-hidden="true" className="h-4 w-4 rtl:rotate-180" />
                    </button>
                </div>
                <div
                    className="grid grid-cols-7 gap-1 text-center text-xs text-muted-foreground"
                    aria-hidden="true"
                >
                    {WEEKDAYS.map((weekday) => (
                        <span key={weekday} className="py-1">
                            {weekday}
                        </span>
                    ))}
                </div>
                <div role="grid" className="mt-1 grid grid-cols-7 gap-1">
                    {days.map((date, index) => {
                        if (!date) {
                            return <span key={`empty-${index}`} aria-hidden="true" />;
                        }
                        const selected = selectedValue !== null && isSameDay(date, selectedValue);
                        const dateDisabled =
                            disabled ||
                            isDateOutOfRange(date, minDate, maxDate) ||
                            (disableWeekends && (date.getDay() === 0 || date.getDay() === 6));

                        return (
                            <button
                                key={date.toISOString()}
                                type="button"
                                disabled={dateDisabled}
                                aria-label={formatDateLabel(date)}
                                aria-pressed={selected}
                                onClick={() => handleSelect(date)}
                                className={cn(
                                    "inline-flex h-8 w-8 items-center justify-center rounded-md text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 disabled:cursor-not-allowed disabled:opacity-40",
                                    selected
                                        ? "bg-primary-600 font-medium text-white"
                                        : "hover:bg-[var(--ui-color-neutral-100)] dark:hover:bg-[var(--ui-color-neutral-800)]",
                                )}
                            >
                                {date.getDate()}
                            </button>
                        );
                    })}
                </div>
            </div>,
        );
    },
);
Calendar.displayName = "Calendar";

export { Calendar };
