"use client";

import * as React from "react";
import type { PanelPosition, PanelSize } from "./usePanelState";
import type { CommandPaletteItem } from "../components/CommandPalette";

export type WorkspaceSlotId = "left" | "center" | "right" | "bottom";

export const WORKSPACE_SLOT_IDS: readonly WorkspaceSlotId[] = ["left", "center", "right", "bottom"];

export interface WorkspaceFloatingPanelState {
    position: PanelPosition;
    size?: PanelSize;
}

export interface WorkspaceLayoutSchema {
    /** Schema version used to support safe layout migrations. */
    version: number;
    /** Ordered panel IDs assigned to each docked slot. */
    slots: Record<WorkspaceSlotId, string[]>;
    /** Currently active tab panel ID for each slot. */
    activeTabs: Record<WorkspaceSlotId, string | undefined>;
    /** Floating panel coordinates and optional sizes keyed by panel ID. */
    floating: Record<string, WorkspaceFloatingPanelState>;
    /** Panel IDs currently minimized into the dock tray. */
    minimized: string[];
    /** Panel IDs currently closed (hidden). */
    closed: string[];
    /** Currently maximized panel ID, if any. */
    maximizedId: string | null;
    /** Horizontal split sizes for [left, center, right] as percentages. */
    horizontalSizes: number[];
    /** Vertical split sizes for [center, bottom] as percentages. */
    verticalSizes: number[];
}

export interface WorkspacePreset {
    id: string;
    name: string;
    layout: WorkspaceLayoutSchema;
}

export interface WorkspaceCommandPanelMeta {
    id: string;
    title: string;
}

export interface UseWorkspaceLayoutOptions {
    /** Default layout used on first load and by resetLayout(). */
    defaultLayout: WorkspaceLayoutSchema;
    /** Schema version expected by the application. Defaults to defaultLayout.version. */
    schemaVersion?: number;
    /** Optional migration function invoked when persisted/imported layout version differs. */
    migrate?: (raw: unknown, fromVersion: number) => WorkspaceLayoutSchema;
    /** Optional localStorage key for layout persistence. */
    persistenceKey?: string;
    /** Optional localStorage key for named presets persistence. */
    presetsPersistenceKey?: string;
    /** Initial named presets registered with the workspace. */
    defaultPresets?: WorkspacePreset[];
    /** Controlled layout object. */
    layout?: WorkspaceLayoutSchema;
    /** Callback invoked whenever the layout changes. */
    onLayoutChange?: (layout: WorkspaceLayoutSchema) => void;
    /** Maximum undo/redo history entries. Defaults to 30. */
    maxHistory?: number;
}

const UNSAFE_KEYS = new Set(["__proto__", "constructor", "prototype"]);
const MAX_LAYOUT_JSON_BYTES = 512 * 1024;

function isSafeRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isSafeId(value: unknown): value is string {
    return typeof value === "string" && value.length > 0 && !UNSAFE_KEYS.has(value);
}

function cloneFloatingMap(
    source: Record<string, WorkspaceFloatingPanelState>,
): Record<string, WorkspaceFloatingPanelState> {
    const floating: Record<string, WorkspaceFloatingPanelState> = {};
    for (const key of Object.keys(source)) {
        if (UNSAFE_KEYS.has(key)) continue;
        const entry = source[key];
        if (!entry) continue;
        floating[key] = {
            position: { x: entry.position.x, y: entry.position.y },
            ...(entry.size ? { size: { ...entry.size } } : {}),
        };
    }
    return floating;
}

function cloneLayout(layout: WorkspaceLayoutSchema): WorkspaceLayoutSchema {
    return {
        version: layout.version,
        slots: {
            left: [...layout.slots.left],
            center: [...layout.slots.center],
            right: [...layout.slots.right],
            bottom: [...layout.slots.bottom],
        },
        activeTabs: {
            left: layout.activeTabs.left,
            center: layout.activeTabs.center,
            right: layout.activeTabs.right,
            bottom: layout.activeTabs.bottom,
        },
        floating: cloneFloatingMap(layout.floating),
        minimized: [...layout.minimized],
        closed: [...layout.closed],
        maximizedId: layout.maximizedId,
        horizontalSizes: [...layout.horizontalSizes],
        verticalSizes: [...layout.verticalSizes],
    };
}

