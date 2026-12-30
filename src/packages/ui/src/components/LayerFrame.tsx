"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, Layers } from "lucide-react";
import { cn } from "../utils/cn";
import { IconButton } from "../primitives/Button";
import { computeLayerZIndex, useLayerState, type LayerStateOptions } from "../hooks/useLayerState";
import { PanelFrame, resolvePanelConfig, type PanelFrameConfig } from "./PanelFrame";
import { hasAnyPanelFlag } from "../hooks/usePanelState";

export interface LayerEntry {
    id: string;
    label: React.ReactNode;
    zIndex?: number;
}

interface LayerContextValue {
    layers: LayerEntry[];
    activeId: string | undefined;
    activeIndex: number;
    drawerOpen: boolean;
    baseZIndex: number;
    activeZIndex: number;
    drawerZIndex: number;
    inactivePointerEvents: "none" | "auto";
    drawerId: string;
    registerLayer: (entry: LayerEntry) => void;
    unregisterLayer: (id: string) => void;
    select: (idOrIndex: string | number) => void;
    next: () => void;
    prev: () => void;
    setDrawerOpen: (open: boolean) => void;
    toggleDrawer: () => void;
    canPrev: boolean;
    canNext: boolean;
}

const LayerContext = React.createContext<LayerContextValue | null>(null);

export function useLayerContext(): LayerContextValue {
    const ctx = React.useContext(LayerContext);
    if (!ctx) {
        throw new Error("Layer subcomponents must be used inside a <LayerFrame>.");
    }
    return ctx;
}

export interface LayerFrameProps extends LayerStateOptions {
    children: React.ReactNode;
    /** Optional title shown on the left side of the component top bar. */
    title?: React.ReactNode;
    /** Show or hide the component top bar (default: true). */
    showControls?: boolean;
    /** Starting z-index inside the isolated layer stack (default: 1). */
    baseZIndex?: number;
    /** Pointer events behavior for inactive layers (default: "none"). "auto" leaves inactive layers interactive and accessible. */
    inactivePointerEvents?: "none" | "auto";
    /** Optional PanelFrame integration. When enabled, layer controls mount in PanelFrame's unified top bar. */
    panel?: PanelFrameConfig | boolean;
    /** Extra className on the outer frame element. */
    className?: string;
    /** Extra className on the component top bar. */
    headerClassName?: string;
    /** Aria label for the layer region. */
    ariaLabel?: string;
}

/**
 * Component-scoped layered container with centered Previous, Drawer, and Next
 * controls in its top bar. Compatible with PanelFrame via the `panel` prop.
 *
 * Layer children are absolutely positioned and overlap, so the frame or stack
 * needs an explicit height (for example via `className="h-64"`).
 */
