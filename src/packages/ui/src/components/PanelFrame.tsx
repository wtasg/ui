"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { cva } from "class-variance-authority";
import {
    ChevronDown,
    Maximize2,
    Minimize2,
    Minus,
    PanelLeft,
    PanelRight,
    PictureInPicture2,
    X,
} from "lucide-react";
import { cn } from "../utils/cn";
import { IconButton } from "../primitives/Button";
import { useThemePortalContainer } from "../theming/PortalContainer";
import { usePanelDock } from "./PanelDock";
import {
    clampPanelPosition,
    hasAnyPanelFlag,
    usePanelState,
    type PanelCallbacks,
    type PanelEventName,
    type PanelRestoreSource,
    type PanelStateOptions,
} from "../hooks/usePanelState";

const LazyPanelErrorToast = React.lazy(async () => {
    const mod = await import("./Toast");
    function PanelErrorToast({
        id,
        title,
        message,
        onClose,
    }: {
        id: number;
        title: string;
        message: string;
        onClose: () => void;
    }) {
        return (
            <mod.ToastProvider swipeDirection="right">
                <mod.Toast
                    key={id}
                    variant="destructive"
                    open
                    onOpenChange={(open) => {
                        if (!open) onClose();
                    }}
                >
                    <div className="grid gap-1">
                        <mod.ToastTitle>{title}</mod.ToastTitle>
                        <mod.ToastDescription>{message}</mod.ToastDescription>
                    </div>
                    <mod.ToastClose />
                </mod.Toast>
                <mod.ToastViewport />
            </mod.ToastProvider>
        );
    }
    return { default: PanelErrorToast };
});

export interface PanelFrameConfig extends PanelStateOptions {
    /** Optional title displayed in the control bar. */
    title?: React.ReactNode;
    /** Optional centered slot inside the control bar (e.g. LayerFrame controls). */
    headerCenter?: React.ReactNode;
    /** Force-show or hide the control bar even when flags are set. */
    showControls?: boolean;
    /** Fixed rail width when docked left or right (default: "20rem"). */
    dockWidth?: number | string;
    /** z-index used when floating, docked, or maximized (default: 50). */
    zIndex?: number;
    /** Extra className applied to the outer frame element. */
    frameClassName?: string;
    /** Extra className applied to the control header bar. */
    headerClassName?: string;
    /** Extra className applied to the content body wrapper. */
    bodyClassName?: string;
    /** Optional sync/async event callbacks (errors surface via a library Toast). */
    callbacks?: PanelCallbacks;
    /** Title shown in the error Toast when a panel callback fails. */
    errorToastTitle?: string;
}

export interface PanelFrameProps extends PanelFrameConfig {
    children: React.ReactNode;
    className?: string;
}

const panelFrameVariants = cva(
    "flex flex-col rounded-lg border border-neutral-200 bg-white text-neutral-900 shadow-soft transition-shadow duration-200 motion-reduce:transition-none dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100",
    {
        variants: {
            mode: {
                normal: "relative w-full",
                floating: "fixed shadow-medium",
                left: "fixed inset-y-0 start-0 h-screen rounded-none border-y-0 border-s-0 shadow-medium",
                right: "fixed inset-y-0 end-0 h-screen rounded-none border-y-0 border-e-0 shadow-medium",
                maximized: "fixed inset-0 h-screen w-screen rounded-none border-0 shadow-none",
            },
        },
        defaultVariants: {
            mode: "normal",
        },
    },
);

const INTERACTIVE_SELECTOR = 'button, a, input, select, textarea, [role="button"]';

interface PanelErrorNotice {
    id: number;
    event: PanelEventName;
    message: string;
}

function getCallbackErrorMessage(error: unknown, event: PanelEventName): string {
    if (error instanceof Error && error.message.trim()) {
        return error.message;
    }
    if (typeof error === "string" && error.trim()) {
        return error;
    }
    return `Unable to complete "${event}" action.`;
}

