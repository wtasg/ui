"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { ArchiveRestore, ChevronUp, Minus, RotateCcw } from "lucide-react";
import { cn } from "../utils/cn";
import { Button } from "../primitives/Button";
import { useThemePortalContainer } from "../theming/PortalContainer";
import { Popover, PopoverContent, PopoverTrigger } from "./Popover";

export interface DockedPanelEntry {
    id: string;
    title: React.ReactNode;
    status: "minimized" | "closed";
    restore: () => void;
}

export interface PanelDockContextValue {
    entries: DockedPanelEntry[];
    register: (entry: DockedPanelEntry) => void;
    unregister: (id: string) => void;
}

const PanelDockContext = React.createContext<PanelDockContextValue | null>(null);

/**
 * Returns the nearest PanelDock context, or null when used standalone.
 */
export function usePanelDock(): PanelDockContextValue | null {
    return React.useContext(PanelDockContext);
}

export interface PanelDockTrayProps extends React.HTMLAttributes<HTMLDivElement> {
    /** z-index layer for the floating footer dock (default: 60). */
    zIndex?: number;
    /** Minimum items per status group before collapsing into a drawer (default: 2). */
    groupThreshold?: number;
}

function getEntryLabel(title: React.ReactNode): string {
    return typeof title === "string" && title.trim() ? title : "panel";
}

function DockRestoreButton({
    entry,
    fullWidth = false,
}: {
    entry: DockedPanelEntry;
    fullWidth?: boolean;
}) {
    const label = getEntryLabel(entry.title);
    return (
        <Button
            type="button"
            size="xs"
            fullWidth={fullWidth}
            priority={entry.status === "closed" ? "secondary" : "tertiary"}
            onClick={entry.restore}
            leftIcon={
                entry.status === "closed" ? (
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                ) : (
                    <Minus className="h-3 w-3" aria-hidden="true" />
                )
            }
            className={cn("shrink-0 whitespace-nowrap", fullWidth && "justify-start")}
            ariaLabel={`Restore ${label}`}
        >
            {entry.title || "Panel"}
        </Button>
    );
}

function DockGroupDrawer({
    status,
    entries,
}: {
    status: "minimized" | "closed";
    entries: DockedPanelEntry[];
}) {
    const isClosed = status === "closed";
    const groupLabel = isClosed ? "Closed" : "Minimized";

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button
                    type="button"
                    size="xs"
                    priority={isClosed ? "secondary" : "tertiary"}
                    leftIcon={
                        isClosed ? (
                            <RotateCcw className="h-3 w-3" aria-hidden="true" />
                        ) : (
                            <Minus className="h-3 w-3" aria-hidden="true" />
                        )
                    }
                    rightIcon={<ChevronUp className="h-3 w-3" aria-hidden="true" />}
                    className="shrink-0 whitespace-nowrap"
                    ariaLabel={`${groupLabel} panels (${entries.length})`}
                >
                    {groupLabel} panels ({entries.length})
                </Button>
            </PopoverTrigger>
            <PopoverContent
                side="top"
                align="center"
                sideOffset={8}
                className="z-[70] w-60 p-2"
                data-panel-dock-drawer={status}
            >
                <div className="mb-1.5 px-2 text-xs font-semibold text-[var(--ui-color-neutral-500)] dark:text-[var(--ui-color-neutral-400)]">
                    {groupLabel} panels
                </div>
                <div className="flex flex-col gap-1">
                    {entries.map((entry) => (
                        <DockRestoreButton key={entry.id} entry={entry} fullWidth />
                    ))}
                </div>
            </PopoverContent>
        </Popover>
    );
}

/**
 * Floating footer menu that displays restore triggers for any minimized or
 * closed panels registered with the enclosing PanelDockProvider.
 * When a status group reaches `groupThreshold` items (default: 2), its
 * triggers collapse into a drawer inside the dock.
 * Renders nothing when no panels are minimized or closed.
 */