function LayerFrame({
    children,
    title,
    showControls = true,
    baseZIndex = 1,
    inactivePointerEvents = "none",
    panel,
    className,
    headerClassName,
    ariaLabel,
    activeId,
    defaultActiveId,
    onActiveIdChange,
    drawerOpen,
    defaultDrawerOpen,
    onDrawerOpenChange,
    loop = true,
    persistenceKey,
    callbacks,
}: LayerFrameProps) {
    const [layers, setLayers] = React.useState<LayerEntry[]>([]);
    const drawerId = React.useId();

    const registerLayer = React.useCallback((entry: LayerEntry) => {
        setLayers((prev) => {
            const idx = prev.findIndex((item) => item.id === entry.id);
            if (idx === -1) {
                return [...prev, entry];
            }
            const existing = prev[idx];
            if (existing && existing.label === entry.label && existing.zIndex === entry.zIndex) {
                return prev;
            }
            const copy = prev.slice();
            copy[idx] = entry;
            return copy;
        });
    }, []);

    const unregisterLayer = React.useCallback((id: string) => {
        setLayers((prev) => {
            if (!prev.some((item) => item.id === id)) return prev;
            return prev.filter((item) => item.id !== id);
        });
    }, []);

    const layerIds = React.useMemo(() => layers.map((l) => l.id), [layers]);

    const state = useLayerState(layerIds, {
        activeId,
        defaultActiveId,
        onActiveIdChange,
        drawerOpen,
        defaultDrawerOpen,
        onDrawerOpenChange,
        loop,
        persistenceKey,
        callbacks,
    });

    const previousFocusRef = React.useRef<HTMLElement | null>(null);

    const maxInactiveZIndex = React.useMemo(() => {
        let max = Number.NEGATIVE_INFINITY;
        layers.forEach((layer, index) => {
            if (layer.id === state.activeId) return;
            max = Math.max(max, layer.zIndex ?? baseZIndex + index);
        });
        return max;
    }, [baseZIndex, layers, state.activeId]);

    const activeZIndex = React.useMemo(
        () =>
            computeLayerZIndex(
                state.activeIndex,
                state.activeIndex,
                layers.length,
                baseZIndex,
                Number.isFinite(maxInactiveZIndex) ? maxInactiveZIndex : undefined,
            ),
        [baseZIndex, layers.length, maxInactiveZIndex, state.activeIndex],
    );
    const drawerZIndex = Math.max(
        baseZIndex + layers.length + 10,
        activeZIndex + 10,
        Number.isFinite(maxInactiveZIndex) ? maxInactiveZIndex + 10 : Number.NEGATIVE_INFINITY,
    );

    const panelConfig = resolvePanelConfig(panel);
    const usePanel = Boolean(panelConfig && hasAnyPanelFlag(panelConfig));

    // Close the drawer with Escape before it can reach an enclosing PanelFrame.
    React.useEffect(() => {
        if (!state.drawerOpen || typeof document === "undefined") return;
        const onDocumentKeyDown = (event: KeyboardEvent) => {
            if (event.key !== "Escape") return;
            event.preventDefault();
            event.stopPropagation();
            state.setDrawerOpen(false);
        };
        document.addEventListener("keydown", onDocumentKeyDown, true);
        return () => document.removeEventListener("keydown", onDocumentKeyDown, true);
    }, [state.drawerOpen, state.setDrawerOpen]);

    // Move focus into the drawer while open and restore it when closed.
    React.useEffect(() => {
        if (typeof document === "undefined") return;
        if (state.drawerOpen) {
            previousFocusRef.current =
                document.activeElement instanceof HTMLElement ? document.activeElement : null;
            const drawer = document.getElementById(drawerId);
            const focusTarget =
                drawer?.querySelector<HTMLElement>('[aria-current="true"]') ??
                drawer?.querySelector<HTMLElement>("button") ??
                drawer;
            focusTarget?.focus();
            return;
        }
        const previousFocus = previousFocusRef.current;
        previousFocusRef.current = null;
        if (previousFocus?.isConnected) {
            previousFocus.focus();
        }
    }, [drawerId, state.drawerOpen]);

    const handleKeyDown = React.useCallback(
        (event: React.KeyboardEvent<HTMLElement>) => {
            if (event.defaultPrevented) return;
            if (event.altKey || event.ctrlKey || event.metaKey) return;
            const targetNode = event.target;
            const target = targetNode instanceof HTMLElement ? targetNode : null;
            if (
                target?.tagName === "INPUT" ||
                target?.tagName === "TEXTAREA" ||
                target?.tagName === "SELECT" ||
                target?.isContentEditable
            ) {
                return;
            }
            const isToolbarHandler = event.currentTarget.hasAttribute("data-layer-toolbar");
            const isToolbarTarget =
                targetNode instanceof Element &&
                targetNode.closest("[data-layer-toolbar]") !== null;
            if (!isToolbarHandler && targetNode !== event.currentTarget && !isToolbarTarget) {
                return;
            }
            if (event.key === "ArrowLeft") {
                event.preventDefault();
                state.prev();
            } else if (event.key === "ArrowRight") {
                event.preventDefault();
                state.next();
            }
        },
        [state],
    );

    const contextValue = React.useMemo<LayerContextValue>(
        () => ({
            layers,
            activeId: state.activeId,
            activeIndex: state.activeIndex,
            drawerOpen: state.drawerOpen,
            baseZIndex,
            activeZIndex,
            drawerZIndex,
            inactivePointerEvents,
            drawerId,
            registerLayer,
            unregisterLayer,
            select: state.select,
            next: state.next,
            prev: state.prev,
            setDrawerOpen: state.setDrawerOpen,
            toggleDrawer: state.toggleDrawer,
            canPrev: state.canPrev,
            canNext: state.canNext,
        }),
        [
            layers,
            state.activeId,
            state.activeIndex,
            state.drawerOpen,
            state.select,
            state.next,
            state.prev,
            state.setDrawerOpen,
            state.toggleDrawer,
            state.canPrev,
            state.canNext,
            baseZIndex,
            activeZIndex,
            drawerZIndex,
            inactivePointerEvents,
            drawerId,
            registerLayer,
            unregisterLayer,
        ],
    );

    const controlsElement = (
        <div
            role="toolbar"
            data-layer-toolbar=""
            aria-label={
                typeof title === "string" && title.trim()
                    ? `${title} layer controls`
                    : "Layer controls"
            }
            onKeyDown={usePanel ? handleKeyDown : undefined}
            className="flex items-center justify-center gap-0.5"
        >
            <IconButton
                type="button"
                size="sm"
                priority="ghost"
                ariaLabel="Previous layer"
                disabled={!state.canPrev}
                onClick={state.prev}
                icon={<ChevronLeft className="h-3.5 w-3.5" />}
            />
            <IconButton
                type="button"
                size="sm"
                priority="ghost"
                ariaLabel="Toggle layer drawer"
                aria-expanded={state.drawerOpen}
                aria-controls={drawerId}
                aria-pressed={state.drawerOpen}
                onClick={state.toggleDrawer}
                icon={<Layers className="h-3.5 w-3.5" />}
            />
            <IconButton
                type="button"
                size="sm"
                priority="ghost"
                ariaLabel="Next layer"
                disabled={!state.canNext}
                onClick={state.next}
                icon={<ChevronRight className="h-3.5 w-3.5" />}
            />
        </div>
    );

    const resolvedAriaLabel =
        ariaLabel ?? (typeof title === "string" && title.trim() ? title : "Layered container");

    if (usePanel && panelConfig) {
        return (
            <LayerContext.Provider value={contextValue}>
                <PanelFrame
                    {...panelConfig}
                    title={panelConfig.title ?? title}
                    headerCenter={showControls ? controlsElement : undefined}
                    headerClassName={cn(headerClassName, panelConfig.headerClassName)}
                    frameClassName={cn(className, panelConfig.frameClassName)}
                >
                    <div
                        role="region"
                        aria-label={resolvedAriaLabel}
                        data-layer-frame=""
                        onKeyDown={handleKeyDown}
                        className="flex h-full min-h-0 flex-1 flex-col"
                    >
                        {children}
                    </div>
                </PanelFrame>
            </LayerContext.Provider>
        );
    }

    return (
        <LayerContext.Provider value={contextValue}>
            <div
                role="region"
                aria-label={resolvedAriaLabel}
                data-layer-frame=""
                onKeyDown={handleKeyDown}
                className={cn(
                    "flex flex-col rounded-lg border border-[var(--ui-color-neutral-200)] bg-white text-[var(--ui-color-neutral-900)] shadow-soft dark:border-[var(--ui-color-neutral-800)] dark:bg-[var(--ui-color-neutral-900)] dark:text-[var(--ui-color-neutral-100)]",
                    className,
                )}
            >
                {showControls ? (
                    <div
                        data-layer-header=""
                        className={cn(
                            "grid grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-[var(--ui-color-neutral-200)] px-3 py-1.5 dark:border-[var(--ui-color-neutral-800)]",
                            headerClassName,
                        )}
                    >
                        <div className="min-w-0 truncate text-xs font-medium text-[var(--ui-color-neutral-600)] dark:text-[var(--ui-color-neutral-300)]">
                            {title}
                        </div>
                        {controlsElement}
                        <div aria-hidden="true" />
                    </div>
                ) : null}
                {children}
            </div>
        </LayerContext.Provider>
    );
}
LayerFrame.displayName = "LayerFrame";

