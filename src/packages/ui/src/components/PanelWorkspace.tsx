"use client";

import * as React from "react";
import {
    Command,
    Maximize2,
    Minimize2,
    Minus,
    PictureInPicture2,
    Redo2,
    RotateCcw,
    Save,
    Undo2,
    X,
} from "lucide-react";
import { cn } from "../utils/cn";
import { Button, IconButton } from "../primitives/Button";
import { SplitPane, SplitPanePanel } from "./SplitPane";
import { PanelFrame } from "./PanelFrame";
import { CommandPalette } from "./CommandPalette";
import {
    useWorkspaceLayout,
    type UseWorkspaceLayoutOptions,
    type WorkspaceLayoutSchema,
    type WorkspaceSlotId,
} from "../hooks/useWorkspaceLayout";

export interface WorkspacePanelDefinition {
    id: string;
    title: string;
    content: React.ReactNode;
    icon?: React.ReactNode;
    floatable?: boolean;
    maximizable?: boolean;
    minimizable?: boolean;
    closable?: boolean;
    resizable?: boolean;
}

export type WorkspaceController = ReturnType<typeof useWorkspaceLayout>;

export interface PanelWorkspaceProps extends Partial<UseWorkspaceLayoutOptions> {
    /** Definitions of all panels that can appear in the workspace. */
    panels: WorkspacePanelDefinition[];
    /** Optional externally managed controller returned by useWorkspaceLayout(). */
    workspace?: WorkspaceController;
    /** Show the built-in workspace toolbar (presets, undo/redo, reset, command palette). */
    showToolbar?: boolean;
    /** Show the floating dock tray for minimized and closed panels. */
    showDockTray?: boolean;
    /** Enable Ctrl/Cmd+K command palette shortcut for workspace actions. */
    enableCommandPalette?: boolean;
    /** Accessible label for the workspace region. */
    ariaLabel?: string;
    /** Extra className for the outer workspace container. */
    className?: string;
}

const SLOT_LABELS: Record<WorkspaceSlotId, string> = {
    left: "Left panel slot",
    center: "Center panel slot",
    right: "Right panel slot",
    bottom: "Bottom panel slot",
};

const DRAG_DATA_MIME = "application/x-wtasg-panel-id";

function getVisiblePanelIds(layout: WorkspaceLayoutSchema, slotId: WorkspaceSlotId): string[] {
    return layout.slots[slotId].filter(
        (id) => !layout.closed.includes(id) && !layout.minimized.includes(id),
    );
}

function mapHorizontalSizesToSchema(
    sizes: number[],
    previous: number[],
    columnCount: number,
    leftVisible: boolean,
): number[] {
    if (columnCount === 3) return sizes;
    if (leftVisible) {
        const preservedRight = (previous[2] ?? 0) > 0 ? (previous[2] ?? 22) : 22;
        const available = Math.max(10, 100 - preservedRight);
        const total = (sizes[0] ?? 22) + (sizes[1] ?? 78) || 100;
        const nextLeft = Math.round(((sizes[0] ?? 22) / total) * available * 100) / 100;
        const nextCenter = Math.round((available - nextLeft) * 100) / 100;
        return [nextLeft, nextCenter, preservedRight];
    }
    const preservedLeft = (previous[0] ?? 0) > 0 ? (previous[0] ?? 22) : 22;
    const available = Math.max(10, 100 - preservedLeft);
    const total = (sizes[0] ?? 78) + (sizes[1] ?? 22) || 100;
    const nextRight = Math.round(((sizes[1] ?? 22) / total) * available * 100) / 100;
    const nextCenter = Math.round((available - nextRight) * 100) / 100;
    return [preservedLeft, nextCenter, nextRight];
}