function isValidNumberArray(value: unknown, minLen = 1): value is number[] {
    return (
        Array.isArray(value) &&
        value.length >= minLen &&
        value.every((n) => typeof n === "number" && Number.isFinite(n) && n >= 0)
    );
}

/**
 * Validate and normalize an untrusted parsed value into a safe WorkspaceLayoutSchema.
 * Returns null if the shape is invalid.
 */
export function validateWorkspaceLayout(raw: unknown): WorkspaceLayoutSchema | null {
    if (!isSafeRecord(raw)) return null;
    if (typeof raw.version !== "number" || !Number.isFinite(raw.version)) return null;
    if (!isSafeRecord(raw.slots)) return null;

    const slots: Record<WorkspaceSlotId, string[]> = {
        left: [],
        center: [],
        right: [],
        bottom: [],
    };
    for (const slotId of WORKSPACE_SLOT_IDS) {
        const list = raw.slots[slotId];
        if (!Array.isArray(list)) return null;
        slots[slotId] = list.filter(isSafeId);
    }

    const activeTabs: Record<WorkspaceSlotId, string | undefined> = {
        left: undefined,
        center: undefined,
        right: undefined,
        bottom: undefined,
    };
    if (isSafeRecord(raw.activeTabs)) {
        for (const slotId of WORKSPACE_SLOT_IDS) {
            const candidate = raw.activeTabs[slotId];
            if (isSafeId(candidate)) {
                activeTabs[slotId] = candidate;
            }
        }
    }

    const floating: Record<string, WorkspaceFloatingPanelState> = {};
    if (isSafeRecord(raw.floating)) {
        for (const key of Object.keys(raw.floating)) {
            if (!isSafeId(key)) continue;
            const entry = raw.floating[key];
            if (!isSafeRecord(entry) || !isSafeRecord(entry.position)) continue;
            const { x, y } = entry.position;
            if (typeof x !== "number" || !Number.isFinite(x)) continue;
            if (typeof y !== "number" || !Number.isFinite(y)) continue;
            const state: WorkspaceFloatingPanelState = { position: { x, y } };
            if (isSafeRecord(entry.size)) {
                const size: PanelSize = {};
                if (
                    typeof entry.size.width === "number" &&
                    Number.isFinite(entry.size.width) &&
                    entry.size.width > 0
                ) {
                    size.width = entry.size.width;
                }
                if (
                    typeof entry.size.height === "number" &&
                    Number.isFinite(entry.size.height) &&
                    entry.size.height > 0
                ) {
                    size.height = entry.size.height;
                }
                if (size.width !== undefined || size.height !== undefined) {
                    state.size = size;
                }
            }
            floating[key] = state;
        }
    }

    const minimized = Array.isArray(raw.minimized) ? raw.minimized.filter(isSafeId) : [];
    const closed = Array.isArray(raw.closed) ? raw.closed.filter(isSafeId) : [];
    const maximizedId = isSafeId(raw.maximizedId) ? raw.maximizedId : null;
    const horizontalSizes = isValidNumberArray(raw.horizontalSizes, 3)
        ? [...raw.horizontalSizes]
        : [20, 60, 20];
    const verticalSizes = isValidNumberArray(raw.verticalSizes, 2)
        ? [...raw.verticalSizes]
        : [72, 28];

    return {
        version: raw.version,
        slots,
        activeTabs,
        floating,
        minimized,
        closed,
        maximizedId,
        horizontalSizes,
        verticalSizes,
    };
}