export interface LayerStackProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
}

/**
 * Isolated stacking context container where LayerItem subcontainers overlap
 * and are ordered via z-index. Also renders the LayerDrawer overlay when open.
 * Requires an explicit height on this stack or its LayerFrame parent.
 */
function LayerStack({ children, className, style, ...props }: LayerStackProps) {
    const ctx = useLayerContext();
    const drawerZIndex = ctx.drawerZIndex;

    return (
        <div
            data-layer-stack=""
            style={{ isolation: "isolate", ...style }}
            className={cn("relative min-h-0 flex-1 overflow-hidden", className)}
            {...props}
        >
            {children}
            {ctx.drawerOpen ? (
                <div
                    id={ctx.drawerId}
                    role="region"
                    aria-label="Layer list"
                    tabIndex={-1}
                    data-layer-drawer=""
                    style={{ zIndex: drawerZIndex }}
                    className="absolute inset-x-0 top-0 max-h-full overflow-y-auto border-b border-[var(--ui-color-neutral-200)] bg-white/95 p-2 shadow-medium outline-none backdrop-blur-sm dark:border-[var(--ui-color-neutral-800)] dark:bg-[var(--ui-color-neutral-900)]/95"
                >
                    <ul className="flex flex-col gap-1">
                        {ctx.layers.map((layer, index) => {
                            const isActive = layer.id === ctx.activeId;
                            const zIndex = isActive
                                ? ctx.activeZIndex
                                : layer.zIndex !== undefined
                                  ? layer.zIndex
                                  : computeLayerZIndex(
                                        index,
                                        ctx.activeIndex,
                                        ctx.layers.length,
                                        ctx.baseZIndex,
                                    );
                            return (
                                <li key={layer.id}>
                                    <button
                                        type="button"
                                        aria-current={isActive ? "true" : undefined}
                                        onClick={() => ctx.select(layer.id)}
                                        className={cn(
                                            "flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left text-xs transition-colors",
                                            isActive
                                                ? "bg-[var(--ui-color-neutral-900)] text-white dark:bg-[var(--ui-color-neutral-100)] dark:text-[var(--ui-color-neutral-900)]"
                                                : "text-[var(--ui-color-neutral-700)] hover:bg-[var(--ui-color-neutral-100)] dark:text-[var(--ui-color-neutral-300)] dark:hover:bg-[var(--ui-color-neutral-800)]",
                                        )}
                                    >
                                        <span className="truncate">{layer.label}</span>
                                        <span className="ml-2 shrink-0 font-mono text-[10px] opacity-75">
                                            z:{zIndex}
                                        </span>
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            ) : null}
        </div>
    );
}
LayerStack.displayName = "LayerStack";

export interface LayerItemProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Unique identifier for this layer. */
    layerId: string;
    /** Label displayed in the LayerDrawer. */
    label: React.ReactNode;
    /** Optional base z-index override when inactive. */
    zIndex?: number;
    children: React.ReactNode;
}

/**
 * A single layered subcontainer positioned inside a LayerStack.
 */
function LayerItem({
    layerId,
    label,
    zIndex: customZIndex,
    children,
    className,
    style,
    ...props
}: LayerItemProps) {
    const {
        layers,
        activeId,
        activeIndex,
        activeZIndex,
        baseZIndex,
        inactivePointerEvents,
        registerLayer,
        unregisterLayer,
    } = useLayerContext();

    React.useEffect(() => {
        registerLayer({ id: layerId, label, zIndex: customZIndex });
    }, [customZIndex, label, layerId, registerLayer]);

    React.useEffect(() => {
        return () => {
            unregisterLayer(layerId);
        };
    }, [layerId, unregisterLayer]);

    const index = layers.findIndex((item) => item.id === layerId);
    const isPending = layers.length === 0;
    const isActive = activeId === layerId;
    const isInactive = !isPending && !isActive;
    const blockInactiveInteraction = isInactive && inactivePointerEvents === "none";
    const itemRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        const node = itemRef.current;
        if (!node) return;
        if (blockInactiveInteraction) {
            node.setAttribute("inert", "");
        } else {
            node.removeAttribute("inert");
        }
    }, [blockInactiveInteraction]);

    let computedZIndex: number;
    if (isActive) {
        computedZIndex = activeZIndex;
    } else if (customZIndex !== undefined) {
        computedZIndex = customZIndex;
    } else if (isPending) {
        computedZIndex = baseZIndex;
    } else {
        computedZIndex = computeLayerZIndex(
            index === -1 ? 0 : index,
            activeIndex,
            layers.length,
            baseZIndex,
        );
    }

    return (
        <div
            ref={itemRef}
            data-layer-id={layerId}
            data-layer-index={index >= 0 ? index : 0}
            data-layer-active={isActive ? "true" : "false"}
            data-layer-z-index={computedZIndex}
            aria-hidden={blockInactiveInteraction ? true : undefined}
            style={{ ...style, zIndex: computedZIndex }}
            className={cn(
                "absolute inset-0 h-full w-full overflow-auto",
                blockInactiveInteraction && "pointer-events-none",
                className,
            )}
            {...props}
        >
            {children}
        </div>
    );
}
LayerItem.displayName = "LayerItem";

export { LayerFrame, LayerStack, LayerItem };