function getActiveHorizontalSizes(
    stored: number[],
    leftVisible: boolean,
    rightVisible: boolean,
): number[] {
    const safeLeft = (stored[0] ?? 0) > 0 ? (stored[0] ?? 22) : 22;
    const safeCenter = (stored[1] ?? 0) > 0 ? (stored[1] ?? 56) : 56;
    const safeRight = (stored[2] ?? 0) > 0 ? (stored[2] ?? 22) : 22;
    if (leftVisible && rightVisible) return [safeLeft, safeCenter, safeRight];
    if (leftVisible) return [safeLeft, safeCenter + safeRight];
    if (rightVisible) return [safeLeft + safeCenter, safeRight];
    return [100];
}

/**
 * Declarative multi-slot workspace layout engine composing SplitPane, PanelFrame,
 * tabbed slots, drag-and-drop reparenting, floating panels, undo/redo, presets,
 * keyboard window management, and optional CommandPalette integration.
 */
function PanelWorkspace({
    panels,
    workspace: externalWorkspace,
    defaultLayout,
    schemaVersion,
    migrate,
    persistenceKey,
    presetsPersistenceKey,
    defaultPresets,
    layout: controlledLayout,
    onLayoutChange,
    maxHistory,
    showToolbar = true,
    showDockTray = true,
    enableCommandPalette = true,
    ariaLabel = "Workspace",
    className,
}: PanelWorkspaceProps) {
    const fallbackLayout = React.useMemo<WorkspaceLayoutSchema>(
        () =>
            defaultLayout ?? {
                version: 1,
                slots: {
                    left: [],
                    center: panels.map((panel) => panel.id),
                    right: [],
                    bottom: [],
                },
                activeTabs: {
                    left: undefined,
                    center: panels[0]?.id,
                    right: undefined,
                    bottom: undefined,
                },
                floating: {},
                minimized: [],
                closed: [],
                maximizedId: null,
                horizontalSizes: [22, 56, 22],
                verticalSizes: [72, 28],
            },
        [defaultLayout, panels],
    );

    const internalWorkspace = useWorkspaceLayout({
        defaultLayout: fallbackLayout,
        schemaVersion,
        migrate,
        // Disable internal persistence & callbacks when an external controller is supplied.
        persistenceKey: externalWorkspace ? undefined : persistenceKey,
        presetsPersistenceKey: externalWorkspace ? undefined : presetsPersistenceKey,
        defaultPresets,
        layout: externalWorkspace ? undefined : controlledLayout,
        onLayoutChange: externalWorkspace ? undefined : onLayoutChange,
        maxHistory,
    });

    const workspace = externalWorkspace ?? internalWorkspace;
    const { layout, maximizePanel, getWorkspaceCommandItems } = workspace;
    const instanceId = React.useId();

    const panelById = React.useMemo(() => {
        const map = new Map<string, WorkspacePanelDefinition>();
        for (const panel of panels) {
            map.set(panel.id, panel);
        }
        return map;
    }, [panels]);

    const [dragOverSlot, setDragOverSlot] = React.useState<WorkspaceSlotId | null>(null);
    const [draggingPanelId, setDraggingPanelId] = React.useState<string | null>(null);
    const [commandOpen, setCommandOpen] = React.useState(false);
    const [presetName, setPresetName] = React.useState("");
    const [showPresetInput, setShowPresetInput] = React.useState(false);
    const [announcement, setAnnouncement] = React.useState("");
    const workspaceRef = React.useRef<HTMLDivElement | null>(null);

    const announce = React.useCallback((message: string) => {
        setAnnouncement(message);
    }, []);

    // Keyboard shortcuts: Cmd/Ctrl+K command palette, Escape exits maximize, Alt+[/] cycles panels.
    React.useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            if (
                enableCommandPalette &&
                (event.metaKey || event.ctrlKey) &&
                event.key.toLowerCase() === "k"
            ) {
                event.preventDefault();
                setCommandOpen((open) => !open);
                return;
            }
            if (event.key === "Escape" && layout.maximizedId) {
                event.preventDefault();
                maximizePanel(layout.maximizedId);
                announce("Restored maximized panel.");
                return;
            }
            if (event.altKey && (event.key === "[" || event.key === "]")) {
                const container = workspaceRef.current;
                if (!container) return;
                const tabs = Array.from(
                    container.querySelectorAll<HTMLButtonElement>('[role="tab"]'),
                );
                if (tabs.length === 0) return;
                const activeIndex = tabs.findIndex((tab) => tab === document.activeElement);
                const dir = event.key === "]" ? 1 : -1;
                const nextIndex =
                    activeIndex === -1 ? 0 : (activeIndex + dir + tabs.length) % tabs.length;
                event.preventDefault();
                tabs[nextIndex]?.focus();
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [announce, enableCommandPalette, layout.maximizedId, maximizePanel]);

    const commandItems = React.useMemo(
        () =>
            getWorkspaceCommandItems(panels.map((panel) => ({ id: panel.id, title: panel.title }))),
        [getWorkspaceCommandItems, panels],
    );

    const handleDragStart = (event: React.DragEvent<HTMLElement>, panelId: string) => {
        setDraggingPanelId(panelId);
        event.dataTransfer.setData(DRAG_DATA_MIME, panelId);
        event.dataTransfer.setData("text/plain", panelId);
        event.dataTransfer.effectAllowed = "move";
    };

    const handleDragOver = (event: React.DragEvent<HTMLElement>, slotId: WorkspaceSlotId) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = "move";
        if (dragOverSlot !== slotId) {
            setDragOverSlot(slotId);
        }
    };

    const handleDrop = (event: React.DragEvent<HTMLElement>, slotId: WorkspaceSlotId) => {
        event.preventDefault();
        const droppedId =
            event.dataTransfer.getData(DRAG_DATA_MIME) ||
            event.dataTransfer.getData("text/plain") ||
            draggingPanelId;
        setDragOverSlot(null);
        setDraggingPanelId(null);
        if (droppedId && panelById.has(droppedId)) {
            workspace.movePanel(droppedId, slotId);
        }
    };

    const handleDragEnd = () => {
        setDragOverSlot(null);
        setDraggingPanelId(null);
    };

    const renderSlot = (slotId: WorkspaceSlotId) => {
        const visibleIds = getVisiblePanelIds(layout, slotId).filter((id) => panelById.has(id));
        const activeId = visibleIds.includes(layout.activeTabs[slotId] ?? "")
            ? layout.activeTabs[slotId]
            : visibleIds[0];
        const activePanel = activeId ? panelById.get(activeId) : undefined;
        const isDropTarget = dragOverSlot === slotId;

        return (
            <section
                aria-label={SLOT_LABELS[slotId]}
                data-workspace-slot={slotId}
                data-drop-target={isDropTarget ? "true" : undefined}
                onDragOver={(event) => handleDragOver(event, slotId)}
                onDragLeave={() => {
                    if (dragOverSlot === slotId) setDragOverSlot(null);
                }}
                onDrop={(event) => handleDrop(event, slotId)}
                className={cn(
                    "flex h-full min-h-0 min-w-0 flex-col overflow-hidden rounded-lg border border-[var(--ui-color-neutral-200)] bg-white dark:border-[var(--ui-color-neutral-800)] dark:bg-[var(--ui-color-neutral-900)]",
                    isDropTarget && "ring-2 ring-primary-500 ring-inset",
                )}
            >
                <div className="flex min-h-9 shrink-0 items-center justify-between gap-2 border-b border-[var(--ui-color-neutral-200)] bg-[var(--ui-color-neutral-50)] px-2 dark:border-[var(--ui-color-neutral-800)] dark:bg-[var(--ui-color-neutral-950)]">
                    <div
                        role="tablist"
                        aria-label={`${SLOT_LABELS[slotId]} tabs`}
                        className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto py-1"
                    >
                        {visibleIds.map((panelId, index) => {
                            const panel = panelById.get(panelId);
                            if (!panel) return null;
                            const isSelected = panelId === activeId;
                            const tabId = `${instanceId}-tab-${slotId}-${panelId}`;
                            const panelDomId = `${instanceId}-panel-${slotId}-${panelId}`;
                            return (
                                <button
                                    key={panelId}
                                    type="button"
                                    role="tab"
                                    id={tabId}
                                    aria-selected={isSelected}
                                    aria-controls={isSelected ? panelDomId : undefined}
                                    tabIndex={isSelected ? 0 : -1}
                                    draggable
                                    onDragStart={(event) => handleDragStart(event, panelId)}
                                    onDragEnd={handleDragEnd}
                                    onClick={() => workspace.setActiveTab(slotId, panelId)}
                                    onKeyDown={(event) => {
                                        const isRtl =
                                            typeof window !== "undefined" &&
                                            workspaceRef.current !== null &&
                                            window.getComputedStyle(workspaceRef.current)
                                                .direction === "rtl";
                                        const nextKey = isRtl ? "ArrowLeft" : "ArrowRight";
                                        const prevKey = isRtl ? "ArrowRight" : "ArrowLeft";
                                        let nextId: string | undefined;
                                        if (event.key === nextKey) {
                                            nextId = visibleIds[(index + 1) % visibleIds.length];
                                        } else if (event.key === prevKey) {
                                            nextId =
                                                visibleIds[
                                                    (index - 1 + visibleIds.length) %
                                                        visibleIds.length
                                                ];
                                        } else if (event.key === "Home") {
                                            nextId = visibleIds[0];
                                        } else if (event.key === "End") {
                                            nextId = visibleIds[visibleIds.length - 1];
                                        }
                                        if (nextId) {
                                            event.preventDefault();
                                            workspace.setActiveTab(slotId, nextId);
                                            document
                                                .getElementById(
                                                    `${instanceId}-tab-${slotId}-${nextId}`,
                                                )
                                                ?.focus();
                                        }
                                    }}
                                    className={cn(
                                        "inline-flex shrink-0 cursor-grab items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium transition active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500",
                                        isSelected
                                            ? "bg-white text-[var(--ui-color-neutral-900)] shadow-subtle dark:bg-[var(--ui-color-neutral-800)] dark:text-[var(--ui-color-neutral-100)]"
                                            : "text-[var(--ui-color-neutral-600)] hover:bg-[var(--ui-color-neutral-200)]/60 hover:text-[var(--ui-color-neutral-900)] dark:text-[var(--ui-color-neutral-400)] dark:hover:bg-[var(--ui-color-neutral-800)]/60 dark:hover:text-[var(--ui-color-neutral-100)]",
                                    )}
                                >
                                    {panel.icon ? (
                                        <span aria-hidden="true" className="shrink-0">
                                            {panel.icon}
                                        </span>
                                    ) : null}
                                    <span className="truncate">{panel.title}</span>
                                </button>
                            );
                        })}
                    </div>
                    {activePanel && (
                        <div className="flex shrink-0 items-center gap-0.5">
                            {(activePanel.floatable ?? true) && (
                                <IconButton
                                    ariaLabel={`Float ${activePanel.title}`}
                                    size="xs"
                                    priority="ghost"
                                    icon={<PictureInPicture2 className="h-3.5 w-3.5" />}
                                    onClick={() => workspace.floatPanel(activePanel.id)}
                                />
                            )}
                            {(activePanel.minimizable ?? true) && (
                                <IconButton
                                    ariaLabel={`Minimize ${activePanel.title}`}
                                    size="xs"
                                    priority="ghost"
                                    icon={<Minus className="h-3.5 w-3.5" />}
                                    onClick={() => workspace.minimizePanel(activePanel.id)}
                                />
                            )}
                            {(activePanel.maximizable ?? true) && (
                                <IconButton
                                    ariaLabel={
                                        layout.maximizedId === activePanel.id
                                            ? `Restore ${activePanel.title}`
                                            : `Maximize ${activePanel.title}`
                                    }
                                    size="xs"
                                    priority="ghost"
                                    icon={
                                        layout.maximizedId === activePanel.id ? (
                                            <Minimize2 className="h-3.5 w-3.5" />
                                        ) : (
                                            <Maximize2 className="h-3.5 w-3.5" />
                                        )
                                    }
                                    onClick={() => workspace.maximizePanel(activePanel.id)}
                                />
                            )}
                            {(activePanel.closable ?? true) && (
                                <IconButton
                                    ariaLabel={`Close ${activePanel.title}`}
                                    size="xs"
                                    priority="ghost"
                                    icon={<X className="h-3.5 w-3.5" />}
                                    onClick={() => workspace.closePanel(activePanel.id)}
                                />
                            )}
                        </div>
                    )}
                </div>

                {activePanel ? (
                    <div
                        role="tabpanel"
                        id={`${instanceId}-panel-${slotId}-${activePanel.id}`}
                        aria-labelledby={`${instanceId}-tab-${slotId}-${activePanel.id}`}
                        className="min-h-0 flex-1 overflow-auto p-3"
                    >
                        {activePanel.content}
                    </div>
                ) : (
                    <div className="flex min-h-0 flex-1 items-center justify-center p-4 text-xs text-[var(--ui-color-neutral-500)]">
                        Drag a panel here
                    </div>
                )}
            </section>
        );
    };

    const leftVisible = getVisiblePanelIds(layout, "left").some((id) => panelById.has(id));
    const rightVisible = getVisiblePanelIds(layout, "right").some((id) => panelById.has(id));
    const bottomVisible = getVisiblePanelIds(layout, "bottom").some((id) => panelById.has(id));

    const centerContent = bottomVisible ? (
        <SplitPane
            orientation="vertical"
            sizes={layout.verticalSizes}
            onSizesChange={(sizes) => workspace.setSplitSizes("vertical", sizes, false)}
            onResizeEnd={(sizes) => workspace.setSplitSizes("vertical", sizes, true)}
            handleAriaLabel="Resize vertical workspace pane"
            className="gap-1"
        >
            <SplitPanePanel id="center" minSize={25}>
                {renderSlot("center")}
            </SplitPanePanel>
            <SplitPanePanel id="bottom" minSize={12}>
                {renderSlot("bottom")}
            </SplitPanePanel>
        </SplitPane>
    ) : (
        renderSlot("center")
    );

    const horizontalColumns: { id: WorkspaceSlotId; node: React.ReactNode; minSize: number }[] = [];
    if (leftVisible) {
        horizontalColumns.push({ id: "left", node: renderSlot("left"), minSize: 12 });
    }
    horizontalColumns.push({ id: "center", node: centerContent, minSize: 25 });
    if (rightVisible) {
        horizontalColumns.push({ id: "right", node: renderSlot("right"), minSize: 12 });
    }

    const activeHorizontalSizes = getActiveHorizontalSizes(
        layout.horizontalSizes,
        leftVisible,
        rightVisible,
    );

    const maximizedPanel = layout.maximizedId ? panelById.get(layout.maximizedId) : undefined;
    const dockItems = [...layout.minimized, ...layout.closed].filter(
        (id, idx, arr) => arr.indexOf(id) === idx && panelById.has(id),
    );
    const floatingEntries = Object.entries(layout.floating).filter(
        ([id]) =>
            panelById.has(id) &&
            !layout.minimized.includes(id) &&
            !layout.closed.includes(id) &&
            layout.maximizedId !== id,
    );

    return (
        <div
            ref={workspaceRef}
            role="region"
            aria-label={ariaLabel}
            data-panel-workspace=""
            className={cn("relative flex h-full min-h-[24rem] w-full flex-col gap-2", className)}
        >
            {showToolbar && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--ui-color-neutral-200)] bg-[var(--ui-color-neutral-50)] px-3 py-1.5 dark:border-[var(--ui-color-neutral-800)] dark:bg-[var(--ui-color-neutral-950)]">
                    <div className="flex flex-wrap items-center gap-1.5">
                        {workspace.presets.map((preset) => (
                            <Button
                                key={preset.id}
                                size="xs"
                                priority="tertiary"
                                onClick={() => workspace.applyPreset(preset.id)}
                            >
                                {preset.name}
                            </Button>
                        ))}
                        {showPresetInput ? (
                            <form
                                className="flex items-center gap-1"
                                onSubmit={(event) => {
                                    event.preventDefault();
                                    if (presetName.trim()) {
                                        workspace.savePreset(presetName);
                                        setPresetName("");
                                        setShowPresetInput(false);
                                    }
                                }}
                            >
                                <input
                                    type="text"
                                    value={presetName}
                                    onChange={(event) => setPresetName(event.target.value)}
                                    placeholder="Preset name"
                                    aria-label="New preset name"
                                    className="h-7 rounded-md border border-[var(--ui-color-neutral-300)] bg-white px-2 text-xs text-[var(--ui-color-neutral-900)] focus:outline-none focus:ring-2 focus:ring-primary-500 dark:border-[var(--ui-color-neutral-700)] dark:bg-[var(--ui-color-neutral-900)] dark:text-[var(--ui-color-neutral-100)]"
                                />
                                <Button type="submit" size="xs" priority="primary">
                                    Save
                                </Button>
                                <Button
                                    type="button"
                                    size="xs"
                                    priority="ghost"
                                    onClick={() => {
                                        setShowPresetInput(false);
                                        setPresetName("");
                                    }}
                                >
                                    Cancel
                                </Button>
                            </form>
                        ) : (
                            <Button
                                size="xs"
                                priority="ghost"
                                onClick={() => setShowPresetInput(true)}
                            >
                                <Save aria-hidden="true" className="me-1 h-3.5 w-3.5" />
                                Save preset
                            </Button>
                        )}
                    </div>
                    <div className="flex items-center gap-1">
                        <IconButton
                            ariaLabel="Undo layout change"
                            size="xs"
                            priority="ghost"
                            disabled={!workspace.canUndo}
                            icon={<Undo2 className="h-3.5 w-3.5" />}
                            onClick={workspace.undo}
                        />
                        <IconButton
                            ariaLabel="Redo layout change"
                            size="xs"
                            priority="ghost"
                            disabled={!workspace.canRedo}
                            icon={<Redo2 className="h-3.5 w-3.5" />}
                            onClick={workspace.redo}
                        />
                        <Button size="xs" priority="ghost" onClick={workspace.resetLayout}>
                            <RotateCcw aria-hidden="true" className="me-1 h-3.5 w-3.5" />
                            Reset
                        </Button>
                        {enableCommandPalette && (
                            <Button
                                size="xs"
                                priority="secondary"
                                onClick={() => setCommandOpen(true)}
                            >
                                <Command aria-hidden="true" className="me-1 h-3.5 w-3.5" />
                                Commands
                            </Button>
                        )}
                    </div>
                </div>
            )}

            <div className="relative min-h-0 flex-1">
                {maximizedPanel ? (
                    <section
                        aria-label={maximizedPanel.title}
                        data-workspace-maximized={maximizedPanel.id}
                        className="flex h-full min-h-0 flex-col overflow-hidden rounded-lg border border-primary-300 bg-white dark:border-primary-700 dark:bg-[var(--ui-color-neutral-900)]"
                    >
                        <div className="flex min-h-9 items-center justify-between border-b border-[var(--ui-color-neutral-200)] bg-[var(--ui-color-neutral-50)] px-3 dark:border-[var(--ui-color-neutral-800)] dark:bg-[var(--ui-color-neutral-950)]">
                            <span className="text-xs font-semibold text-[var(--ui-color-neutral-900)] dark:text-[var(--ui-color-neutral-100)]">
                                {maximizedPanel.title}
                            </span>
                            <IconButton
                                ariaLabel={`Restore ${maximizedPanel.title}`}
                                size="xs"
                                priority="ghost"
                                icon={<Minimize2 className="h-3.5 w-3.5" />}
                                onClick={() => workspace.maximizePanel(maximizedPanel.id)}
                            />
                        </div>
                        <div className="min-h-0 flex-1 overflow-auto p-3">
                            {maximizedPanel.content}
                        </div>
                    </section>
                ) : horizontalColumns.length > 1 ? (
                    <SplitPane
                        orientation="horizontal"
                        sizes={activeHorizontalSizes}
                        onSizesChange={(sizes) => {
                            workspace.setSplitSizes(
                                "horizontal",
                                mapHorizontalSizesToSchema(
                                    sizes,
                                    layout.horizontalSizes,
                                    horizontalColumns.length,
                                    leftVisible,
                                ),
                                false,
                            );
                        }}
                        onResizeEnd={(sizes) => {
                            workspace.setSplitSizes(
                                "horizontal",
                                mapHorizontalSizesToSchema(
                                    sizes,
                                    layout.horizontalSizes,
                                    horizontalColumns.length,
                                    leftVisible,
                                ),
                                true,
                            );
                        }}
                        handleAriaLabel="Resize horizontal workspace pane"
                        className="gap-1"
                    >
                        {horizontalColumns.map((col) => (
                            <SplitPanePanel key={col.id} id={col.id} minSize={col.minSize}>
                                {col.node}
                            </SplitPanePanel>
                        ))}
                    </SplitPane>
                ) : (
                    horizontalColumns[0]?.node
                )}
                {draggingPanelId !== null && (!leftVisible || !rightVisible || !bottomVisible) && (
                    <div
                        data-workspace-empty-drops=""
                        className="pointer-events-none absolute inset-0 z-10 flex items-stretch justify-between p-1"
                    >
                        {!leftVisible ? (
                            <div
                                role="region"
                                aria-label="Drop into left slot"
                                data-workspace-drop-zone="left"
                                onDragOver={(event) => handleDragOver(event, "left")}
                                onDragLeave={() => {
                                    if (dragOverSlot === "left") setDragOverSlot(null);
                                }}
                                onDrop={(event) => handleDrop(event, "left")}
                                className={cn(
                                    "pointer-events-auto flex w-16 items-center justify-center rounded-md border-2 border-dashed border-primary-400 bg-primary-500/10 text-[10px] font-semibold uppercase text-primary-700 dark:text-primary-300",
                                    dragOverSlot === "left" &&
                                        "bg-primary-500/25 ring-2 ring-primary-500",
                                )}
                            >
                                Left
                            </div>
                        ) : (
                            <span />
                        )}
                        {!bottomVisible && (
                            <div
                                role="region"
                                aria-label="Drop into bottom slot"
                                data-workspace-drop-zone="bottom"
                                onDragOver={(event) => handleDragOver(event, "bottom")}
                                onDragLeave={() => {
                                    if (dragOverSlot === "bottom") setDragOverSlot(null);
                                }}
                                onDrop={(event) => handleDrop(event, "bottom")}
                                className={cn(
                                    "pointer-events-auto mt-auto flex h-10 w-40 items-center justify-center self-end rounded-md border-2 border-dashed border-primary-400 bg-primary-500/10 text-[10px] font-semibold uppercase text-primary-700 dark:text-primary-300",
                                    dragOverSlot === "bottom" &&
                                        "bg-primary-500/25 ring-2 ring-primary-500",
                                )}
                            >
                                Bottom
                            </div>
                        )}
                        {!rightVisible ? (
                            <div
                                role="region"
                                aria-label="Drop into right slot"
                                data-workspace-drop-zone="right"
                                onDragOver={(event) => handleDragOver(event, "right")}
                                onDragLeave={() => {
                                    if (dragOverSlot === "right") setDragOverSlot(null);
                                }}
                                onDrop={(event) => handleDrop(event, "right")}
                                className={cn(
                                    "pointer-events-auto flex w-16 items-center justify-center rounded-md border-2 border-dashed border-primary-400 bg-primary-500/10 text-[10px] font-semibold uppercase text-primary-700 dark:text-primary-300",
                                    dragOverSlot === "right" &&
                                        "bg-primary-500/25 ring-2 ring-primary-500",
                                )}
                            >
                                Right
                            </div>
                        ) : (
                            <span />
                        )}
                    </div>
                )}
            </div>

            {floatingEntries.map(([panelId, floatingState]) => {
                const panel = panelById.get(panelId);
                if (!panel) return null;
                return (
                    <PanelFrame
                        key={panelId}
                        title={panel.title}
                        floatable
                        resizable={panel.resizable ?? true}
                        minimizable={panel.minimizable ?? true}
                        maximizable={panel.maximizable ?? true}
                        closeable={panel.closable ?? true}
                        placement="floating"
                        defaultPosition={floatingState.position}
                        defaultSize={floatingState.size}
                        onPlacementChange={(nextPlacement) => {
                            if (nextPlacement === "normal") {
                                workspace.movePanel(panelId, "center");
                            } else if (nextPlacement === "left") {
                                workspace.movePanel(panelId, "left");
                            } else if (nextPlacement === "right") {
                                workspace.movePanel(panelId, "right");
                            }
                        }}
                        onMinimizedChange={(min) => {
                            if (min) workspace.minimizePanel(panelId);
                        }}
                        onMaximizedChange={(max) => {
                            if (max) workspace.maximizePanel(panelId);
                        }}
                        onClosedChange={(closed) => {
                            if (closed) workspace.closePanel(panelId);
                        }}
                        callbacks={{
                            onPanelMove: (pos) => workspace.updateFloatingPosition(panelId, pos),
                            onPanelResize: (size) => workspace.updateFloatingSize(panelId, size),
                        }}
                        className="w-80"
                    >
                        {panel.content}
                    </PanelFrame>
                );
            })}

            {showDockTray && dockItems.length > 0 && (
                <div
                    role="region"
                    aria-label="Workspace dock tray"
                    data-workspace-dock=""
                    className="flex flex-wrap items-center gap-1.5 rounded-lg border border-[var(--ui-color-neutral-200)] bg-[var(--ui-color-neutral-50)] px-2.5 py-1.5 dark:border-[var(--ui-color-neutral-800)] dark:bg-[var(--ui-color-neutral-950)]"
                >
                    <span className="me-1 text-[11px] font-semibold uppercase tracking-wide text-[var(--ui-color-neutral-500)]">
                        Dock
                    </span>
                    {dockItems.map((panelId) => {
                        const panel = panelById.get(panelId);
                        if (!panel) return null;
                        const status = layout.minimized.includes(panelId) ? "minimized" : "closed";
                        return (
                            <Button
                                key={panelId}
                                size="xs"
                                priority="secondary"
                                onClick={() => workspace.restorePanel(panelId)}
                            >
                                {panel.title}
                                <span className="ms-1 text-[10px] opacity-70">({status})</span>
                            </Button>
                        );
                    })}
                </div>
            )}

            {enableCommandPalette && (
                <CommandPalette
                    open={commandOpen}
                    onOpenChange={setCommandOpen}
                    items={commandItems}
                    title="Workspace commands"
                    placeholder="Run a workspace command..."
                />
            )}
            <div role="status" aria-live="polite" className="sr-only">
                {announcement}
            </div>
        </div>
    );
}

PanelWorkspace.displayName = "PanelWorkspace";

export { PanelWorkspace };