function PanelDockTray({
    className,
    zIndex = 60,
    groupThreshold = 2,
    style,
    ...props
}: PanelDockTrayProps) {
    const dock = usePanelDock();
    const portalContainer = useThemePortalContainer();
    const [mounted, setMounted] = React.useState(false);

    React.useEffect(() => {
        setMounted(true);
    }, []);

    if (!dock || dock.entries.length === 0) {
        return null;
    }

    const minimizedEntries = dock.entries.filter((entry) => entry.status === "minimized");
    const closedEntries = dock.entries.filter((entry) => entry.status === "closed");

    const tray = (
        <div
            role="region"
            aria-label="Minimized and closed panels"
            data-panel-dock-tray=""
            style={{ zIndex, ...style }}
            className={cn(
                "fixed bottom-4 start-1/2 flex max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-1.5 overflow-x-auto rounded-full border border-[var(--ui-color-neutral-200)] bg-white/95 px-2.5 py-1.5 shadow-medium backdrop-blur-md dark:border-[var(--ui-color-neutral-700)] dark:bg-[var(--ui-color-neutral-900)]/95 rtl:translate-x-1/2",
                className,
            )}
            {...props}
        >
            <span className="flex shrink-0 items-center gap-1 px-1.5 text-xs font-medium text-[var(--ui-color-neutral-500)] dark:text-[var(--ui-color-neutral-400)]">
                <ArchiveRestore className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="sr-only sm:not-sr-only">Dock</span>
            </span>

            {minimizedEntries.length >= groupThreshold ? (
                <DockGroupDrawer status="minimized" entries={minimizedEntries} />
            ) : (
                minimizedEntries.map((entry) => <DockRestoreButton key={entry.id} entry={entry} />)
            )}

            {closedEntries.length >= groupThreshold ? (
                <DockGroupDrawer status="closed" entries={closedEntries} />
            ) : (
                closedEntries.map((entry) => <DockRestoreButton key={entry.id} entry={entry} />)
            )}
        </div>
    );

    if (mounted && typeof document !== "undefined") {
        return createPortal(tray, portalContainer ?? document.body);
    }

    return tray;
}
PanelDockTray.displayName = "PanelDockTray";

export interface PanelDockProviderProps {
    children: React.ReactNode;
    /** Automatically render the floating footer tray (default: true). */
    showTray?: boolean;
    /** Props forwarded to the automatically rendered PanelDockTray. */
    trayProps?: PanelDockTrayProps;
}

/**
 * Provides a shared dock registry for PanelFrame instances so minimized and
 * closed panels appear as restore triggers in a floating footer menu.
 */
function PanelDockProvider({ children, showTray = true, trayProps }: PanelDockProviderProps) {
    const [entriesMap, setEntriesMap] = React.useState<Map<string, DockedPanelEntry>>(
        () => new Map(),
    );

    const register = React.useCallback((entry: DockedPanelEntry) => {
        setEntriesMap((prev) => {
            const existing = prev.get(entry.id);
            if (
                existing &&
                existing.status === entry.status &&
                existing.title === entry.title &&
                existing.restore === entry.restore
            ) {
                return prev;
            }
            const next = new Map(prev);
            next.set(entry.id, entry);
            return next;
        });
    }, []);

    const unregister = React.useCallback((id: string) => {
        setEntriesMap((prev) => {
            if (!prev.has(id)) return prev;
            const next = new Map(prev);
            next.delete(id);
            return next;
        });
    }, []);

    const entries = React.useMemo(() => Array.from(entriesMap.values()), [entriesMap]);

    const contextValue = React.useMemo<PanelDockContextValue>(
        () => ({ entries, register, unregister }),
        [entries, register, unregister],
    );

    return (
        <PanelDockContext.Provider value={contextValue}>
            {children}
            {showTray ? <PanelDockTray {...trayProps} /> : null}
        </PanelDockContext.Provider>
    );
}
PanelDockProvider.displayName = "PanelDockProvider";

export { PanelDockProvider, PanelDockTray };
