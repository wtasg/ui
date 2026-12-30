"use client";

import * as React from "react";
import { Calendar as CalendarIcon, X } from "lucide-react";
import { cn } from "../utils/cn";
import { Calendar } from "./Calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./Popover";

function defaultFormatDate(date: Date): string {
    return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
}

export interface DatePickerProps {
    value?: Date | null;
    defaultValue?: Date | null;
    onChange?: (date: Date | null) => void;
    placeholder?: string;
    disabled?: boolean;
    minDate?: Date;
    maxDate?: Date;
    formatDate?: (date: Date) => string;
    label?: React.ReactNode;
    id?: string;
    className?: string;
}

/**
 * Popover date picker built on Calendar with optional label and clear action.
 */
const DatePicker = React.forwardRef<HTMLButtonElement, DatePickerProps>(
    (
        {
            value,
            defaultValue,
            onChange,
            placeholder = "Pick a date",
            disabled = false,
            minDate,
            maxDate,
            formatDate = defaultFormatDate,
            label,
            id,
            className,
        },
        ref,
    ) => {
        const generatedId = React.useId();
        const inputId = id ?? generatedId;
        const [internalValue, setInternalValue] = React.useState<Date | null>(defaultValue ?? null);
        const [open, setOpen] = React.useState(false);
        const selectedValue = value !== undefined ? value : internalValue;

        const handleSelect = (date: Date) => {
            if (value === undefined) {
                setInternalValue(date);
            }
            onChange?.(date);
            setOpen(false);
        };

        const handleClear = () => {
            if (value === undefined) {
                setInternalValue(null);
            }
            onChange?.(null);
            setOpen(false);
        };

        return (
            <div className={cn("grid gap-1.5", className)}>
                {label ? (
                    <label htmlFor={inputId} className="text-sm font-medium text-foreground">
                        {label}
                    </label>
                ) : null}
                <div className="flex items-center gap-2">
                    <Popover open={open} onOpenChange={setOpen}>
                        <PopoverTrigger asChild>
                            <button
                                ref={ref}
                                id={inputId}
                                type="button"
                                disabled={disabled}
                                className="inline-flex h-10 min-w-52 items-center gap-2 rounded-md border border-border bg-surface px-3 py-2 text-start text-sm text-foreground transition-colors hover:bg-[var(--ui-color-neutral-50)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:hover:bg-[var(--ui-color-neutral-800)]"
                            >
                                <CalendarIcon
                                    aria-hidden="true"
                                    className="h-4 w-4 text-muted-foreground"
                                />
                                <span className={cn(!selectedValue && "text-muted-foreground")}>
                                    {selectedValue ? formatDate(selectedValue) : placeholder}
                                </span>
                            </button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                                value={selectedValue}
                                defaultMonth={selectedValue ?? undefined}
                                onChange={handleSelect}
                                minDate={minDate}
                                maxDate={maxDate}
                            />
                        </PopoverContent>
                    </Popover>
                    {selectedValue && !disabled ? (
                        <button
                            type="button"
                            aria-label="Clear date"
                            onClick={handleClear}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                        >
                            <X aria-hidden="true" className="h-4 w-4" />
                        </button>
                    ) : null}
                </div>
            </div>
        );
    },
);
DatePicker.displayName = "DatePicker";

export { DatePicker };