function removePanelFromSlots(layout: WorkspaceLayoutSchema, panelId: string): void {
    for (const slotId of WORKSPACE_SLOT_IDS) {
        const idx = layout.slots[slotId].indexOf(panelId);
        if (idx !== -1) {
            layout.slots[slotId].splice(idx, 1);
            if (layout.activeTabs[slotId] === panelId) {
                layout.activeTabs[slotId] = layout.slots[slotId][0];
            }
        }
    }
}

function findPanelSlot(layout: WorkspaceLayoutSchema, panelId: string): WorkspaceSlotId | null {
    for (const slotId of WORKSPACE_SLOT_IDS) {
        if (layout.slots[slotId].includes(panelId)) return slotId;
    }
    return null;
}

function safeReadJson(key: string | undefined): unknown {
    if (!key || typeof window === "undefined") return null;
    try {
        const raw = window.localStorage.getItem(key);
        if (!raw) return null;
        return JSON.parse(raw) as unknown;
    } catch {
        return null;
    }
}

function safeWriteJson(key: string | undefined, value: unknown): void {
    if (!key || typeof window === "undefined") return;
    try {
        window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
        // Ignore storage quota or security errors.
    }
}

/**
 * Helper to create a clean WorkspaceLayoutSchema with sensible defaults.
 */
export function createWorkspaceLayout(
    partial: Partial<WorkspaceLayoutSchema> & { version?: number },
): WorkspaceLayoutSchema {
    const slots: Record<WorkspaceSlotId, string[]> = {
        left: [...(partial.slots?.left ?? [])],
        center: [...(partial.slots?.center ?? [])],
        right: [...(partial.slots?.right ?? [])],
        bottom: [...(partial.slots?.bottom ?? [])],
    };
    return {
        version: partial.version ?? 1,
        slots,
        activeTabs: {
            left: partial.activeTabs?.left ?? slots.left[0],
            center: partial.activeTabs?.center ?? slots.center[0],
            right: partial.activeTabs?.right ?? slots.right[0],
            bottom: partial.activeTabs?.bottom ?? slots.bottom[0],
        },
        floating: partial.floating ? cloneFloatingMap(partial.floating) : {},
        minimized: [...(partial.minimized ?? [])],
        closed: [...(partial.closed ?? [])],
        maximizedId: partial.maximizedId ?? null,
        horizontalSizes: partial.horizontalSizes ? [...partial.horizontalSizes] : [22, 56, 22],
        verticalSizes: partial.verticalSizes ? [...partial.verticalSizes] : [72, 28],
    };
}

/**
 * Manages serializable workspace layout state with persistence, schema migration,
 * named presets, undo/redo history, and CommandPalette action helpers.
 */
