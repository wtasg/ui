"use client";

import * as React from "react";

export interface LayerCallbacks {
    onLayerChange?: (layerId: string, index: number) => void;
    onLayerNext?: (layerId: string, index: number) => void;
    onLayerPrev?: (layerId: string, index: number) => void;
    onDrawerToggle?: (open: boolean) => void;
}

export interface LayerStateOptions {
    /** Controlled active layer id. */
    activeId?: string;
    /** Initial active layer id when uncontrolled. */
    defaultActiveId?: string;
    /** Called whenever the active layer changes. */
    onActiveIdChange?: (id: string) => void;
    /** Controlled drawer open state. */
    drawerOpen?: boolean;
    /** Initial drawer open state when uncontrolled (default: false). */
    defaultDrawerOpen?: boolean;
    /** Called whenever the drawer open state changes. */
    onDrawerOpenChange?: (open: boolean) => void;
    /** Wrap around when cycling past the first or last layer (default: true). */
    loop?: boolean;
    /** Optional localStorage key to persist active layer id. */
    persistenceKey?: string;
    /** Optional lifecycle callbacks. */
    callbacks?: LayerCallbacks;
}

interface PersistedLayerState {
    activeId?: string;
}

function readPersistedState(key?: string): PersistedLayerState | null {
    if (!key || typeof window === "undefined") return null;
    try {
        const raw = window.localStorage.getItem(key);
        if (!raw) return null;
        const parsed = JSON.parse(raw) as unknown;
        if (!parsed || typeof parsed !== "object") return null;
        return parsed as PersistedLayerState;
    } catch {
        return null;
    }
}

function writePersistedState(key: string | undefined, state: PersistedLayerState) {
    if (!key || typeof window === "undefined") return;
    try {
        window.localStorage.setItem(key, JSON.stringify(state));
    } catch {
        // Ignore storage quota or private-mode errors.
    }
}

/**
 * Pure helper to compute z-index for a layer item inside an isolated stack.
 */
export function computeLayerZIndex(
    index: number,
    activeIndex: number,
    count: number,
    baseZIndex = 1,
    maxInactiveZIndex?: number,
): number {
    if (index === activeIndex) {
        const baseActiveZIndex = baseZIndex + count + 1;
        return maxInactiveZIndex === undefined
            ? baseActiveZIndex
            : Math.max(baseActiveZIndex, maxInactiveZIndex + 1);
    }
    return baseZIndex + index;
}

export function useLayerState(layerIds: readonly string[], options: LayerStateOptions = {}) {
    const {
        activeId: controlledActiveId,
        defaultActiveId,
        onActiveIdChange,
        drawerOpen: controlledDrawerOpen,
        defaultDrawerOpen = false,
        onDrawerOpenChange,
        loop = true,
        persistenceKey,
        callbacks,
    } = options;

    const callbacksRef = React.useRef(callbacks);
    callbacksRef.current = callbacks;

    const persisted = React.useMemo(() => readPersistedState(persistenceKey), [persistenceKey]);

    const [uncontrolledActiveId, setUncontrolledActiveId] = React.useState<string | undefined>(
        () => defaultActiveId ?? persisted?.activeId ?? layerIds[0],
    );

    const [uncontrolledDrawerOpen, setUncontrolledDrawerOpen] = React.useState(defaultDrawerOpen);

    const rawActiveId =
        controlledActiveId !== undefined ? controlledActiveId : uncontrolledActiveId;

    // Resolve active index safely even if layerIds change dynamically.
    const activeIndex = React.useMemo(() => {
        if (layerIds.length === 0) return -1;
        if (rawActiveId !== undefined) {
            const idx = layerIds.indexOf(rawActiveId);
            if (idx !== -1) return idx;
        }
        return 0;
    }, [layerIds, rawActiveId]);

    const activeId = activeIndex >= 0 ? layerIds[activeIndex] : undefined;
    const drawerOpen =
        controlledDrawerOpen !== undefined ? controlledDrawerOpen : uncontrolledDrawerOpen;

    // Keep uncontrolled state aligned when the active id falls back (e.g. a
    // persisted or default layer is removed, or layers register asynchronously).
    React.useEffect(() => {
        if (controlledActiveId !== undefined || !activeId) return;
        if (uncontrolledActiveId !== activeId) {
            setUncontrolledActiveId(activeId);
        }
    }, [activeId, controlledActiveId, uncontrolledActiveId]);

    // Persist activeId only when uncontrolled and persistenceKey is set.
    React.useEffect(() => {
        if (controlledActiveId !== undefined) return;
        if (!persistenceKey || !activeId) return;
        writePersistedState(persistenceKey, { activeId });
    }, [activeId, controlledActiveId, persistenceKey]);

    const selectByIndex = React.useCallback(
        (targetIndex: number, reason: "select" | "next" | "prev" = "select") => {
            const count = layerIds.length;
            if (count === 0) return;

            let nextIndex = targetIndex;
            if (loop) {
                nextIndex = ((targetIndex % count) + count) % count;
            } else {
                nextIndex = Math.max(0, Math.min(count - 1, targetIndex));
            }

            const nextId = layerIds[nextIndex];
            if (!nextId) return;
            if (nextIndex === activeIndex && nextId === activeId) return;

            if (controlledActiveId === undefined) {
                setUncontrolledActiveId(nextId);
            }
            onActiveIdChange?.(nextId);
            callbacksRef.current?.onLayerChange?.(nextId, nextIndex);
            if (reason === "next") {
                callbacksRef.current?.onLayerNext?.(nextId, nextIndex);
            } else if (reason === "prev") {
                callbacksRef.current?.onLayerPrev?.(nextId, nextIndex);
            }
        },
        [activeId, activeIndex, controlledActiveId, layerIds, loop, onActiveIdChange],
    );

    const select = React.useCallback(
        (idOrIndex: string | number) => {
            if (typeof idOrIndex === "number") {
                selectByIndex(idOrIndex, "select");
                return;
            }
            const idx = layerIds.indexOf(idOrIndex);
            if (idx !== -1) {
                selectByIndex(idx, "select");
            }
        },
        [layerIds, selectByIndex],
    );

    const next = React.useCallback(() => {
        if (layerIds.length === 0) return;
        selectByIndex(activeIndex + 1, "next");
    }, [activeIndex, layerIds.length, selectByIndex]);

    const prev = React.useCallback(() => {
        if (layerIds.length === 0) return;
        selectByIndex(activeIndex - 1, "prev");
    }, [activeIndex, layerIds.length, selectByIndex]);

    const setDrawerOpen = React.useCallback(
        (open: boolean) => {
            if (controlledDrawerOpen === undefined) {
                setUncontrolledDrawerOpen(open);
            }
            onDrawerOpenChange?.(open);
            callbacksRef.current?.onDrawerToggle?.(open);
        },
        [controlledDrawerOpen, onDrawerOpenChange],
    );

    const toggleDrawer = React.useCallback(() => {
        setDrawerOpen(!drawerOpen);
    }, [drawerOpen, setDrawerOpen]);

    const canPrev = layerIds.length > 1 && (loop || activeIndex > 0);
    const canNext = layerIds.length > 1 && (loop || activeIndex < layerIds.length - 1);

    return {
        activeId,
        activeIndex,
        drawerOpen,
        canPrev,
        canNext,
        next,
        prev,
        select,
        setDrawerOpen,
        toggleDrawer,
    };
}