export function resolvePanelConfig(
    panel?: PanelFrameConfig | boolean,
): PanelFrameConfig | undefined {
    if (!panel) return undefined;
    if (panel === true) {
        return {
            floatable: true,
            maximizable: true,
            minimizable: true,
            closeable: true,
        };
    }
    return panel;
}

/**
 * Composable panel chrome wrapper adding opt-in floatable, left/right fixed,
 * maximizable, minimizable, and closeable capabilities via code flags.
 *
 * When no flags are enabled, renders `children` directly with zero extra DOM.
 */
function PanelFrame({
    children,
    className,
    frameClassName,
    headerClassName,
    bodyClassName,
    title,
    headerCenter,
    showControls,
    dockWidth = "20rem",
    zIndex = 50,
    floatable,
    fixed,
    maximizable,
    minimizable,
    closeable,
    placement: controlledPlacement,
    defaultPlacement,
    onPlacementChange,
    maximized: controlledMaximized,
    defaultMaximized,
    onMaximizedChange,
    minimized: controlledMinimized,
    defaultMinimized,
    onMinimizedChange,
    closed: controlledClosed,
    defaultClosed,
    onClosedChange,
    defaultPosition,
    persistenceKey,
    callbacks,
    errorToastTitle = "Panel action failed",
}: PanelFrameProps) {
    const anyFlagEnabled = hasAnyPanelFlag({
        floatable,
        fixed,
        maximizable,
        minimizable,
        closeable,
    });

    const state = usePanelState({
        floatable,
        fixed,
        maximizable,
        minimizable,
        closeable,
        placement: controlledPlacement,
        defaultPlacement,
        onPlacementChange,
        maximized: controlledMaximized,
        defaultMaximized,
        onMaximizedChange,
        minimized: controlledMinimized,
        defaultMinimized,
        onMinimizedChange,
        closed: controlledClosed,
        defaultClosed,
        onClosedChange,
        defaultPosition,
        persistenceKey,
    });

    const portalContainer = useThemePortalContainer();
    const panelDock = usePanelDock();
    const [mounted, setMounted] = React.useState(false);
    const frameRef = React.useRef<HTMLDivElement>(null);
    const dragOffsetRef = React.useRef<{ x: number; y: number } | null>(null);
    const latestPositionRef = React.useRef(state.position);
    latestPositionRef.current = state.position;
    const bodyId = React.useId();
    const panelId = React.useId();
    const [errorNotice, setErrorNotice] = React.useState<PanelErrorNotice | null>(null);
    const errorIdRef = React.useRef(0);
    const callbacksRef = React.useRef(callbacks);
    callbacksRef.current = callbacks;

    const invokeCallback = React.useCallback(
        (event: PanelEventName, runner: () => void | Promise<void>) => {
            try {
                const result = runner();
                if (result && typeof (result as Promise<void>).then === "function") {
                    void Promise.resolve(result).catch((error: unknown) => {
                        errorIdRef.current += 1;
                        setErrorNotice({
                            id: errorIdRef.current,
                            event,
                            message: getCallbackErrorMessage(error, event),
                        });
                        callbacksRef.current?.onPanelError?.(error, event);
                    });
                }
            } catch (error: unknown) {
                errorIdRef.current += 1;
                setErrorNotice({
                    id: errorIdRef.current,
                    event,
                    message: getCallbackErrorMessage(error, event),
                });
                callbacksRef.current?.onPanelError?.(error, event);
            }
        },
        [],
    );

    const restoreRef = React.useRef(state.restore);
    restoreRef.current = state.restore;
    const closedRef = React.useRef(state.closed);
    closedRef.current = state.closed;

    const handleRestoreFromDock = React.useCallback(() => {
        const source: PanelRestoreSource = closedRef.current ? "closed" : "minimized";
        restoreRef.current();
        const cb = callbacksRef.current?.onPanelRestore;
        if (cb) invokeCallback("restore", () => cb(source));
    }, [invokeCallback]);

    const handleToggleFloat = React.useCallback(() => {
        const nextFloating = state.placement !== "floating";
        state.toggleFloat();
        if (nextFloating) {
            const cb = callbacksRef.current?.onPanelFloat;
            if (cb) invokeCallback("float", () => cb());
        } else {
            const cb = callbacksRef.current?.onPanelDockInline;
            if (cb) invokeCallback("dockInline", () => cb());
        }
    }, [invokeCallback, state]);

    const handleDockSide = React.useCallback(
        (side: "left" | "right") => {
            const unpinning = state.placement === side;
            state.dock(side);
            if (unpinning) {
                const cb = callbacksRef.current?.onPanelDockInline;
                if (cb) invokeCallback("dockInline", () => cb());
            } else {
                const cb =
                    side === "left"
                        ? callbacksRef.current?.onPanelDockLeft
                        : callbacksRef.current?.onPanelDockRight;
                if (cb) invokeCallback(side === "left" ? "dockLeft" : "dockRight", () => cb());
            }
        },
        [invokeCallback, state],
    );

    const handleToggleMinimize = React.useCallback(() => {
        const nextMinimized = !state.minimized;
        state.toggleMinimize();
        if (nextMinimized) {
            const cb = callbacksRef.current?.onPanelMinimize;
            if (cb) invokeCallback("minimize", () => cb());
        } else {
            const cb = callbacksRef.current?.onPanelRestore;
            if (cb) invokeCallback("restore", () => cb("minimized"));
        }
    }, [invokeCallback, state]);

    const handleToggleMaximize = React.useCallback(() => {
        const nextMaximized = !state.maximized;
        state.toggleMaximize();
        if (nextMaximized) {
            const cb = callbacksRef.current?.onPanelMaximize;
            if (cb) invokeCallback("maximize", () => cb());
        } else {
            const cb = callbacksRef.current?.onPanelRestore;
            if (cb) invokeCallback("restore", () => cb("maximized"));
        }
    }, [invokeCallback, state]);

    const handleClose = React.useCallback(() => {
        state.close();
        const cb = callbacksRef.current?.onPanelClose;
        if (cb) invokeCallback("close", () => cb());
    }, [invokeCallback, state]);

    React.useEffect(() => {
        setMounted(true);
    }, []);

    const dockRegister = panelDock?.register;
    const dockUnregister = panelDock?.unregister;

    // Register with enclosing PanelDockProvider while minimized or closed.
    React.useEffect(() => {
        if (!dockRegister || !dockUnregister || !anyFlagEnabled) return;

        if (state.closed || state.minimized) {
            dockRegister({
                id: panelId,
                title: title ?? "Panel",
                status: state.closed ? "closed" : "minimized",
                restore: handleRestoreFromDock,
            });
        } else {
            dockUnregister(panelId);
        }

        return () => {
            dockUnregister(panelId);
        };
    }, [
        anyFlagEnabled,
        dockRegister,
        dockUnregister,
        handleRestoreFromDock,
        panelId,
        state.closed,
        state.minimized,
        title,
    ]);

    // Exit maximized mode with Escape.
    React.useEffect(() => {
        if (!anyFlagEnabled || !state.maximized || state.closed) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                state.setMaximized(false);
                const cb = callbacksRef.current?.onPanelRestore;
                if (cb) invokeCallback("restore", () => cb("maximized"));
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [anyFlagEnabled, invokeCallback, state]);

    // Clamp floating panel coordinates on mount/placement change and viewport resize.
    React.useEffect(() => {
        if (!anyFlagEnabled || state.placement !== "floating" || state.maximized) return;
        const clampIfNeeded = () => {
            const width = frameRef.current?.offsetWidth || 320;
            const current = latestPositionRef.current;
            const clamped = clampPanelPosition(current, width);
            if (clamped.x !== current.x || clamped.y !== current.y) {
                latestPositionRef.current = clamped;
                state.setPosition(clamped);
            }
        };
        clampIfNeeded();
        window.addEventListener("resize", clampIfNeeded);
        return () => window.removeEventListener("resize", clampIfNeeded);
    }, [anyFlagEnabled, state.placement, state.maximized, state.setPosition]);

    // Fast path: zero extra DOM or wrapper chrome when no flags are set.
    if (!anyFlagEnabled) {
        return <>{children}</>;
    }

    const errorToastElement = errorNotice ? (
        <React.Suspense fallback={null}>
            <LazyPanelErrorToast
                id={errorNotice.id}
                title={errorToastTitle}
                message={errorNotice.message}
                onClose={() => setErrorNotice(null)}
            />
        </React.Suspense>
    ) : null;

    if (state.closed) {
        return errorToastElement;
    }

    const activeMode = state.maximized ? "maximized" : state.placement;
    const isFloating = activeMode === "floating";
    const isDocked = activeMode === "left" || activeMode === "right";
    const canDrag = Boolean(floatable && isFloating);
    const renderHeader = showControls ?? true;

    const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
        if (!canDrag || event.button !== 0) return;
        const target = event.target as HTMLElement | null;
        if (target?.closest(INTERACTIVE_SELECTOR)) return;

        dragOffsetRef.current = {
            x: event.clientX - state.position.x,
            y: event.clientY - state.position.y,
        };
        event.currentTarget.setPointerCapture?.(event.pointerId);
    };

    const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
        if (!canDrag || !dragOffsetRef.current) return;
        const width = frameRef.current?.offsetWidth || 320;
        const nextPos = clampPanelPosition(
            {
                x: event.clientX - dragOffsetRef.current.x,
                y: event.clientY - dragOffsetRef.current.y,
            },
            width,
        );
        latestPositionRef.current = nextPos;
        state.setPosition(nextPos);
    };

    const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
        if (!dragOffsetRef.current) return;
        dragOffsetRef.current = null;
        if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
        }
        const cb = callbacksRef.current?.onPanelMove;
        if (cb) {
            const finalPos = latestPositionRef.current;
            invokeCallback("move", () => cb(finalPos));
        }
    };

    const inlineStyle: React.CSSProperties = {};
    if (state.isDetached) {
        inlineStyle.zIndex = zIndex;
    }
    if (isFloating) {
        inlineStyle.left = state.position.x;
        inlineStyle.top = state.position.y;
    }
    if (isDocked) {
        inlineStyle.width = dockWidth;
    }

    const frameElement = (
        <div
            ref={frameRef}
            data-panel-mode={activeMode}
            data-panel-minimized={state.minimized ? "true" : undefined}
            style={Object.keys(inlineStyle).length > 0 ? inlineStyle : undefined}
            className={cn(
                panelFrameVariants({ mode: activeMode }),
                state.minimized && "h-auto self-start",
                state.minimized && (isDocked || state.maximized) && "bottom-auto",
                frameClassName,
                className,
            )}
        >
            {renderHeader ? (
                <div
                    data-panel-header=""
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                    className={cn(
                        headerCenter
                            ? "grid grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-neutral-200 px-3 py-1.5 dark:border-neutral-800"
                            : "flex items-center justify-between gap-2 border-b border-neutral-200 px-3 py-1.5 dark:border-neutral-800",
                        canDrag && "cursor-move select-none touch-none",
                        state.minimized && "border-b-0",
                        headerClassName,
                    )}
                >
                    <div className="min-w-0 truncate text-xs font-medium text-neutral-600 dark:text-neutral-300">
                        {title}
                    </div>
                    {headerCenter ? (
                        <div className="flex shrink-0 items-center justify-center">
                            {headerCenter}
                        </div>
                    ) : null}
                    <div
                        role="toolbar"
                        aria-label={
                            typeof title === "string" && title.trim()
                                ? `${title} panel controls`
                                : "Panel controls"
                        }
                        className={cn(
                            "flex shrink-0 items-center gap-0.5",
                            headerCenter && "justify-self-end",
                        )}
                    >
                        {floatable ? (
                            <IconButton
                                type="button"
                                size="sm"
                                priority="ghost"
                                ariaLabel={
                                    state.placement === "floating"
                                        ? "Dock panel inline"
                                        : "Float panel"
                                }
                                aria-pressed={state.placement === "floating"}
                                onClick={handleToggleFloat}
                                icon={<PictureInPicture2 className="h-3.5 w-3.5" />}
                            />
                        ) : null}
                        {fixed === "left" ? (
                            <IconButton
                                type="button"
                                size="sm"
                                priority="ghost"
                                ariaLabel={
                                    state.placement === "left" ? "Unpin from left" : "Pin to left"
                                }
                                aria-pressed={state.placement === "left"}
                                onClick={() => handleDockSide("left")}
                                icon={<PanelLeft className="h-3.5 w-3.5" />}
                            />
                        ) : null}
                        {fixed === "right" ? (
                            <IconButton
                                type="button"
                                size="sm"
                                priority="ghost"
                                ariaLabel={
                                    state.placement === "right"
                                        ? "Unpin from right"
                                        : "Pin to right"
                                }
                                aria-pressed={state.placement === "right"}
                                onClick={() => handleDockSide("right")}
                                icon={<PanelRight className="h-3.5 w-3.5" />}
                            />
                        ) : null}
                        {minimizable ? (
                            <IconButton
                                type="button"
                                size="sm"
                                priority="ghost"
                                ariaLabel={state.minimized ? "Restore panel" : "Minimize panel"}
                                aria-expanded={!state.minimized}
                                aria-controls={bodyId}
                                onClick={handleToggleMinimize}
                                icon={
                                    state.minimized ? (
                                        <ChevronDown className="h-3.5 w-3.5" />
                                    ) : (
                                        <Minus className="h-3.5 w-3.5" />
                                    )
                                }
                            />
                        ) : null}
                        {maximizable ? (
                            <IconButton
                                type="button"
                                size="sm"
                                priority="ghost"
                                ariaLabel={
                                    state.maximized ? "Restore panel size" : "Maximize panel"
                                }
                                aria-pressed={state.maximized}
                                onClick={handleToggleMaximize}
                                icon={
                                    state.maximized ? (
                                        <Minimize2 className="h-3.5 w-3.5" />
                                    ) : (
                                        <Maximize2 className="h-3.5 w-3.5" />
                                    )
                                }
                            />
                        ) : null}
                        {closeable ? (
                            <IconButton
                                type="button"
                                size="sm"
                                priority="ghost"
                                ariaLabel="Close panel"
                                onClick={handleClose}
                                icon={<X className="h-3.5 w-3.5" />}
                            />
                        ) : null}
                    </div>
                </div>
            ) : null}

            <div
                id={bodyId}
                hidden={state.minimized}
                className={cn(
                    "min-h-0 flex-1",
                    state.minimized && "hidden",
                    (isDocked || state.maximized) && "overflow-y-auto",
                    bodyClassName,
                )}
            >
                {children}
            </div>
        </div>
    );

    if (state.isDetached && mounted && typeof document !== "undefined") {
        const target = portalContainer ?? document.body;
        return (
            <>
                {createPortal(frameElement, target)}
                {errorToastElement}
            </>
        );
    }

    return (
        <>
            {frameElement}
            {errorToastElement}
        </>
    );
}
PanelFrame.displayName = "PanelFrame";

/**
 * Helper to wrap an element in PanelFrame only when panel flags are enabled.
 */
function wrapWithPanelFrame(
    panel: PanelFrameConfig | boolean | undefined,
    element: React.ReactElement,
): React.ReactElement {
    const config = resolvePanelConfig(panel);
    if (!config || !hasAnyPanelFlag(config)) {
        return element;
    }
    return <PanelFrame {...config}>{element}</PanelFrame>;
}

export { PanelFrame, panelFrameVariants, wrapWithPanelFrame };
