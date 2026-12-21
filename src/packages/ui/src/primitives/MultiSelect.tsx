"use client";

import * as React from "react";
import { Check, ChevronDown, X } from "lucide-react";
import { cn } from "../utils/cn";

/** Option displayed in a {@link MultiSelect}. */
export interface MultiSelectOption {
    /** Stable option value submitted to the form or consumer state. */
    value: string;
    /** Visible option label. */
    label: string;
    /** Optional supporting description. */
    description?: string;
    /** Prevents selecting the option. */
    disabled?: boolean;
}

export interface MultiSelectProps extends Omit<
    React.HTMLAttributes<HTMLDivElement>,
    "onChange" | "defaultValue"
> {
    /** Available options. */
    options: MultiSelectOption[];
    /** Controlled selected values. */
    value?: string[];
    /** Initial selected values for uncontrolled usage. */
    defaultValue?: string[];
    /** Called with the next selected values. */
    onChange?: (value: string[]) => void;
    /** Placeholder shown when the search input is empty. */
    placeholder?: string;
    /** Accessible name for the search input. Defaults to `placeholder`. */
    inputLabel?: string;
    /** Message shown when filtering returns no options. */
    emptyMessage?: string;
    /** Disables selection, removal, and clearing. */
    disabled?: boolean;
    /** Maximum number of selected values. */
    maxSelected?: number;
    /** Shows a clear-all action when values are selected. */
    allowClear?: boolean;
    /** Form field name. Renders one hidden input per selected value. */
    name?: string;
    /** Input element id. */
    id?: string;
}

/**
 * Accessible multi-select combobox with removable tags, filtering, keyboard
 * navigation, controlled/uncontrolled state, and disabled options.
 */
