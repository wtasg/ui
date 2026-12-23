"use client";

import * as React from "react";

export type PanelPlacement = "normal" | "floating" | "left" | "right";

export interface PanelPosition {
    x: number;
    y: number;
}

export interface PanelSize {
    width?: number;
    height?: number;
}

export type PanelEventName =
    | "minimize"
    | "maximize"
    | "restore"
    | "close"
    | "float"
    | "dockLeft"
    | "dockRight"
    | "dockInline"
    | "move"
    | "resize";

export type PanelRestoreSource = "minimized" | "maximized" | "closed";

export interface PanelCallbacks {
    /** Fired when the panel is minimized. May return a Promise (errors show a Toast). */
    onPanelMinimize?: () => void | Promise<void>;
    /** Fired when the panel is maximized. May return a Promise (errors show a Toast). */
    onPanelMaximize?: () => void | Promise<void>;
    /** Fired when the panel is restored from minimized, maximized, or closed state. */
    onPanelRestore?: (from: PanelRestoreSource) => void | Promise<void>;
    /** Fired when the panel is closed (hidden). May return a Promise (errors show a Toast). */
    onPanelClose?: () => void | Promise<void>;
    /** Fired when the panel enters floating mode. */
    onPanelFloat?: () => void | Promise<void>;
    /** Fired when the panel pins to the left edge. */
    onPanelDockLeft?: () => void | Promise<void>;
    /** Fired when the panel pins to the right edge. */
    onPanelDockRight?: () => void | Promise<void>;
    /** Fired when the panel returns to normal inline flow. */
    onPanelDockInline?: () => void | Promise<void>;
    /** Fired when dragging finishes with the final floating position. */
    onPanelMove?: (position: PanelPosition) => void | Promise<void>;
    /** Fired when resizing finishes with the final panel size. */
    onPanelResize?: (size: PanelSize) => void | Promise<void>;
    /** Optional hook invoked alongside the built-in error Toast notification. */
    onPanelError?: (error: unknown, event: PanelEventName) => void;
}

export interface PanelFlags {
    /** Allow detaching into a fixed-position draggable floating panel. */
    floatable?: boolean;
    /** Pin to the left or right viewport edge (also enables dock toggle). */
    fixed?: "left" | "right" | false;
    /** Allow expanding to fill the viewport, restoring prior placement on exit. */
    maximizable?: boolean;
    /** Allow collapsing the content body while keeping the header bar visible. */
    minimizable?: boolean;
    /** Allow closing (hiding) the component. */
    closeable?: boolean;
    /** Allow user resizing of the panel via edge/corner handles and keyboard. */
    resizable?: boolean;
}

export interface PanelStateOptions extends PanelFlags {
    placement?: PanelPlacement;
    defaultPlacement?: PanelPlacement;
    onPlacementChange?: (placement: PanelPlacement) => void;

    maximized?: boolean;
    defaultMaximized?: boolean;
    onMaximizedChange?: (maximized: boolean) => void;

    minimized?: boolean;
    defaultMinimized?: boolean;
    onMinimizedChange?: (minimized: boolean) => void;

    closed?: boolean;
    defaultClosed?: boolean;
    onClosedChange?: (closed: boolean) => void;

    defaultPosition?: PanelPosition;
    /** Optional initial size when floating or inline resizable. */
    defaultSize?: PanelSize;
    /** Optional localStorage key to persist panel state across reloads. */
    persistenceKey?: string;
}

interface PersistedPanelState {
    placement?: PanelPlacement;
    maximized?: boolean;
    minimized?: boolean;
    closed?: boolean;
    position?: PanelPosition;
    size?: PanelSize;
}

const DEFAULT_POSITION: PanelPosition = { x: 24, y: 24 };

function isValidSizeValue(value: unknown): value is number {
    return typeof value === "number" && Number.isFinite(value) && value > 0;
}

