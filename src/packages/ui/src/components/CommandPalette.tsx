"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Search } from "lucide-react";
import { cn } from "../utils/cn";
import { ThemedPortal } from "../theming/PortalContainer";

export interface CommandPaletteItem {
    id: string;
    label: string;
    description?: string;
    group?: string;
    keywords?: string[];
    icon?: React.ReactNode;
    shortcut?: string;
    disabled?: boolean;
    onSelect?: () => void;
}

export interface CommandPaletteProps {
    items: CommandPaletteItem[];
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    query?: string;
    defaultQuery?: string;
    onQueryChange?: (query: string) => void;
    placeholder?: string;
    emptyMessage?: string;
    title?: string;
    description?: string;
    /** Accessible name for the search input. Defaults to `title`. */
    inputLabel?: string;
    className?: string;
}

/**
 * Accessible command palette with search, keyboard navigation, grouping, and
 * disabled item handling.
 */
const CommandPalette = React.forwardRef<HTMLDivElement, CommandPaletteProps>(
    (
        {
            items,
            open,
            defaultOpen = false,
            onOpenChange,
            query,
            defaultQuery = "",
            onQueryChange,
            placeholder = "Type a command or search...",
            emptyMessage = "No results found.",
            title = "Command palette",
            description = "Search for a command to run.",
            inputLabel,
            className,
        },
        ref,
    ) => {
        const baseId = React.useId();
        const listId = `${baseId}-listbox`;
        const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
        const [internalQuery, setInternalQuery] = React.useState(defaultQuery);
        const [activeIndex, setActiveIndex] = React.useState(0);
        const isOpen = open ?? internalOpen;
        const currentQuery = query ?? internalQuery;

        const filteredItems = React.useMemo(() => {
            const normalized = currentQuery.trim().toLowerCase();
            if (!normalized) {
                return items;
            }
            return items.filter((item) => {
                const haystack = [
                    item.label,
                    item.description,
                    item.group,
                    ...(item.keywords ?? []),
                ]
                    .filter(Boolean)
                    .join(" ")
                    .toLowerCase();
                return haystack.includes(normalized);
            });
        }, [currentQuery, items]);

        const safeIndex = Math.min(activeIndex, Math.max(filteredItems.length - 1, 0));
        const activeItem = filteredItems[safeIndex];

        const setOpenState = (nextOpen: boolean) => {
            if (open === undefined) {
                setInternalOpen(nextOpen);
            }
            if (!nextOpen) {
                if (query === undefined) {
                    setInternalQuery("");
                }
                setActiveIndex(0);
            }
            onOpenChange?.(nextOpen);
        };

        const setQueryState = (nextQuery: string) => {
            if (query === undefined) {
                setInternalQuery(nextQuery);
            }
            setActiveIndex(0);
            onQueryChange?.(nextQuery);
        };

        const selectItem = (item: CommandPaletteItem) => {
            item.onSelect?.();
            setOpenState(false);
        };

        const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
            if (event.key === "ArrowDown") {
                event.preventDefault();
                if (filteredItems.length > 0) {
                    setActiveIndex((safeIndex + 1) % filteredItems.length);
                }
            } else if (event.key === "ArrowUp") {
                event.preventDefault();
                if (filteredItems.length > 0) {
                    setActiveIndex((safeIndex - 1 + filteredItems.length) % filteredItems.length);
                }
            } else if (event.key === "Enter") {
                event.preventDefault();
                if (activeItem && !activeItem.disabled) {
                    selectItem(activeItem);
                }
            }
        };

        return (
            <DialogPrimitive.Root open={isOpen} onOpenChange={(nextOpen) => setOpenState(nextOpen)}>
                <ThemedPortal portal={DialogPrimitive.Portal}>
                    <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/50 data-[state=open]:animate-fade-in" />
                    <DialogPrimitive.Content
                        ref={ref}
                        className={cn(
                            "fixed start-1/2 top-[20%] z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 rtl:translate-x-1/2 overflow-hidden rounded-xl border border-border bg-surface text-foreground shadow-heavy focus:outline-none",
                            className,
                        )}
                        onEscapeKeyDown={(event) => {
                            event.preventDefault();
                            setOpenState(false);
                        }}
                    >
                        <DialogPrimitive.Title className="sr-only">{title}</DialogPrimitive.Title>
                        <DialogPrimitive.Description className="sr-only">
                            {description}
                        </DialogPrimitive.Description>
                        <div className="flex items-center gap-2 border-b border-border px-3">
                            <Search
                                aria-hidden="true"
                                className="h-4 w-4 shrink-0 text-muted-foreground"
                            />
                            <input
                                role="combobox"
                                aria-label={inputLabel ?? title}
                                aria-expanded={isOpen}
                                aria-controls={listId}
                                aria-autocomplete="list"
                                aria-activedescendant={
                                    activeItem ? `${listId}-option-${safeIndex}` : undefined
                                }
                                value={currentQuery}
                                onChange={(event) => setQueryState(event.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder={placeholder}
                                className="h-12 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
                            />
                        </div>
                        <div id={listId} role="listbox" className="max-h-80 overflow-y-auto p-2">
                            {filteredItems.length === 0 ? (
                                <p
                                    role="status"
                                    className="px-2 py-6 text-center text-sm text-muted-foreground"
                                >
                                    {emptyMessage}
                                </p>
                            ) : (
                                filteredItems.map((item, index) => {
                                    const showGroup =
                                        item.group &&
                                        (index === 0 ||
                                            filteredItems[index - 1]?.group !== item.group);
                                    const isActive = index === safeIndex;

                                    return (
                                        <React.Fragment key={item.id}>
                                            {showGroup ? (
                                                <div className="px-2 pb-1 pt-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                                                    {item.group}
                                                </div>
                                            ) : null}
                                            <div
                                                id={`${listId}-option-${index}`}
                                                role="option"
                                                aria-selected={isActive}
                                                aria-disabled={item.disabled || undefined}
                                                onMouseEnter={() => setActiveIndex(index)}
                                                onClick={() => {
                                                    if (!item.disabled) {
                                                        selectItem(item);
                                                    }
                                                }}
                                                className={cn(
                                                    "flex cursor-pointer items-center gap-3 rounded-md px-2 py-2 text-sm",
                                                    isActive &&
                                                        "bg-[var(--ui-color-neutral-100)] dark:bg-[var(--ui-color-neutral-800)]",
                                                    item.disabled &&
                                                        "cursor-not-allowed opacity-50",
                                                )}
                                            >
                                                {item.icon ? (
                                                    <span className="shrink-0">{item.icon}</span>
                                                ) : null}
                                                <span className="min-w-0 flex-1">
                                                    <span className="block truncate font-medium">
                                                        {item.label}
                                                    </span>
                                                    {item.description ? (
                                                        <span className="block truncate text-xs text-muted-foreground">
                                                            {item.description}
                                                        </span>
                                                    ) : null}
                                                </span>
                                                {item.shortcut ? (
                                                    <kbd className="rounded border border-border bg-[var(--ui-color-neutral-100)] px-1.5 py-0.5 text-xs text-muted-foreground dark:bg-[var(--ui-color-neutral-800)]">
                                                        {item.shortcut}
                                                    </kbd>
                                                ) : null}
                                            </div>
                                        </React.Fragment>
                                    );
                                })
                            )}
                        </div>
                    </DialogPrimitive.Content>
                </ThemedPortal>
            </DialogPrimitive.Root>
        );
    },
);
CommandPalette.displayName = "CommandPalette";

export { CommandPalette };