const MultiSelect = React.forwardRef<HTMLDivElement, MultiSelectProps>(
    (
        {
            options,
            value,
            defaultValue,
            onChange,
            placeholder = "Select options",
            inputLabel,
            emptyMessage = "No options found.",
            disabled = false,
            maxSelected,
            allowClear = false,
            name,
            id,
            className,
            ...props
        },
        ref,
    ) => {
        const generatedId = React.useId();
        const inputId = id ?? generatedId;
        const listId = `${inputId}-listbox`;
        const inputRef = React.useRef<HTMLInputElement>(null);
        const [internalValue, setInternalValue] = React.useState<string[]>(defaultValue ?? []);
        const [query, setQuery] = React.useState("");
        const [open, setOpen] = React.useState(false);
        const [activeIndex, setActiveIndex] = React.useState(0);
        const selectedValues = value ?? internalValue;

        const selectedOptions = React.useMemo(
            () =>
                selectedValues
                    .map((selected) => options.find((option) => option.value === selected))
                    .filter((option): option is MultiSelectOption => Boolean(option)),
            [options, selectedValues],
        );

        const filteredOptions = React.useMemo(() => {
            const normalized = query.trim().toLowerCase();
            if (!normalized) {
                return options;
            }
            return options.filter((option) =>
                [option.label, option.description, option.value]
                    .filter(Boolean)
                    .join(" ")
                    .toLowerCase()
                    .includes(normalized),
            );
        }, [options, query]);

        const effectiveOpen = open && !disabled;
        const safeIndex = Math.min(activeIndex, Math.max(filteredOptions.length - 1, 0));
        const activeOption = filteredOptions[safeIndex];

        const commitValue = (nextValue: string[]) => {
            if (value === undefined) {
                setInternalValue(nextValue);
            }
            onChange?.(nextValue);
        };

        const toggleOption = (option: MultiSelectOption) => {
            if (option.disabled) {
                return;
            }
            const isSelected = selectedValues.includes(option.value);
            if (!isSelected && maxSelected !== undefined && selectedValues.length >= maxSelected) {
                return;
            }
            commitValue(
                isSelected
                    ? selectedValues.filter((selected) => selected !== option.value)
                    : [...selectedValues, option.value],
            );
            setQuery("");
            setActiveIndex(0);
        };

        const removeValue = (selectedValue: string) => {
            commitValue(selectedValues.filter((selected) => selected !== selectedValue));
        };

        const clearAll = () => {
            commitValue([]);
            setQuery("");
            setOpen(false);
        };

        const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
            if (event.key === "ArrowDown") {
                event.preventDefault();
                setOpen(true);
                if (filteredOptions.length > 0) {
                    setActiveIndex((safeIndex + 1) % filteredOptions.length);
                }
            } else if (event.key === "ArrowUp") {
                event.preventDefault();
                setOpen(true);
                if (filteredOptions.length > 0) {
                    setActiveIndex(
                        (safeIndex - 1 + filteredOptions.length) % filteredOptions.length,
                    );
                }
            } else if (event.key === "Enter") {
                event.preventDefault();
                if (open && activeOption) {
                    toggleOption(activeOption);
                }
            } else if (event.key === "Escape") {
                event.preventDefault();
                setOpen(false);
            } else if (
                event.key === "Backspace" &&
                query.length === 0 &&
                selectedValues.length > 0
            ) {
                const lastSelected = selectedValues[selectedValues.length - 1];
                if (lastSelected !== undefined) {
                    removeValue(lastSelected);
                }
            }
        };

        return (
            <div
                ref={ref}
                className={cn("relative", className)}
                onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                        setOpen(false);
                    }
                }}
                {...props}
            >
                <div
                    onClick={(event) => {
                        if (disabled) {
                            return;
                        }
                        if ((event.target as HTMLElement).closest("button")) {
                            return;
                        }
                        inputRef.current?.focus();
                        setOpen(true);
                    }}
                    className={cn(
                        "flex min-h-10 w-full flex-wrap items-center gap-1.5 rounded-md border border-border bg-surface px-2 py-1.5 text-sm text-foreground ring-offset-background focus-within:ring-2 focus-within:ring-primary-500 focus-within:ring-offset-2",
                        disabled && "cursor-not-allowed opacity-50",
                    )}
                >
                    {selectedOptions.map((option) => (
                        <span
                            key={option.value}
                            className="inline-flex items-center gap-1 rounded-full border border-border bg-surface-muted ps-2 pe-1 py-0.5 text-xs font-medium text-foreground"
                        >
                            {option.label}
                            <button
                                type="button"
                                aria-label={`Remove ${option.label}`}
                                disabled={disabled}
                                onClick={(event) => {
                                    event.stopPropagation();
                                    removeValue(option.value);
                                }}
                                className="inline-flex h-4 w-4 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-border hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 disabled:pointer-events-none"
                            >
                                <X aria-hidden="true" className="h-3 w-3" />
                            </button>
                        </span>
                    ))}
                    <input
                        ref={inputRef}
                        id={inputId}
                        role="combobox"
                        aria-label={inputLabel ?? placeholder}
                        aria-expanded={effectiveOpen}
                        aria-controls={listId}
                        aria-autocomplete="list"
                        aria-activedescendant={
                            effectiveOpen && activeOption
                                ? `${listId}-option-${safeIndex}`
                                : undefined
                        }
                        autoComplete="off"
                        disabled={disabled}
                        value={query}
                        onChange={(event) => {
                            setQuery(event.target.value);
                            setOpen(true);
                            setActiveIndex(0);
                        }}
                        onFocus={() => {
                            if (!disabled) {
                                setOpen(true);
                            }
                        }}
                        onKeyDown={handleKeyDown}
                        placeholder={selectedValues.length === 0 ? placeholder : undefined}
                        className="min-w-24 flex-1 border-0 bg-transparent py-1 text-sm text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed"
                    />
                    {allowClear && selectedValues.length > 0 ? (
                        <button
                            type="button"
                            aria-label="Clear all selections"
                            disabled={disabled}
                            onClick={(event) => {
                                event.stopPropagation();
                                clearAll();
                            }}
                            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 disabled:pointer-events-none"
                        >
                            <X aria-hidden="true" className="h-4 w-4" />
                        </button>
                    ) : null}
                    <ChevronDown
                        aria-hidden="true"
                        className="pointer-events-none h-4 w-4 shrink-0 text-muted-foreground"
                    />
                </div>

                {name
                    ? selectedValues.map((selected) => (
                          <input key={selected} type="hidden" name={name} value={selected} />
                      ))
                    : null}

                {effectiveOpen ? (
                    <ul
                        id={listId}
                        role="listbox"
                        aria-multiselectable="true"
                        className="absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-md border border-border bg-surface p-1 text-foreground shadow-medium"
                    >
                        {filteredOptions.length === 0 ? (
                            <li className="px-2 py-3 text-center text-sm text-muted-foreground">
                                {emptyMessage}
                            </li>
                        ) : (
                            filteredOptions.map((option, index) => {
                                const isActive = index === safeIndex;
                                const isSelected = selectedValues.includes(option.value);
                                const limitReached =
                                    maxSelected !== undefined &&
                                    !isSelected &&
                                    selectedValues.length >= maxSelected;
                                return (
                                    <li
                                        key={option.value}
                                        id={`${listId}-option-${index}`}
                                        role="option"
                                        aria-selected={isSelected}
                                        aria-disabled={option.disabled || undefined}
                                        onMouseDown={(event) => event.preventDefault()}
                                        onMouseEnter={() => setActiveIndex(index)}
                                        onClick={() => toggleOption(option)}
                                        className={cn(
                                            "flex cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5 text-sm",
                                            isActive && "bg-surface-muted",
                                            (option.disabled || limitReached) &&
                                                "cursor-not-allowed opacity-50",
                                        )}
                                    >
                                        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded border border-border">
                                            {isSelected ? (
                                                <Check
                                                    aria-hidden="true"
                                                    className="h-3 w-3 text-primary-600"
                                                />
                                            ) : null}
                                        </span>
                                        <span className="min-w-0 flex-1">
                                            <span className="block">{option.label}</span>
                                            {option.description ? (
                                                <span className="block text-xs text-muted-foreground">
                                                    {option.description}
                                                </span>
                                            ) : null}
                                        </span>
                                    </li>
                                );
                            })
                        )}
                    </ul>
                ) : null}
            </div>
        );
    },
);
MultiSelect.displayName = "MultiSelect";

export { MultiSelect };
