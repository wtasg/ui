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
    DEFAULT_MIN_PANEL_HEIGHT,
    DEFAULT_MIN_PANEL_WIDTH,
    clampPanelDimension,
    clampPanelPosition,
    clampPanelSize,
    hasAnyPanelFlag,
    usePanelState,
    type PanelCallbacks,
    type PanelEventName,
    type PanelPosition,
    type PanelRestoreSource,
    type PanelSize,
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
    "flex flex-col rounded-lg border border-[var(--ui-color-neutral-200)] bg-white text-[var(--ui-color-neutral-900)] shadow-soft transition-shadow duration-200 motion-reduce:transition-none dark:border-[var(--ui-color-neutral-800)] dark:bg-[var(--ui-color-neutral-900)] dark:text-[var(--ui-color-neutral-100)]",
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
const KEYBOARD_RESIZE_STEP = 16;
const KEYBOARD_RESIZE_STEP_LARGE = 48;

type ResizeEdge = "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";

interface ActiveResizeGesture {
    pointerId: number;
    edge: ResizeEdge;
    startX: number;
    startY: number;
    startWidth: number;
    startHeight: number;
    startPosition: PanelPosition;
    originalSize: PanelSize;
    isRtl: boolean;
    maxWidth: number;
    maxHeight: number;
    target: HTMLElement | null;
}

function getElementDirectionRtl(el: HTMLElement | null): boolean {
    if (!el || typeof window === "undefined") return false;
    try {
        return window.getComputedStyle(el).direction === "rtl";
    } catch {
        return false;
    }
}