function isValidPlacement(value: unknown): value is PanelPlacement {
    return value === "normal" || value === "floating" || value === "left" || value === "right";
}

function readPersistedState(key: string | undefined): PersistedPanelState | null {
    if (!key || typeof window === "undefined") return null;
    try {
        const raw = window.localStorage.getItem(key);
        if (!raw) return null;
        const parsed = JSON.parse(raw) as Record<string, unknown>;
        if (!parsed || typeof parsed !== "object") return null;

        const next: PersistedPanelState = {};
        if (isValidPlacement(parsed.placement)) next.placement = parsed.placement;
        if (typeof parsed.maximized === "boolean") next.maximized = parsed.maximized;
        if (typeof parsed.minimized === "boolean") next.minimized = parsed.minimized;
        if (typeof parsed.closed === "boolean") next.closed = parsed.closed;
        if (
            parsed.position &&
            typeof parsed.position === "object" &&
            typeof (parsed.position as PanelPosition).x === "number" &&
            typeof (parsed.position as PanelPosition).y === "number"
        ) {
            next.position = {
                x: (parsed.position as PanelPosition).x,
                y: (parsed.position as PanelPosition).y,
            };
        }
        if (parsed.size && typeof parsed.size === "object") {
            const rawSize = parsed.size as Record<string, unknown>;
            const nextSize: PanelSize = {};
            if (isValidSizeValue(rawSize.width)) nextSize.width = rawSize.width;
            if (isValidSizeValue(rawSize.height)) nextSize.height = rawSize.height;
            if (nextSize.width !== undefined || nextSize.height !== undefined) {
                next.size = nextSize;
            }
        }
        return next;
    } catch {
        return null;
    }
}

function writePersistedState(key: string | undefined, state: PersistedPanelState): void {
    if (!key || typeof window === "undefined") return;
    try {
        window.localStorage.setItem(key, JSON.stringify(state));
    } catch {
        // Ignore storage quota or security errors.
    }
}

export function hasAnyPanelFlag(flags?: PanelFlags | boolean): boolean {
    if (flags === true) return true;
    if (!flags) return false;
    return Boolean(
        flags.floatable ||
        flags.fixed === "left" ||
        flags.fixed === "right" ||
        flags.maximizable ||
        flags.minimizable ||
        flags.closeable ||
        flags.resizable,
    );
}

export const DEFAULT_MIN_PANEL_WIDTH = 200;
export const DEFAULT_MIN_PANEL_HEIGHT = 120;

export interface PanelSizeConstraints {
    minWidth?: number;
    maxWidth?: number;
    minHeight?: number;
    maxHeight?: number;
}

/**
 * Clamp a panel dimension within min/max bounds, ensuring min never exceeds max.
 */
export function clampPanelDimension(value: number, min: number, max: number): number {
    const effectiveMax = Math.max(0, max);
    const effectiveMin = Math.min(Math.max(0, min), effectiveMax);
    return Math.round(Math.min(Math.max(effectiveMin, value), effectiveMax));
}

/**
 * Clamp a panel size object within optional min/max constraints.
 */
export function clampPanelSize(size: PanelSize, constraints: PanelSizeConstraints = {}): PanelSize {
    const next: PanelSize = {};
    if (size.width !== undefined) {
        const minW = constraints.minWidth ?? DEFAULT_MIN_PANEL_WIDTH;
        const maxW =
            constraints.maxWidth ??
            (typeof window !== "undefined" ? window.innerWidth : Math.max(size.width, minW));
        next.width = clampPanelDimension(size.width, minW, maxW);
    }
    if (size.height !== undefined) {
        const minH = constraints.minHeight ?? DEFAULT_MIN_PANEL_HEIGHT;
        const maxH =
            constraints.maxHeight ??
            (typeof window !== "undefined" ? window.innerHeight : Math.max(size.height, minH));
        next.height = clampPanelDimension(size.height, minH, maxH);
    }
    return next;
}