export function useWorkspaceLayout(options: UseWorkspaceLayoutOptions) {
    const {
        defaultLayout,
        schemaVersion = defaultLayout.version,
        migrate,
        persistenceKey,
        presetsPersistenceKey,
        defaultPresets = [],
        layout: controlledLayout,
        onLayoutChange,
        maxHistory = 30,
    } = options;

    const [uncontrolledLayout, setUncontrolledLayout] = React.useState<WorkspaceLayoutSchema>(() =>
        cloneLayout(defaultLayout),
    );
    const [presets, setPresets] = React.useState<WorkspacePreset[]>(() =>
        defaultPresets.map((preset) => ({
            ...preset,
            layout: cloneLayout(preset.layout),
        })),
    );
    const [past, setPast] = React.useState<WorkspaceLayoutSchema[]>([]);
    const [future, setFuture] = React.useState<WorkspaceLayoutSchema[]>([]);
    const [rehydratedKey, setRehydratedKey] = React.useState<string | undefined>(undefined);

    const layout = controlledLayout ?? uncontrolledLayout;
    const layoutRef = React.useRef(layout);
    const pastRef = React.useRef(past);
    const futureRef = React.useRef(future);

    // Keep refs synchronized with externally controlled layout changes.
    if (controlledLayout !== undefined) {
        layoutRef.current = controlledLayout;
    }

    const parseAndMigrate = React.useCallback(
        (raw: unknown): WorkspaceLayoutSchema | null => {
            if (!isSafeRecord(raw)) return null;
            const rawVersion = typeof raw.version === "number" ? raw.version : 0;
            if (rawVersion !== schemaVersion && migrate) {
                try {
                    const migrated = migrate(raw, rawVersion);
                    return validateWorkspaceLayout(migrated);
                } catch {
                    return null;
                }
            }
            const validated = validateWorkspaceLayout(raw);
            if (!validated || validated.version !== schemaVersion) return null;
            return validated;
        },
        [migrate, schemaVersion],
    );

    // Rehydrate persisted layout after mount to avoid SSR/client hydration mismatches.
    React.useEffect(() => {
        if (!persistenceKey) {
            setRehydratedKey(undefined);
            return;
        }
        const raw = safeReadJson(persistenceKey);
        const restored = parseAndMigrate(raw);
        if (restored && controlledLayout === undefined) {
            layoutRef.current = restored;
            setUncontrolledLayout(restored);
        }
        setRehydratedKey(persistenceKey);
    }, [persistenceKey, parseAndMigrate, controlledLayout]);

    // Rehydrate persisted presets after mount.
    React.useEffect(() => {
        if (!presetsPersistenceKey) return;
        const raw = safeReadJson(presetsPersistenceKey);
        if (!Array.isArray(raw)) return;
        const validPresets: WorkspacePreset[] = [];
        for (const item of raw) {
            if (!isSafeRecord(item) || !isSafeId(item.id) || typeof item.name !== "string") {
                continue;
            }
            const validLayout = parseAndMigrate(item.layout);
            if (validLayout) {
                validPresets.push({ id: item.id, name: item.name, layout: validLayout });
            }
        }
        if (validPresets.length > 0) {
            setPresets(validPresets);
        }
    }, [presetsPersistenceKey, parseAndMigrate]);

    React.useEffect(() => {
        if (!persistenceKey || rehydratedKey !== persistenceKey) return;
        safeWriteJson(persistenceKey, layout);
    }, [persistenceKey, rehydratedKey, layout]);

    React.useEffect(() => {
        if (!presetsPersistenceKey) return;
        safeWriteJson(presetsPersistenceKey, presets);
    }, [presetsPersistenceKey, presets]);

    const applyLayout = React.useCallback(
        (next: WorkspaceLayoutSchema, options?: { recordHistory?: boolean }) => {
            const recordHistory = options?.recordHistory ?? true;
            if (recordHistory) {
                const nextPast = [
                    ...pastRef.current.slice(-(maxHistory - 1)),
                    cloneLayout(layoutRef.current),
                ];
                pastRef.current = nextPast;
                futureRef.current = [];
                setPast(nextPast);
                setFuture([]);
            }
            layoutRef.current = next;
            if (controlledLayout === undefined) {
                setUncontrolledLayout(next);
            }
            onLayoutChange?.(next);
        },
        [controlledLayout, maxHistory, onLayoutChange],
    );

    const mutateLayout = React.useCallback(
        (
            updater: (draft: WorkspaceLayoutSchema) => void,
            options?: { recordHistory?: boolean },
        ) => {
            const draft = cloneLayout(layoutRef.current);
            updater(draft);
            applyLayout(draft, options);
        },
        [applyLayout],
    );

    const movePanel = React.useCallback(
        (panelId: string, targetSlot: WorkspaceSlotId, targetIndex?: number) => {
            if (!isSafeId(panelId)) return;
            mutateLayout((draft) => {
                removePanelFromSlots(draft, panelId);
                delete draft.floating[panelId];
                draft.minimized = draft.minimized.filter((id) => id !== panelId);
                draft.closed = draft.closed.filter((id) => id !== panelId);
                if (draft.maximizedId === panelId) draft.maximizedId = null;

                const list = draft.slots[targetSlot];
                const index =
                    targetIndex === undefined
                        ? list.length
                        : Math.min(Math.max(0, targetIndex), list.length);
                list.splice(index, 0, panelId);
                draft.activeTabs[targetSlot] = panelId;
            });
        },
        [mutateLayout],
    );

    const setActiveTab = React.useCallback(
        (slotId: WorkspaceSlotId, panelId: string) => {
            if (!isSafeId(panelId)) return;
            mutateLayout(
                (draft) => {
                    if (draft.slots[slotId].includes(panelId)) {
                        draft.activeTabs[slotId] = panelId;
                    }
                },
                { recordHistory: false },
            );
        },
        [mutateLayout],
    );

    const floatPanel = React.useCallback(
        (panelId: string, position: PanelPosition = { x: 80, y: 80 }, size?: PanelSize) => {
            if (!isSafeId(panelId)) return;
            mutateLayout((draft) => {
                removePanelFromSlots(draft, panelId);
                draft.minimized = draft.minimized.filter((id) => id !== panelId);
                draft.closed = draft.closed.filter((id) => id !== panelId);
                if (draft.maximizedId === panelId) draft.maximizedId = null;
                draft.floating[panelId] = {
                    position: { x: position.x, y: position.y },
                    ...(size
                        ? { size: { ...size } }
                        : draft.floating[panelId]?.size
                          ? { size: draft.floating[panelId].size }
                          : {}),
                };
            });
        },
        [mutateLayout],
    );

    const updateFloatingPosition = React.useCallback(
        (panelId: string, position: PanelPosition) => {
            if (!isSafeId(panelId)) return;
            mutateLayout(
                (draft) => {
                    const existing = draft.floating[panelId];
                    if (existing) {
                        existing.position = { x: position.x, y: position.y };
                    }
                },
                { recordHistory: false },
            );
        },
        [mutateLayout],
    );

    const updateFloatingSize = React.useCallback(
        (panelId: string, size: PanelSize) => {
            if (!isSafeId(panelId)) return;
            mutateLayout(
                (draft) => {
                    const existing = draft.floating[panelId];
                    if (existing) {
                        existing.size = { ...existing.size, ...size };
                    }
                },
                { recordHistory: false },
            );
        },
        [mutateLayout],
    );

    const minimizePanel = React.useCallback(
        (panelId: string) => {
            if (!isSafeId(panelId)) return;
            mutateLayout((draft) => {
                if (draft.maximizedId === panelId) draft.maximizedId = null;
                if (!draft.minimized.includes(panelId)) {
                    draft.minimized.push(panelId);
                }
            });
        },
        [mutateLayout],
    );

    const maximizePanel = React.useCallback(
        (panelId: string) => {
            if (!isSafeId(panelId)) return;
            mutateLayout((draft) => {
                draft.minimized = draft.minimized.filter((id) => id !== panelId);
                draft.closed = draft.closed.filter((id) => id !== panelId);
                draft.maximizedId = draft.maximizedId === panelId ? null : panelId;
            });
        },
        [mutateLayout],
    );

    const closePanel = React.useCallback(
        (panelId: string) => {
            if (!isSafeId(panelId)) return;
            mutateLayout((draft) => {
                if (draft.maximizedId === panelId) draft.maximizedId = null;
                draft.minimized = draft.minimized.filter((id) => id !== panelId);
                if (!draft.closed.includes(panelId)) {
                    draft.closed.push(panelId);
                }
            });
        },
        [mutateLayout],
    );

    const restorePanel = React.useCallback(
        (panelId: string) => {
            if (!isSafeId(panelId)) return;
            mutateLayout((draft) => {
                draft.minimized = draft.minimized.filter((id) => id !== panelId);
                draft.closed = draft.closed.filter((id) => id !== panelId);
                if (draft.maximizedId === panelId) draft.maximizedId = null;
                const slot = findPanelSlot(draft, panelId);
                if (slot) {
                    draft.activeTabs[slot] = panelId;
                } else if (!draft.floating[panelId]) {
                    draft.slots.center.push(panelId);
                    draft.activeTabs.center = panelId;
                }
            });
        },
        [mutateLayout],
    );

    const setSplitSizes = React.useCallback(
        (axis: "horizontal" | "vertical", sizes: number[], recordHistory = false) => {
            mutateLayout(
                (draft) => {
                    if (axis === "horizontal") {
                        draft.horizontalSizes = [...sizes];
                    } else {
                        draft.verticalSizes = [...sizes];
                    }
                },
                { recordHistory },
            );
        },
        [mutateLayout],
    );

    const resetLayout = React.useCallback(() => {
        applyLayout(cloneLayout(defaultLayout), { recordHistory: true });
    }, [applyLayout, defaultLayout]);

    const exportLayout = React.useCallback((): string => {
        return JSON.stringify(layoutRef.current, null, 2);
    }, []);

    const importLayout = React.useCallback(
        (
            json: string,
        ): { ok: true; layout: WorkspaceLayoutSchema } | { ok: false; error: string } => {
            if (typeof json !== "string") {
                return { ok: false, error: "Workspace layout JSON must be a string." };
            }
            const byteLength =
                typeof TextEncoder !== "undefined"
                    ? new TextEncoder().encode(json).length
                    : json.length * 3;
            if (byteLength > MAX_LAYOUT_JSON_BYTES) {
                return { ok: false, error: "Workspace layout JSON exceeds maximum allowed size." };
            }
            try {
                const parsed = JSON.parse(json) as unknown;
                const validated = parseAndMigrate(parsed);
                if (!validated) {
                    return { ok: false, error: "Invalid or incompatible workspace layout JSON." };
                }
                applyLayout(validated, { recordHistory: true });
                return { ok: true, layout: validated };
            } catch {
                return { ok: false, error: "Failed to parse workspace layout JSON." };
            }
        },
        [applyLayout, parseAndMigrate],
    );

    const savePreset = React.useCallback((name: string, id?: string): WorkspacePreset => {
        const trimmed = name.trim() || "Untitled preset";
        const presetId =
            id && isSafeId(id)
                ? id
                : `preset-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
        const nextPreset: WorkspacePreset = {
            id: presetId,
            name: trimmed,
            layout: cloneLayout(layoutRef.current),
        };
        setPresets((prev) => {
            const idx = prev.findIndex((p) => p.id === presetId);
            if (idx >= 0) {
                const updated = [...prev];
                updated[idx] = nextPreset;
                return updated;
            }
            return [...prev, nextPreset];
        });
        return nextPreset;
    }, []);

    const applyPreset = React.useCallback(
        (presetId: string): boolean => {
            const preset = presets.find((p) => p.id === presetId);
            if (!preset) return false;
            applyLayout(cloneLayout(preset.layout), { recordHistory: true });
            return true;
        },
        [applyLayout, presets],
    );

    const renamePreset = React.useCallback((presetId: string, nextName: string) => {
        const trimmed = nextName.trim();
        if (!trimmed) return;
        setPresets((prev) => prev.map((p) => (p.id === presetId ? { ...p, name: trimmed } : p)));
    }, []);

    const deletePreset = React.useCallback((presetId: string) => {
        setPresets((prev) => prev.filter((p) => p.id !== presetId));
    }, []);

    const undo = React.useCallback(() => {
        const currentPast = pastRef.current;
        if (currentPast.length === 0) return;
        const previous = cloneLayout(currentPast[currentPast.length - 1]!);
        const nextPast = currentPast.slice(0, -1);
        const nextFuture = [
            cloneLayout(layoutRef.current),
            ...futureRef.current.slice(0, maxHistory - 1),
        ];

        pastRef.current = nextPast;
        futureRef.current = nextFuture;
        layoutRef.current = previous;

        setPast(nextPast);
        setFuture(nextFuture);
        if (controlledLayout === undefined) {
            setUncontrolledLayout(previous);
        }
        onLayoutChange?.(previous);
    }, [controlledLayout, maxHistory, onLayoutChange]);

    const redo = React.useCallback(() => {
        const currentFuture = futureRef.current;
        if (currentFuture.length === 0) return;
        const next = cloneLayout(currentFuture[0]!);
        const nextFuture = currentFuture.slice(1);
        const nextPast = [
            ...pastRef.current.slice(-(maxHistory - 1)),
            cloneLayout(layoutRef.current),
        ];

        pastRef.current = nextPast;
        futureRef.current = nextFuture;
        layoutRef.current = next;

        setPast(nextPast);
        setFuture(nextFuture);
        if (controlledLayout === undefined) {
            setUncontrolledLayout(next);
        }
        onLayoutChange?.(next);
    }, [controlledLayout, maxHistory, onLayoutChange]);

    const getWorkspaceCommandItems = React.useCallback(
        (panels: WorkspaceCommandPanelMeta[] = []): CommandPaletteItem[] => {
            const items: CommandPaletteItem[] = [
                {
                    id: "workspace-reset",
                    label: "Reset workspace layout",
                    group: "Workspace",
                    keywords: ["reset", "default", "layout"],
                    onSelect: resetLayout,
                },
                {
                    id: "workspace-undo",
                    label: "Undo layout change",
                    group: "Workspace",
                    shortcut: "Undo",
                    disabled: past.length === 0,
                    onSelect: undo,
                },
                {
                    id: "workspace-redo",
                    label: "Redo layout change",
                    group: "Workspace",
                    shortcut: "Redo",
                    disabled: future.length === 0,
                    onSelect: redo,
                },
            ];

            for (const preset of presets) {
                items.push({
                    id: `workspace-preset-${preset.id}`,
                    label: `Switch preset: ${preset.name}`,
                    group: "Presets",
                    keywords: ["preset", "layout", preset.name],
                    onSelect: () => applyPreset(preset.id),
                });
            }

            for (const panel of panels) {
                items.push(
                    {
                        id: `workspace-panel-restore-${panel.id}`,
                        label: `Show panel: ${panel.title}`,
                        group: "Panels",
                        onSelect: () => restorePanel(panel.id),
                    },
                    {
                        id: `workspace-panel-float-${panel.id}`,
                        label: `Float panel: ${panel.title}`,
                        group: "Panels",
                        onSelect: () => floatPanel(panel.id),
                    },
                    {
                        id: `workspace-panel-dock-left-${panel.id}`,
                        label: `Dock left: ${panel.title}`,
                        group: "Panels",
                        onSelect: () => movePanel(panel.id, "left"),
                    },
                    {
                        id: `workspace-panel-dock-right-${panel.id}`,
                        label: `Dock right: ${panel.title}`,
                        group: "Panels",
                        onSelect: () => movePanel(panel.id, "right"),
                    },
                    {
                        id: `workspace-panel-dock-center-${panel.id}`,
                        label: `Dock center: ${panel.title}`,
                        group: "Panels",
                        onSelect: () => movePanel(panel.id, "center"),
                    },
                    {
                        id: `workspace-panel-dock-bottom-${panel.id}`,
                        label: `Dock bottom: ${panel.title}`,
                        group: "Panels",
                        onSelect: () => movePanel(panel.id, "bottom"),
                    },
                    {
                        id: `workspace-panel-maximize-${panel.id}`,
                        label: `Toggle maximize: ${panel.title}`,
                        group: "Panels",
                        onSelect: () => maximizePanel(panel.id),
                    },
                );
            }

            return items;
        },
        [
            applyPreset,
            floatPanel,
            future.length,
            maximizePanel,
            movePanel,
            past.length,
            presets,
            redo,
            resetLayout,
            restorePanel,
            undo,
        ],
    );

    return {
        layout,
        presets,
        canUndo: past.length > 0,
        canRedo: future.length > 0,
        movePanel,
        setActiveTab,
        floatPanel,
        updateFloatingPosition,
        updateFloatingSize,
        minimizePanel,
        maximizePanel,
        closePanel,
        restorePanel,
        setSplitSizes,
        resetLayout,
        exportLayout,
        importLayout,
        savePreset,
        applyPreset,
        renamePreset,
        deletePreset,
        undo,
        redo,
        getWorkspaceCommandItems,
    } as const;
}