function getMaxSizeBounds(
    frameEl: HTMLElement | null,
    mode: "normal" | "floating" | "left" | "right" | "maximized",
): { maxWidth: number; maxHeight: number } {
    if (typeof window === "undefined") {
        return { maxWidth: 1200, maxHeight: 800 };
    }
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    if (mode === "normal") {
        const parent = frameEl?.parentElement;
        const parentWidth = parent?.clientWidth;
        const parentHeight = parent?.clientHeight;
        return {
            maxWidth:
                parentWidth && parentWidth > 0
                    ? Math.min(parentWidth, viewportWidth)
                    : viewportWidth,
            maxHeight:
                parentHeight && parentHeight > 0
                    ? Math.min(parentHeight, viewportHeight)
                    : viewportHeight,
        };
    }
    return {
        maxWidth: viewportWidth,
        maxHeight: viewportHeight,
    };
}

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
    resizable,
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
    defaultSize,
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
        resizable,
    });

    const state = usePanelState({
        floatable,
        fixed,
        maximizable,
        minimizable,
        closeable,
        resizable,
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
        defaultSize,
        persistenceKey,
    });

    const portalContainer = useThemePortalContainer();
    const panelDock = usePanelDock();
    const [mounted, setMounted] = React.useState(false);
    const frameRef = React.useRef<HTMLDivElement>(null);
    const dragOffsetRef = React.useRef<{ x: number; y: number } | null>(null);
    const resizeGestureRef = React.useRef<ActiveResizeGesture | null>(null);
    const [activeResizeSize, setActiveResizeSize] = React.useState<PanelSize | null>(null);
    const [activeResizePosition, setActiveResizePosition] = React.useState<PanelPosition | null>(
        null,
    );
    const [resizeAnnouncement, setResizeAnnouncement] = React.useState<string>("");
    const [viewportBounds, setViewportBounds] = React.useState<{
        width: number;
        height: number;
    } | null>(null);
    const [observedParentBounds, setObservedParentBounds] = React.useState<{
        width: number | null;
        height: number | null;
    }>({ width: null, height: null });
    const latestPositionRef = React.useRef(state.position);
    latestPositionRef.current = state.position;
    const latestSizeRef = React.useRef(state.size);
    latestSizeRef.current = state.size;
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

    const cancelResizeGesture = React.useCallback(() => {
        const gesture = resizeGestureRef.current;
        if (!gesture) return;
        resizeGestureRef.current = null;
        try {
            if (gesture.target?.hasPointerCapture?.(gesture.pointerId)) {
                gesture.target.releasePointerCapture(gesture.pointerId);
            }
        } catch {
            // Ignore pointer capture errors for synthetic events.
        }
        setActiveResizeSize(null);
        setActiveResizePosition(null);
        latestSizeRef.current = gesture.originalSize;
        latestPositionRef.current = gesture.startPosition;
        setResizeAnnouncement("Resize cancelled. Size restored.");
    }, []);

    // Cancel active resize gesture with Escape.
    React.useEffect(() => {
        if (!anyFlagEnabled || !resizable) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape" && resizeGestureRef.current) {
                event.preventDefault();
                event.stopPropagation();
                cancelResizeGesture();
            }
        };
        window.addEventListener("keydown", onKeyDown, true);
        return () => window.removeEventListener("keydown", onKeyDown, true);
    }, [anyFlagEnabled, cancelResizeGesture, resizable]);

    // Track viewport and inline parent bounds so stored sizes clamp visually without overwriting stored state.
    React.useEffect(() => {
        if (!anyFlagEnabled || !resizable || typeof window === "undefined") return;
        const updateBounds = () => {
            setViewportBounds({
                width: window.innerWidth,
                height: window.innerHeight,
            });
            const parent = frameRef.current?.parentElement;
            const parentWidth = parent?.clientWidth;
            const parentHeight = parent?.clientHeight;
            setObservedParentBounds({
                width: parentWidth && parentWidth > 0 ? parentWidth : null,
                height: parentHeight && parentHeight > 0 ? parentHeight : null,
            });
        };
        updateBounds();
        window.addEventListener("resize", updateBounds);

        const parentEl =
            state.placement === "normal" && !state.maximized
                ? frameRef.current?.parentElement
                : null;
        let observer: ResizeObserver | null = null;
        if (parentEl && typeof ResizeObserver !== "undefined") {
            observer = new ResizeObserver((entries) => {
                const contentRect = entries[0]?.contentRect;
                const entryWidth = contentRect?.width ?? parentEl.clientWidth;
                const entryHeight = contentRect?.height ?? parentEl.clientHeight;
                setObservedParentBounds({
                    width: entryWidth > 0 ? entryWidth : null,
                    height: entryHeight > 0 ? entryHeight : null,
                });
            });
            observer.observe(parentEl);
        }

        return () => {
            window.removeEventListener("resize", updateBounds);
            observer?.disconnect();
        };
    }, [anyFlagEnabled, resizable, state.placement, state.maximized]);

    // Cancel any active resize gesture if resizing becomes unavailable or panel mode changes.
    const previousResizeModeRef = React.useRef<string>(
        state.maximized ? "maximized" : state.placement,
    );
    const resizeCurrentlyAllowed = Boolean(
        anyFlagEnabled && resizable && !state.maximized && !state.minimized && !state.closed,
    );
    React.useEffect(() => {
        const nextMode = state.maximized ? "maximized" : state.placement;
        const modeChanged = previousResizeModeRef.current !== nextMode;
        previousResizeModeRef.current = nextMode;
        if (resizeGestureRef.current && (!resizeCurrentlyAllowed || modeChanged)) {
            cancelResizeGesture();
        }
    }, [cancelResizeGesture, resizeCurrentlyAllowed, state.maximized, state.placement]);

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
    const canResize = Boolean(resizable && !state.maximized && !state.minimized && !state.closed);
    const canResizeHeight = canResize && (activeMode === "normal" || activeMode === "floating");
    const renderHeader = showControls ?? true;

    const currentSize = activeResizeSize ?? state.size;
    const displayPosition = activeResizePosition ?? state.position;
    const { maxWidth: computedMaxWidth, maxHeight: computedMaxHeight } = getMaxSizeBounds(
        frameRef.current,
        activeMode,
    );
    const viewportW = viewportBounds?.width ?? computedMaxWidth;
    const viewportH = viewportBounds?.height ?? computedMaxHeight;
    const inlineParentW =
        activeMode === "normal" && observedParentBounds.width && observedParentBounds.width > 0
            ? Math.min(observedParentBounds.width, viewportW)
            : computedMaxWidth;
    const inlineParentH =
        activeMode === "normal" && observedParentBounds.height && observedParentBounds.height > 0
            ? Math.min(observedParentBounds.height, viewportH)
            : computedMaxHeight;
    const effectiveMaxWidth = isFloating
        ? Math.max(0, viewportW - displayPosition.x)
        : Math.min(inlineParentW, viewportW);
    const effectiveMaxHeight = isFloating
        ? Math.max(0, viewportH - displayPosition.y)
        : Math.min(inlineParentH, viewportH);

    const clampedDisplaySize =
        !state.maximized && !state.minimized
            ? clampPanelSize(currentSize, {
                  maxWidth: effectiveMaxWidth,
                  maxHeight: effectiveMaxHeight,
              })
            : {};
    const displayWidth = clampedDisplaySize.width;
    const displayHeight = !isDocked ? clampedDisplaySize.height : undefined;

    const computeResizeResult = (
        gesture: ActiveResizeGesture,
        clientX: number,
        clientY: number,
    ): { nextSize: PanelSize; nextPos: PanelPosition } => {
        const dx = clientX - gesture.startX;
        const dy = clientY - gesture.startY;
        const hasE = gesture.edge.includes("e");
        const hasW = gesture.edge.includes("w");
        const hasS = gesture.edge.includes("s");
        const hasN = gesture.edge.includes("n");

        let nextWidth = gesture.startWidth;
        let nextHeight = gesture.startHeight;
        let nextX = gesture.startPosition.x;
        let nextY = gesture.startPosition.y;

        if (hasE) {
            const eastMaxWidth = isFloating
                ? Math.max(0, gesture.maxWidth - gesture.startPosition.x)
                : gesture.maxWidth;
            nextWidth = clampPanelDimension(
                gesture.startWidth + dx,
                DEFAULT_MIN_PANEL_WIDTH,
                eastMaxWidth,
            );
        } else if (hasW) {
            if (isFloating) {
                const rightEdge = gesture.startPosition.x + gesture.startWidth;
                const westMaxWidth = Math.max(0, rightEdge);
                nextWidth = clampPanelDimension(
                    gesture.startWidth - dx,
                    DEFAULT_MIN_PANEL_WIDTH,
                    westMaxWidth,
                );
                nextX = Math.max(0, rightEdge - nextWidth);
            } else {
                nextWidth = clampPanelDimension(
                    gesture.startWidth - dx,
                    DEFAULT_MIN_PANEL_WIDTH,
                    gesture.maxWidth,
                );
            }
        }

        if (canResizeHeight) {
            if (hasS) {
                const southMaxHeight = isFloating
                    ? Math.max(0, gesture.maxHeight - gesture.startPosition.y)
                    : gesture.maxHeight;
                nextHeight = clampPanelDimension(
                    gesture.startHeight + dy,
                    DEFAULT_MIN_PANEL_HEIGHT,
                    southMaxHeight,
                );
            } else if (hasN) {
                if (isFloating) {
                    const bottomEdge = gesture.startPosition.y + gesture.startHeight;
                    const northMaxHeight = Math.max(0, bottomEdge);
                    nextHeight = clampPanelDimension(
                        gesture.startHeight - dy,
                        DEFAULT_MIN_PANEL_HEIGHT,
                        northMaxHeight,
                    );
                    nextY = Math.max(0, bottomEdge - nextHeight);
                } else {
                    nextHeight = clampPanelDimension(
                        gesture.startHeight - dy,
                        DEFAULT_MIN_PANEL_HEIGHT,
                        gesture.maxHeight,
                    );
                }
            }
        }

        const nextSize: PanelSize = {
            ...gesture.originalSize,
            ...(hasE || hasW ? { width: nextWidth } : {}),
            ...(canResizeHeight && (hasN || hasS) ? { height: nextHeight } : {}),
        };

        const nextPos = isFloating ? { x: nextX, y: nextY } : gesture.startPosition;

        return { nextSize, nextPos };
    };

    const handleResizePointerDown =
        (edge: ResizeEdge) => (event: React.PointerEvent<HTMLDivElement>) => {
            if (!canResize || event.button !== 0) return;
            event.preventDefault();
            event.stopPropagation();

            const rect = frameRef.current?.getBoundingClientRect();
            const startWidth = rect?.width || frameRef.current?.offsetWidth || 320;
            const startHeight = rect?.height || frameRef.current?.offsetHeight || 200;
            const isRtl = getElementDirectionRtl(frameRef.current);
            const bounds = isFloating
                ? { maxWidth: viewportW, maxHeight: viewportH }
                : { maxWidth: effectiveMaxWidth, maxHeight: effectiveMaxHeight };

            const gesture: ActiveResizeGesture = {
                pointerId: event.pointerId,
                edge,
                startX: event.clientX,
                startY: event.clientY,
                startWidth,
                startHeight,
                startPosition: { ...latestPositionRef.current },
                originalSize: { ...latestSizeRef.current },
                isRtl,
                maxWidth: bounds.maxWidth,
                maxHeight: bounds.maxHeight,
                target: event.currentTarget,
            };
            resizeGestureRef.current = gesture;
            setActiveResizeSize({ ...gesture.originalSize });
            setActiveResizePosition(isFloating ? { ...gesture.startPosition } : null);
            try {
                event.currentTarget.setPointerCapture?.(event.pointerId);
            } catch {
                // Ignore pointer capture errors for synthetic events.
            }
        };

    const handleResizePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
        const gesture = resizeGestureRef.current;
        if (!gesture || event.pointerId !== gesture.pointerId) return;
        event.stopPropagation();

        const { nextSize, nextPos } = computeResizeResult(gesture, event.clientX, event.clientY);
        latestSizeRef.current = nextSize;
        setActiveResizeSize(nextSize);
        if (isFloating) {
            setActiveResizePosition(nextPos);
        }
    };

    const handleResizePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
        const gesture = resizeGestureRef.current;
        if (!gesture || event.pointerId !== gesture.pointerId) return;
        event.stopPropagation();

        resizeGestureRef.current = null;
        try {
            if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
                event.currentTarget.releasePointerCapture(event.pointerId);
            }
        } catch {
            // Ignore pointer capture errors for synthetic events.
        }
        const { nextSize: finalSize, nextPos: finalPos } = computeResizeResult(
            gesture,
            event.clientX,
            event.clientY,
        );
        setActiveResizeSize(null);
        setActiveResizePosition(null);
        latestSizeRef.current = finalSize;
        state.setSize(finalSize);
        if (
            isFloating &&
            (finalPos.x !== gesture.startPosition.x || finalPos.y !== gesture.startPosition.y)
        ) {
            latestPositionRef.current = finalPos;
            state.setPosition(finalPos);
        }
        const announcedWidth = finalSize.width ?? Math.round(gesture.startWidth);
        const announcedHeight = finalSize.height ?? Math.round(gesture.startHeight);
        setResizeAnnouncement(
            isDocked
                ? `Panel width ${announcedWidth} pixels`
                : `Panel size ${announcedWidth} by ${announcedHeight} pixels`,
        );
        const cb = callbacksRef.current?.onPanelResize;
        if (cb) {
            invokeCallback("resize", () => cb(finalSize));
        }
    };

    const handleResizePointerCancel = (event: React.PointerEvent<HTMLDivElement>) => {
        const gesture = resizeGestureRef.current;
        if (!gesture || event.pointerId !== gesture.pointerId) return;
        event.stopPropagation();
        cancelResizeGesture();
    };

    const handleAxisKeyDown =
        (axis: "width" | "height") => (event: React.KeyboardEvent<HTMLDivElement>) => {
            if (!canResize) return;
            const step = event.shiftKey ? KEYBOARD_RESIZE_STEP_LARGE : KEYBOARD_RESIZE_STEP;
            const isRtl = getElementDirectionRtl(frameRef.current);
            const rect = frameRef.current?.getBoundingClientRect();

            if (axis === "width") {
                const currentW =
                    displayWidth ?? Math.round(rect?.width || frameRef.current?.offsetWidth || 320);
                let nextW: number | null = null;
                const expandSign = activeMode === "right" ? (isRtl ? 1 : -1) : isRtl ? -1 : 1;

                if (event.key === "ArrowRight") {
                    nextW = clampPanelDimension(
                        currentW + expandSign * step,
                        DEFAULT_MIN_PANEL_WIDTH,
                        effectiveMaxWidth,
                    );
                } else if (event.key === "ArrowLeft") {
                    nextW = clampPanelDimension(
                        currentW - expandSign * step,
                        DEFAULT_MIN_PANEL_WIDTH,
                        effectiveMaxWidth,
                    );
                } else if (event.key === "Home") {
                    nextW = clampPanelDimension(
                        DEFAULT_MIN_PANEL_WIDTH,
                        DEFAULT_MIN_PANEL_WIDTH,
                        effectiveMaxWidth,
                    );
                } else if (event.key === "End") {
                    nextW = clampPanelDimension(
                        effectiveMaxWidth,
                        DEFAULT_MIN_PANEL_WIDTH,
                        effectiveMaxWidth,
                    );
                }

                if (nextW === null) return;
                event.preventDefault();
                event.stopPropagation();
                const finalSize: PanelSize = { ...latestSizeRef.current, width: nextW };
                latestSizeRef.current = finalSize;
                state.setSize(finalSize);
                setResizeAnnouncement(
                    `Panel width ${nextW} pixels. Minimum ${DEFAULT_MIN_PANEL_WIDTH}, maximum ${Math.round(effectiveMaxWidth)}.`,
                );
                const cb = callbacksRef.current?.onPanelResize;
                if (cb) invokeCallback("resize", () => cb(finalSize));
            } else if (canResizeHeight) {
                const currentH =
                    displayHeight ??
                    Math.round(rect?.height || frameRef.current?.offsetHeight || 200);
                let nextH: number | null = null;

                if (event.key === "ArrowDown") {
                    nextH = clampPanelDimension(
                        currentH + step,
                        DEFAULT_MIN_PANEL_HEIGHT,
                        effectiveMaxHeight,
                    );
                } else if (event.key === "ArrowUp") {
                    nextH = clampPanelDimension(
                        currentH - step,
                        DEFAULT_MIN_PANEL_HEIGHT,
                        effectiveMaxHeight,
                    );
                } else if (event.key === "Home") {
                    nextH = clampPanelDimension(
                        DEFAULT_MIN_PANEL_HEIGHT,
                        DEFAULT_MIN_PANEL_HEIGHT,
                        effectiveMaxHeight,
                    );
                } else if (event.key === "End") {
                    nextH = clampPanelDimension(
                        effectiveMaxHeight,
                        DEFAULT_MIN_PANEL_HEIGHT,
                        effectiveMaxHeight,
                    );
                }

                if (nextH === null) return;
                event.preventDefault();
                event.stopPropagation();
                const finalSize: PanelSize = { ...latestSizeRef.current, height: nextH };
                latestSizeRef.current = finalSize;
                state.setSize(finalSize);
                setResizeAnnouncement(
                    `Panel height ${nextH} pixels. Minimum ${DEFAULT_MIN_PANEL_HEIGHT}, maximum ${Math.round(effectiveMaxHeight)}.`,
                );
                const cb = callbacksRef.current?.onPanelResize;
                if (cb) invokeCallback("resize", () => cb(finalSize));
            }
        };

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
        inlineStyle.left = displayPosition.x;
        inlineStyle.top = displayPosition.y;
    }
    if (displayWidth !== undefined) {
        inlineStyle.width = displayWidth;
    } else if (isDocked) {
        inlineStyle.width = dockWidth;
    }
    if (displayHeight !== undefined) {
        inlineStyle.height = displayHeight;
    }

    const panelLabel = typeof title === "string" && title.trim() ? title.trim() : "Panel";
    const widthNow = Math.round(
        displayWidth ?? currentSize.width ?? frameRef.current?.offsetWidth ?? 320,
    );
    const heightNow = Math.round(
        displayHeight ?? currentSize.height ?? frameRef.current?.offsetHeight ?? 200,
    );
    const handleBaseClass =
        "absolute z-10 touch-none select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-1";

    const renderResizeHandles = () => {
        if (!canResize) return null;

        const isRtl = getElementDirectionRtl(frameRef.current);
        const endEdge: ResizeEdge = isRtl ? "w" : "e";
        const startEdge: ResizeEdge = isRtl ? "e" : "w";
        const bottomEndEdge: ResizeEdge = isRtl ? "sw" : "se";
        const bottomStartEdge: ResizeEdge = isRtl ? "se" : "sw";
        const topEndEdge: ResizeEdge = isRtl ? "nw" : "ne";
        const topStartEdge: ResizeEdge = isRtl ? "ne" : "nw";

        const widthHandleEdge: ResizeEdge = activeMode === "right" ? startEdge : endEdge;
        const widthHandlePosClass =
            activeMode === "right"
                ? "inset-y-0 start-0 w-6 -translate-x-1/2 rtl:translate-x-1/2 cursor-ew-resize"
                : activeMode === "left"
                  ? "inset-y-0 end-0 w-6 translate-x-1/2 rtl:-translate-x-1/2 cursor-ew-resize"
                  : activeMode === "floating"
                    ? "top-3 bottom-3 end-0 w-6 translate-x-1/2 rtl:-translate-x-1/2 cursor-ew-resize"
                    : "top-0 bottom-3 end-0 w-6 translate-x-1/2 rtl:-translate-x-1/2 cursor-ew-resize";

        return (
            <>
                <div
                    role="separator"
                    aria-orientation="vertical"
                    aria-label={`Resize ${panelLabel} width`}
                    aria-valuemin={DEFAULT_MIN_PANEL_WIDTH}
                    aria-valuemax={Math.round(effectiveMaxWidth)}
                    aria-valuenow={widthNow}
                    aria-valuetext={`${widthNow} pixels`}
                    tabIndex={0}
                    data-panel-resize-handle={widthHandleEdge}
                    data-panel-resize-axis="width"
                    onPointerDown={handleResizePointerDown(widthHandleEdge)}
                    onPointerMove={handleResizePointerMove}
                    onPointerUp={handleResizePointerUp}
                    onPointerCancel={handleResizePointerCancel}
                    onKeyDown={handleAxisKeyDown("width")}
                    className={cn(handleBaseClass, widthHandlePosClass)}
                />

                {canResizeHeight ? (
                    <div
                        role="separator"
                        aria-orientation="horizontal"
                        aria-label={`Resize ${panelLabel} height`}
                        aria-valuemin={DEFAULT_MIN_PANEL_HEIGHT}
                        aria-valuemax={Math.round(effectiveMaxHeight)}
                        aria-valuenow={heightNow}
                        aria-valuetext={`${heightNow} pixels`}
                        tabIndex={0}
                        data-panel-resize-handle="s"
                        data-panel-resize-axis="height"
                        onPointerDown={handleResizePointerDown("s")}
                        onPointerMove={handleResizePointerMove}
                        onPointerUp={handleResizePointerUp}
                        onPointerCancel={handleResizePointerCancel}
                        onKeyDown={handleAxisKeyDown("height")}
                        className={cn(
                            handleBaseClass,
                            isFloating ? "start-3 end-3" : "start-0 end-3",
                            "bottom-0 h-6 translate-y-1/2 cursor-ns-resize",
                        )}
                    />
                ) : null}

                {canResizeHeight ? (
                    <div
                        aria-hidden="true"
                        tabIndex={-1}
                        data-panel-resize-handle={bottomEndEdge}
                        onPointerDown={handleResizePointerDown(bottomEndEdge)}
                        onPointerMove={handleResizePointerMove}
                        onPointerUp={handleResizePointerUp}
                        onPointerCancel={handleResizePointerCancel}
                        className={cn(
                            handleBaseClass,
                            "bottom-0 end-0 h-6 w-6 translate-x-1/2 translate-y-1/2 rtl:-translate-x-1/2 cursor-nwse-resize rtl:cursor-nesw-resize",
                        )}
                    />
                ) : null}

                {isFloating ? (
                    <>
                        <div
                            aria-hidden="true"
                            tabIndex={-1}
                            data-panel-resize-handle={startEdge}
                            onPointerDown={handleResizePointerDown(startEdge)}
                            onPointerMove={handleResizePointerMove}
                            onPointerUp={handleResizePointerUp}
                            onPointerCancel={handleResizePointerCancel}
                            className={cn(
                                handleBaseClass,
                                "top-3 bottom-3 start-0 w-6 -translate-x-1/2 rtl:translate-x-1/2 cursor-ew-resize",
                            )}
                        />
                        <div
                            aria-hidden="true"
                            tabIndex={-1}
                            data-panel-resize-handle="n"
                            onPointerDown={handleResizePointerDown("n")}
                            onPointerMove={handleResizePointerMove}
                            onPointerUp={handleResizePointerUp}
                            onPointerCancel={handleResizePointerCancel}
                            className={cn(
                                handleBaseClass,
                                "start-3 end-3 top-0 h-6 -translate-y-1/2 cursor-ns-resize",
                            )}
                        />
                        <div
                            aria-hidden="true"
                            tabIndex={-1}
                            data-panel-resize-handle={topStartEdge}
                            onPointerDown={handleResizePointerDown(topStartEdge)}
                            onPointerMove={handleResizePointerMove}
                            onPointerUp={handleResizePointerUp}
                            onPointerCancel={handleResizePointerCancel}
                            className={cn(
                                handleBaseClass,
                                "start-0 top-0 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rtl:translate-x-1/2 cursor-nwse-resize rtl:cursor-nesw-resize",
                            )}
                        />
                        <div
                            aria-hidden="true"
                            tabIndex={-1}
                            data-panel-resize-handle={topEndEdge}
                            onPointerDown={handleResizePointerDown(topEndEdge)}
                            onPointerMove={handleResizePointerMove}
                            onPointerUp={handleResizePointerUp}
                            onPointerCancel={handleResizePointerCancel}
                            className={cn(
                                handleBaseClass,
                                "end-0 top-0 h-6 w-6 translate-x-1/2 -translate-y-1/2 rtl:-translate-x-1/2 cursor-nesw-resize rtl:cursor-nwse-resize",
                            )}
                        />
                        <div
                            aria-hidden="true"
                            tabIndex={-1}
                            data-panel-resize-handle={bottomStartEdge}
                            onPointerDown={handleResizePointerDown(bottomStartEdge)}
                            onPointerMove={handleResizePointerMove}
                            onPointerUp={handleResizePointerUp}
                            onPointerCancel={handleResizePointerCancel}
                            className={cn(
                                handleBaseClass,
                                "bottom-0 start-0 h-6 w-6 -translate-x-1/2 translate-y-1/2 rtl:translate-x-1/2 cursor-nesw-resize rtl:cursor-nwse-resize",
                            )}
                        />
                    </>
                ) : null}

                <div className="sr-only" aria-live="polite" aria-atomic="true">
                    {resizeAnnouncement}
                </div>
            </>
        );
    };

    const frameElement = (
        <div
            ref={frameRef}
            data-panel-mode={activeMode}
            data-panel-minimized={state.minimized ? "true" : undefined}
            data-panel-resizable={resizable ? "true" : undefined}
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
                            ? "grid grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-[var(--ui-color-neutral-200)] px-3 py-1.5 dark:border-[var(--ui-color-neutral-800)]"
                            : "flex items-center justify-between gap-2 border-b border-[var(--ui-color-neutral-200)] px-3 py-1.5 dark:border-[var(--ui-color-neutral-800)]",
                        canDrag && "cursor-move select-none touch-none",
                        state.minimized && "border-b-0",
                        headerClassName,
                    )}
                >
                    <div className="min-w-0 truncate text-xs font-medium text-[var(--ui-color-neutral-600)] dark:text-[var(--ui-color-neutral-300)]">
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
            {renderResizeHandles()}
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