/**
 * Clamp floating panel coordinates so its header stays reachable in the viewport.
 */
export function clampPanelPosition(
    pos: PanelPosition,
    panelWidth = 320,
    minVisibleHeader = 40,
): PanelPosition {
    if (typeof window === "undefined") return pos;
    const maxX = Math.max(0, window.innerWidth - Math.min(panelWidth, window.innerWidth));
    const maxY = Math.max(0, window.innerHeight - minVisibleHeader);
    return {
        x: Math.min(Math.max(0, pos.x), maxX),
        y: Math.min(Math.max(0, pos.y), maxY),
    };
}

/**
 * Hook to manage floatable, left/right docked, maximizable, minimizable,
 * and closeable panel state with both controlled and uncontrolled support.
 */
export function usePanelState(options: PanelStateOptions = {}) {
    const {
        fixed,
        placement: controlledPlacement,
        defaultPlacement,
        onPlacementChange,
        maximized: controlledMaximized,
        defaultMaximized = false,
        onMaximizedChange,
        minimized: controlledMinimized,
        defaultMinimized = false,
        onMinimizedChange,
        closed: controlledClosed,
        defaultClosed = false,
        onClosedChange,
        defaultPosition = DEFAULT_POSITION,
        defaultSize,
        persistenceKey,
    } = options;

    const resolvedDefaultPlacement: PanelPlacement =
        defaultPlacement ?? (fixed === "left" || fixed === "right" ? fixed : "normal");

    const [uncontrolledPlacement, setUncontrolledPlacement] =
        React.useState<PanelPlacement>(resolvedDefaultPlacement);
    const [uncontrolledMaximized, setUncontrolledMaximized] =
        React.useState<boolean>(defaultMaximized);
    const [uncontrolledMinimized, setUncontrolledMinimized] =
        React.useState<boolean>(defaultMinimized);
    const [uncontrolledClosed, setUncontrolledClosed] = React.useState<boolean>(defaultClosed);
    const [position, setPositionState] = React.useState<PanelPosition>(defaultPosition);
    const [size, setSizeState] = React.useState<PanelSize>(() =>
        defaultSize ? { ...defaultSize } : {},
    );
    const [rehydratedKey, setRehydratedKey] = React.useState<string | undefined>(undefined);

    // Rehydrate persisted state after mount to avoid SSR/client hydration mismatches.
    React.useEffect(() => {
        if (!persistenceKey) {
            setRehydratedKey(undefined);
            return;
        }
        const persisted = readPersistedState(persistenceKey);
        if (persisted) {
            if (persisted.placement !== undefined && controlledPlacement === undefined) {
                setUncontrolledPlacement(persisted.placement);
            }
            if (persisted.maximized !== undefined && controlledMaximized === undefined) {
                setUncontrolledMaximized(persisted.maximized);
            }
            if (persisted.minimized !== undefined && controlledMinimized === undefined) {
                setUncontrolledMinimized(persisted.minimized);
            }
            if (persisted.closed !== undefined && controlledClosed === undefined) {
                setUncontrolledClosed(persisted.closed);
            }
            if (persisted.position !== undefined) {
                setPositionState(persisted.position);
            }
            if (persisted.size !== undefined) {
                setSizeState(persisted.size);
            }
        }
        setRehydratedKey(persistenceKey);
    }, [
        persistenceKey,
        controlledPlacement,
        controlledMaximized,
        controlledMinimized,
        controlledClosed,
    ]);

    const placement = controlledPlacement ?? uncontrolledPlacement;
    const maximized = controlledMaximized ?? uncontrolledMaximized;
    const minimized = controlledMinimized ?? uncontrolledMinimized;
    const closed = controlledClosed ?? uncontrolledClosed;

    const previousPlacementRef = React.useRef<PanelPlacement>(placement);

    React.useEffect(() => {
        if (!persistenceKey || rehydratedKey !== persistenceKey) return;
        const payload: PersistedPanelState = {
            placement,
            maximized,
            minimized,
            closed,
            position,
        };
        if (size.width !== undefined || size.height !== undefined) {
            payload.size = size;
        }
        writePersistedState(persistenceKey, payload);
    }, [persistenceKey, rehydratedKey, placement, maximized, minimized, closed, position, size]);

    const setPlacement = React.useCallback(
        (next: PanelPlacement) => {
            if (controlledPlacement === undefined) {
                setUncontrolledPlacement(next);
            }
            onPlacementChange?.(next);
        },
        [controlledPlacement, onPlacementChange],
    );

    const setMaximized = React.useCallback(
        (next: boolean) => {
            if (next && !maximized) {
                previousPlacementRef.current = placement;
            }
            if (next && minimized) {
                if (controlledMinimized === undefined) {
                    setUncontrolledMinimized(false);
                }
                onMinimizedChange?.(false);
            }
            if (controlledMaximized === undefined) {
                setUncontrolledMaximized(next);
            }
            onMaximizedChange?.(next);
            if (!next && placement !== previousPlacementRef.current) {
                setPlacement(previousPlacementRef.current);
            }
        },
        [
            controlledMaximized,
            controlledMinimized,
            maximized,
            minimized,
            onMaximizedChange,
            onMinimizedChange,
            placement,
            setPlacement,
        ],
    );

    const setMinimized = React.useCallback(
        (next: boolean) => {
            if (next && maximized) {
                if (controlledMaximized === undefined) {
                    setUncontrolledMaximized(false);
                }
                onMaximizedChange?.(false);
                if (placement !== previousPlacementRef.current) {
                    setPlacement(previousPlacementRef.current);
                }
            }
            if (controlledMinimized === undefined) {
                setUncontrolledMinimized(next);
            }
            onMinimizedChange?.(next);
        },
        [
            controlledMaximized,
            controlledMinimized,
            maximized,
            onMaximizedChange,
            onMinimizedChange,
            placement,
            setPlacement,
        ],
    );

    const setClosed = React.useCallback(
        (next: boolean) => {
            if (controlledClosed === undefined) {
                setUncontrolledClosed(next);
            }
            onClosedChange?.(next);
        },
        [controlledClosed, onClosedChange],
    );

    const toggleFloat = React.useCallback(() => {
        if (maximized) {
            setMaximized(false);
        }
        setPlacement(placement === "floating" ? "normal" : "floating");
    }, [maximized, placement, setMaximized, setPlacement]);

    const dock = React.useCallback(
        (side: "left" | "right") => {
            if (maximized) {
                setMaximized(false);
            }
            setPlacement(placement === side ? "normal" : side);
        },
        [maximized, placement, setMaximized, setPlacement],
    );

    const toggleMaximize = React.useCallback(() => {
        setMaximized(!maximized);
    }, [maximized, setMaximized]);

    const toggleMinimize = React.useCallback(() => {
        setMinimized(!minimized);
    }, [minimized, setMinimized]);

    const close = React.useCallback(() => {
        setClosed(true);
    }, [setClosed]);

    const restore = React.useCallback(() => {
        setClosed(false);
        setMinimized(false);
    }, [setClosed, setMinimized]);

    const setPosition = React.useCallback((next: PanelPosition) => {
        setPositionState(next);
    }, []);

    const setSize = React.useCallback((next: PanelSize) => {
        setSizeState(next);
    }, []);

    return {
        placement,
        maximized,
        minimized,
        closed,
        position,
        size,
        isDetached: maximized || placement !== "normal",
        setPlacement,
        setMaximized,
        setMinimized,
        setClosed,
        setPosition,
        setSize,
        toggleFloat,
        dock,
        toggleMaximize,
        toggleMinimize,
        close,
        restore,
    } as const;
}
