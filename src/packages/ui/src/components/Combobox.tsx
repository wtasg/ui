"use client";

import * as React from "react";
import { ChevronDown, X } from "lucide-react";
import { cn } from "../utils/cn";

export interface ComboboxOption {
    value: string;
    label: string;
    description?: string;
    disabled?: boolean;
}

export interface ComboboxProps extends Omit<
    React.HTMLAttributes<HTMLDivElement>,
    "onChange" | "defaultValue"
> {
    options: ComboboxOption[];
    value?: string | null;
    defaultValue?: string | null;
    onChange?: (value: string | null) => void;
    inputValue?: string;
    defaultInputValue?: string;
    onInputChange?: (value: string) => void;
    placeholder?: string;
    /** Accessible name for the search input. Defaults to `placeholder`. */
    inputLabel?: string;
    emptyMessage?: string;
    disabled?: boolean;
    allowClear?: boolean;
    name?: string;
    id?: string;
}

/**
 * Searchable combobox with keyboard navigation, filtering, and optional clear action.
 */
const Combobox = React.forwardRef<HTMLDivElement, ComboboxProps>(
    (
        {
            options,
            value,
            defaultValue,
            onChange,
            inputValue,
            defaultInputValue,
            onInputChange,
            placeholder = "Select an option",
            inputLabel,
            emptyMessage = "No options found.",
            disabled = false,
            allowClear = false,
            name,
            id,
            className,
            ...props
        },
        ref,
    ) => {
        const baseId = React.useId();
        const inputId = id ?? baseId;
        const listId = `${inputId}-listbox`;
        const [internalValue, setInternalValue] = React.useState<string | null>(
            defaultValue ?? null,
        );
        const selectedValue = value !== undefined ? value : internalValue;
        const selectedOption = options.find((option) => option.value === selectedValue);
        const [internalInput, setInternalInput] = React.useState(
            defaultInputValue ?? selectedOption?.label ?? "",
        );
        const currentInput = inputValue ?? internalInput;
        const [open, setOpen] = React.useState(false);
        const [activeIndex, setActiveIndex] = React.useState(0);

        const filteredOptions = React.useMemo(() => {
            const normalized = currentInput.trim().toLowerCase();
            if (!normalized) {
                return options;
            }
            return options.filter((option) => {
                const haystack = [option.label, option.description, option.value]
                    .filter(Boolean)
                    .join(" ")
                    .toLowerCase();
                return haystack.includes(normalized);
            });
        }, [currentInput, options]);

        const safeIndex = Math.min(activeIndex, Math.max(filteredOptions.length - 1, 0));
        const activeOption = filteredOptions[safeIndex];

        const setInput = (next: string) => {
            if (inputValue === undefined) {
                setInternalInput(next);
            }
            onInputChange?.(next);
            setOpen(true);
            setActiveIndex(0);
        };

        const selectOption = (option: ComboboxOption) => {
            if (option.disabled) {
                return;
            }
            if (value === undefined) {
                setInternalValue(option.value);
            }
            if (inputValue === undefined) {
                setInternalInput(option.label);
            }
            onChange?.(option.value);
            onInputChange?.(option.label);
            setOpen(false);
            setActiveIndex(0);
        };

        const clearSelection = () => {
            if (value === undefined) {
                setInternalValue(null);
            }
            if (inputValue === undefined) {
                setInternalInput("");
            }
            onChange?.(null);
            onInputChange?.("");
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
                    selectOption(activeOption);
                }
            } else if (event.key === "Escape") {
                event.preventDefault();
                setOpen(false);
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
                <div className="relative flex items-center">
                    <input
                        id={inputId}
                        name={name}
                        role="combobox"
                        aria-label={inputLabel ?? placeholder}
                        autoComplete="off"
                        aria-expanded={open}
                        aria-controls={listId}
                        aria-autocomplete="list"
                        aria-activedescendant={
                            open && activeOption ? `${listId}-option-${safeIndex}` : undefined
                        }
                        disabled={disabled}
                        value={currentInput}
                        onChange={(event) => setInput(event.target.value)}
                        onFocus={() => !disabled && setOpen(true)}
                        onKeyDown={handleKeyDown}
                        placeholder={placeholder}
                        className={cn(
                            "flex h-10 w-full rounded-md border border-border bg-surface px-3 py-2 pe-16 text-sm text-foreground ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
                        )}
                    />
                    {allowClear && selectedValue ? (
                        <button
                            type="button"
                            aria-label="Clear selection"
                            disabled={disabled}
                            onClick={clearSelection}
                            className="absolute end-8 inline-flex h-6 w-6 items-center justify-center rounded text-muted-foreground hover:text-foreground disabled:pointer-events-none"
                        >
                            <X aria-hidden="true" className="h-4 w-4" />
                        </button>
                    ) : null}
                    <ChevronDown
                        aria-hidden="true"
                        className="pointer-events-none absolute end-3 h-4 w-4 text-muted-foreground"
                    />
                </div>
                {open && !disabled ? (
                    <ul
                        id={listId}
                        role="listbox"
                        className="absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-md border border-border bg-surface p-1 text-foreground shadow-medium"
                    >
                        {filteredOptions.length === 0 ? (
                            <li className="px-2 py-3 text-center text-sm text-muted-foreground">
                                {emptyMessage}
                            </li>
                        ) : (
                            filteredOptions.map((option, index) => {
                                const isActive = index === safeIndex;
                                const isSelected = option.value === selectedValue;
                                return (
                                    <li
                                        key={option.value}
                                        id={`${listId}-option-${index}`}
                                        role="option"
                                        aria-selected={isSelected}
                                        aria-disabled={option.disabled || undefined}
                                        onMouseDown={(event) => event.preventDefault()}
                                        onMouseEnter={() => setActiveIndex(index)}
                                        onClick={() => selectOption(option)}
                                        className={cn(
                                            "cursor-pointer rounded-sm px-2 py-1.5 text-sm",
                                            isActive &&
                                                "bg-[var(--ui-color-neutral-100)] dark:bg-[var(--ui-color-neutral-800)]",
                                            option.disabled && "cursor-not-allowed opacity-50",
                                        )}
                                    >
                                        <span className="block">{option.label}</span>
                                        {option.description ? (
                                            <span className="block text-xs text-muted-foreground">
                                                {option.description}
                                            </span>
                                        ) : null}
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
Combobox.displayName = "Combobox";

export { Combobox };
