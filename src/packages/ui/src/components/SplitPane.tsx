"use client";

import * as React from "react";
import { cn } from "../utils/cn";

export type SplitPaneOrientation = "horizontal" | "vertical";

export interface SplitPanePanelProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Optional unique identifier for the pane. */
    id?: string;
    /** Minimum size of the pane as a percentage (0-100). Defaults to 10. */
    minSize?: number;
    /** Maximum size of the pane as a percentage (0-100). Defaults to 100. */
    maxSize?: number;
    /** Default size of the pane as a percentage when uncontrolled. */
    defaultSize?: number;
    /** Whether the pane can be collapsed to 0% when dragged past threshold or toggled. */
    collapsible?: boolean;
    /** Size threshold (0-100) below which a collapsible pane collapses. Defaults to minSize / 2. */
    collapseThreshold?: number;
    /** Whether the pane is collapsed (for initial/controlled state via SplitPane). */
    collapsed?: boolean;
}

export interface SplitPaneProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onResize"> {
    /** Layout direction of panes. Horizontal places panes side by side; vertical stacks them. */
    orientation?: SplitPaneOrientation;
    /** Controlled pane sizes as percentages (summing to ~100). */
    sizes?: number[];
    /** Uncontrolled initial pane sizes as percentages. */
    defaultSizes?: number[];
    /** Fired continuously while dragging or adjusting via keyboard. */
    onSizesChange?: (sizes: number[]) => void;
    /** Fired when a resize gesture finishes (pointer up or keyboard adjustment). */
    onResizeEnd?: (sizes: number[]) => void;
    /** Step size in percent for Arrow key resizing. Defaults to 2. */
    keyboardStep?: number;
    /** Large step size in percent for Shift+Arrow resizing. Defaults to 10. */
    keyboardStepLarge?: number;
    /** Accessible label prefix for resize handles. */
    handleAriaLabel?: string;
    /** Extra className applied to each resize handle separator. */
    handleClassName?: string;
    /** Whether resizing is disabled. */
    disabled?: boolean;
}

interface PaneMeta {
    minSize: number;
    maxSize: number;
    defaultSize?: number;
    collapsible: boolean;
    collapseThreshold?: number;
    collapsed?: boolean;
}

function clamp(value: number, min: number, max: number): number {
    if (max < min) return min;
    return Math.min(Math.max(value, min), max);
}

function roundPercent(value: number): number {
    return Math.round(value * 100) / 100;
}

/**
 * Normalize an array of pane sizes so they sum to 100% and remain finite/non-negative.
 */
export function normalizeSplitSizes(sizes: number[], count: number): number[] {
    if (count <= 0) return [];
    if (count === 1) return [100];

    const safe = Array.from({ length: count }, (_, idx) => {
        const value = sizes[idx];
        return typeof value === "number" && Number.isFinite(value) && value >= 0
            ? value
            : 100 / count;
    });

    const total = safe.reduce((sum, n) => sum + n, 0);
    if (total <= 0) {
        const equal = roundPercent(100 / count);
        return Array.from({ length: count }, (_, idx) =>
            idx === count - 1 ? roundPercent(100 - equal * (count - 1)) : equal,
        );
    }

    const normalized = safe.map((n) => roundPercent((n / total) * 100));
    const diff = roundPercent(100 - normalized.reduce((sum, n) => sum + n, 0));
    normalized[count - 1] = roundPercent(Math.max(0, (normalized[count - 1] ?? 0) + diff));
    return normalized;
}

/**
 * Adjust adjacent panes (index, index + 1) by delta percentage points while
 * respecting min/max constraints and optional collapsing.
 */
export function resizeAdjacentPanes(
    sizes: number[],
    index: number,
    delta: number,
    constraints: PaneMeta[],
): number[] {
    const next = [...sizes];
    const left = next[index];
    const right = next[index + 1];
    if (left === undefined || right === undefined) return next;

    const leftMeta = constraints[index] ?? { minSize: 10, maxSize: 100, collapsible: false };
    const rightMeta = constraints[index + 1] ?? { minSize: 10, maxSize: 100, collapsible: false };
    const pairTotal = left + right;

    let proposedLeft = left + delta;
    let proposedRight = pairTotal - proposedLeft;

    const leftMin = leftMeta.collapsible ? 0 : leftMeta.minSize;
    const rightMin = rightMeta.collapsible ? 0 : rightMeta.minSize;

    // Snap collapsible panes to 0 when dragged past threshold.
    if (leftMeta.collapsible) {
        const threshold = leftMeta.collapseThreshold ?? leftMeta.minSize / 2;
        if (proposedLeft < threshold) {
            proposedLeft = 0;
            proposedRight = pairTotal;
        } else if (proposedLeft > threshold && proposedLeft < leftMeta.minSize) {
            proposedLeft = leftMeta.minSize;
            proposedRight = pairTotal - proposedLeft;
        }
    }

    if (rightMeta.collapsible) {
        const threshold = rightMeta.collapseThreshold ?? rightMeta.minSize / 2;
        if (proposedRight < threshold) {
            proposedRight = 0;
            proposedLeft = pairTotal;
        } else if (proposedRight > threshold && proposedRight < rightMeta.minSize) {
            proposedRight = rightMeta.minSize;
            proposedLeft = pairTotal - proposedRight;
        }
    }

    // Clamp to max bounds and non-collapsible minimums.
    const minAllowedLeft = Math.max(leftMin, pairTotal - rightMeta.maxSize);
    const maxAllowedLeft = Math.min(leftMeta.maxSize, pairTotal - rightMin);

    if (maxAllowedLeft >= minAllowedLeft) {
        proposedLeft = clamp(proposedLeft, minAllowedLeft, maxAllowedLeft);
        proposedRight = pairTotal - proposedLeft;
    }

    next[index] = roundPercent(proposedLeft);
    next[index + 1] = roundPercent(proposedRight);
    return next;
}

const SplitPanePanel = React.forwardRef<HTMLDivElement, SplitPanePanelProps>(
    (
        {
            className,
            children,
            // Destructure layout-only props so they are not forwarded to the DOM.
            minSize: _minSize,
            maxSize: _maxSize,
            defaultSize: _defaultSize,
            collapsible: _collapsible,
            collapseThreshold: _collapseThreshold,
            collapsed: _collapsed,
            ...props
        },
        ref,
    ) => {
        return (
            <div
                ref={ref}
                data-split-pane-panel=""
                className={cn("min-h-0 min-w-0 overflow-auto", className)}
                {...props}
            >
                {children}
            </div>
        );
    },
);
SplitPanePanel.displayName = "SplitPanePanel";

/**
 * Resizable horizontal or vertical split container with keyboard-accessible
 * `role="separator"` handles, min/max constraints, collapsible panes, RTL-aware
 * drag direction, and Escape gesture cancel.
 */
const SplitPane = React.forwardRef<HTMLDivElement, SplitPaneProps>(
    (
        {
            orientation = "horizontal",
            sizes: controlledSizes,
            defaultSizes,
            onSizesChange,
            onResizeEnd,
            keyboardStep = 2,
            keyboardStepLarge = 10,
            handleAriaLabel = "Resize pane",
            handleClassName,
            disabled = false,
            className,
            children,
            ...props
        },
        ref,
    ) => {
        const containerRef = React.useRef<HTMLDivElement | null>(null);
        const setContainerRef = React.useCallback(
            (node: HTMLDivElement | null) => {
                containerRef.current = node;
                if (typeof ref === "function") {
                    ref(node);
                } else if (ref) {
                    ref.current = node;
                }
            },
            [ref],
        );

        const panes = React.useMemo(() => {
            return React.Children.toArray(children).filter(
                (child): child is React.ReactElement<SplitPanePanelProps> =>
                    React.isValidElement(child),
            );
        }, [children]);

        const paneMeta = React.useMemo<PaneMeta[]>(
            () =>
                panes.map((pane) => ({
                    minSize: clamp(pane.props.minSize ?? 10, 0, 100),
                    maxSize: clamp(pane.props.maxSize ?? 100, 0, 100),
                    defaultSize: pane.props.defaultSize,
                    collapsible: Boolean(pane.props.collapsible),
                    collapseThreshold: pane.props.collapseThreshold,
                    collapsed: pane.props.collapsed,
                })),
            [panes],
        );

        const computeInitialSizes = React.useCallback((): number[] => {
            const count = panes.length;
            let base: number[];
            if (defaultSizes && defaultSizes.length === count) {
                base = normalizeSplitSizes(defaultSizes, count);
            } else if (paneMeta.some((meta) => meta.defaultSize !== undefined)) {
                const raw = paneMeta.map((meta) => meta.defaultSize ?? 100 / count);
                base = normalizeSplitSizes(raw, count);
            } else {
                base = normalizeSplitSizes([], count);
            }

            // Apply initial `collapsed` prop on collapsible panes.
            const hasCollapsed = paneMeta.some((meta) => meta.collapsible && meta.collapsed);
            if (hasCollapsed && count > 1) {
                const collapsedApplied = base.map((size, idx) =>
                    paneMeta[idx]?.collapsible && paneMeta[idx]?.collapsed ? 0 : size,
                );
                return normalizeSplitSizes(collapsedApplied, count);
            }
            return base;
        }, [defaultSizes, paneMeta, panes.length]);

        const lastExpandedSizesRef = React.useRef<Record<number, number>>({});

        const [uncontrolledSizes, setUncontrolledSizes] = React.useState<number[]>(() => {
            const count = panes.length;
            let base: number[];
            if (defaultSizes && defaultSizes.length === count) {
                base = normalizeSplitSizes(defaultSizes, count);
            } else if (paneMeta.some((meta) => meta.defaultSize !== undefined)) {
                const raw = paneMeta.map((meta) => meta.defaultSize ?? 100 / count);
                base = normalizeSplitSizes(raw, count);
            } else {
                base = normalizeSplitSizes([], count);
            }
            // Seed pre-collapse sizes so Enter/Space restores the original defaultSize.
            base.forEach((size, idx) => {
                if (size > 0) {
                    lastExpandedSizesRef.current[idx] = size;
                }
            });
            const hasCollapsed = paneMeta.some((meta) => meta.collapsible && meta.collapsed);
            if (hasCollapsed && count > 1) {
                const collapsedApplied = base.map((size, idx) =>
                    paneMeta[idx]?.collapsible && paneMeta[idx]?.collapsed ? 0 : size,
                );
                return normalizeSplitSizes(collapsedApplied, count);
            }
            return base;
        });

        // Keep uncontrolled sizes aligned if pane count changes.
        React.useEffect(() => {
            if (controlledSizes !== undefined) return;
            setUncontrolledSizes((prev) =>
                prev.length === panes.length ? prev : computeInitialSizes(),
            );
        }, [controlledSizes, panes.length, computeInitialSizes]);

        const currentSizes = React.useMemo(() => {
            if (controlledSizes !== undefined) {
                return normalizeSplitSizes(controlledSizes, panes.length);
            }
            return normalizeSplitSizes(uncontrolledSizes, panes.length);
        }, [controlledSizes, uncontrolledSizes, panes.length]);

        // Remember non-zero sizes so Enter/Space toggles can restore collapsed panes.
        React.useEffect(() => {
            currentSizes.forEach((size, idx) => {
                if (size > 0) {
                    lastExpandedSizesRef.current[idx] = size;
                }
            });
        }, [currentSizes]);

        const commitSizes = React.useCallback(
            (next: number[], final = false) => {
                if (controlledSizes === undefined) {
                    setUncontrolledSizes(next);
                }
                onSizesChange?.(next);
                if (final) {
                    onResizeEnd?.(next);
                }
            },
            [controlledSizes, onSizesChange, onResizeEnd],
        );

        const dragStateRef = React.useRef<{
            handleIndex: number;
            pointerId: number;
            startClient: number;
            startSizes: number[];
            containerSize: number;
            isRtl: boolean;
            latestSizes: number[];
        } | null>(null);

        const [activeHandle, setActiveHandle] = React.useState<number | null>(null);

        // Cancel drag cleanly on Escape.
        React.useEffect(() => {
            if (activeHandle === null) return;
            const onKeyDown = (event: KeyboardEvent) => {
                if (event.key !== "Escape") return;
                const drag = dragStateRef.current;
                if (!drag) return;
                event.preventDefault();
                dragStateRef.current = null;
                setActiveHandle(null);
                commitSizes(drag.startSizes, true);
            };
            window.addEventListener("keydown", onKeyDown);
            return () => window.removeEventListener("keydown", onKeyDown);
        }, [activeHandle, commitSizes]);

        const handlePointerDown = (
            event: React.PointerEvent<HTMLDivElement>,
            handleIndex: number,
        ) => {
            if (disabled || event.button !== 0) return;
            const container = containerRef.current;
            if (!container) return;

            const rect = container.getBoundingClientRect();
            const isHorizontal = orientation === "horizontal";
            const containerSize = isHorizontal ? rect.width : rect.height;
            if (containerSize <= 0) return;

            const isRtl =
                isHorizontal &&
                typeof window !== "undefined" &&
                window.getComputedStyle(container).direction === "rtl";

            event.preventDefault();
            event.currentTarget.setPointerCapture?.(event.pointerId);

            dragStateRef.current = {
                handleIndex,
                pointerId: event.pointerId,
                startClient: isHorizontal ? event.clientX : event.clientY,
                startSizes: [...currentSizes],
                containerSize,
                isRtl,
                latestSizes: [...currentSizes],
            };
            setActiveHandle(handleIndex);
        };

        const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
            const drag = dragStateRef.current;
            if (!drag || event.pointerId !== drag.pointerId) return;

            const isHorizontal = orientation === "horizontal";
            const currentClient = isHorizontal ? event.clientX : event.clientY;
            const rawDeltaPx = currentClient - drag.startClient;
            const directionalDeltaPx = drag.isRtl ? -rawDeltaPx : rawDeltaPx;
            const deltaPercent = (directionalDeltaPx / drag.containerSize) * 100;

            const next = resizeAdjacentPanes(
                drag.startSizes,
                drag.handleIndex,
                deltaPercent,
                paneMeta,
            );
            drag.latestSizes = next;
            commitSizes(next, false);
        };

        const finishDrag = (event: React.PointerEvent<HTMLDivElement>) => {
            const drag = dragStateRef.current;
            if (!drag || event.pointerId !== drag.pointerId) return;
            event.currentTarget.releasePointerCapture?.(event.pointerId);
            dragStateRef.current = null;
            setActiveHandle(null);
            commitSizes(drag.latestSizes, true);
        };

        const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>, handleIndex: number) => {
            if (disabled) return;
            const isHorizontal = orientation === "horizontal";
            const isRtl =
                isHorizontal &&
                containerRef.current !== null &&
                typeof window !== "undefined" &&
                window.getComputedStyle(containerRef.current).direction === "rtl";

            const step = event.shiftKey ? keyboardStepLarge : keyboardStep;
            const decKey = isHorizontal ? (isRtl ? "ArrowRight" : "ArrowLeft") : "ArrowUp";
            const incKey = isHorizontal ? (isRtl ? "ArrowLeft" : "ArrowRight") : "ArrowDown";

            let next: number[] | null = null;
            if (event.key === decKey) {
                next = resizeAdjacentPanes(currentSizes, handleIndex, -step, paneMeta);
            } else if (event.key === incKey) {
                next = resizeAdjacentPanes(currentSizes, handleIndex, step, paneMeta);
            } else if (event.key === "Home") {
                next = resizeAdjacentPanes(currentSizes, handleIndex, -100, paneMeta);
            } else if (event.key === "End") {
                next = resizeAdjacentPanes(currentSizes, handleIndex, 100, paneMeta);
            } else if (event.key === "Enter" || event.key === " ") {
                const leftMeta = paneMeta[handleIndex];
                const rightMeta = paneMeta[handleIndex + 1];
                const leftSize = currentSizes[handleIndex] ?? 0;
                const rightSize = currentSizes[handleIndex + 1] ?? 0;
                // Prefer right pane when Shift is held or when right is already collapsed while left is expanded.
                const targetRight =
                    Boolean(rightMeta?.collapsible) &&
                    (!leftMeta?.collapsible || event.shiftKey || (rightSize === 0 && leftSize > 0));
                if (targetRight && rightMeta?.collapsible) {
                    if (rightSize > 0) {
                        lastExpandedSizesRef.current[handleIndex + 1] = rightSize;
                        next = resizeAdjacentPanes(currentSizes, handleIndex, rightSize, paneMeta);
                    } else {
                        const restore =
                            lastExpandedSizesRef.current[handleIndex + 1] ??
                            rightMeta.defaultSize ??
                            Math.max(rightMeta.minSize, 20);
                        next = resizeAdjacentPanes(currentSizes, handleIndex, -restore, paneMeta);
                    }
                } else if (leftMeta?.collapsible) {
                    if (leftSize > 0) {
                        lastExpandedSizesRef.current[handleIndex] = leftSize;
                        next = resizeAdjacentPanes(currentSizes, handleIndex, -leftSize, paneMeta);
                    } else {
                        const restore =
                            lastExpandedSizesRef.current[handleIndex] ??
                            leftMeta.defaultSize ??
                            Math.max(leftMeta.minSize, 20);
                        next = resizeAdjacentPanes(currentSizes, handleIndex, restore, paneMeta);
                    }
                }
            }

            if (next) {
                event.preventDefault();
                commitSizes(next, true);
            }
        };

        const isHorizontal = orientation === "horizontal";

        return (
            <div
                ref={setContainerRef}
                data-split-pane=""
                data-orientation={orientation}
                className={cn(
                    "flex h-full w-full min-h-0 min-w-0",
                    isHorizontal ? "flex-row" : "flex-col",
                    className,
                )}
                {...props}
            >
                {panes.map((pane, index) => {
                    const size = currentSizes[index] ?? 100 / Math.max(1, panes.length);
                    const isLast = index === panes.length - 1;
                    const leftMeta = paneMeta[index];
                    const rightMeta = paneMeta[index + 1];
                    const pairTotal = size + (currentSizes[index + 1] ?? 0);
                    const ariaMin = leftMeta?.collapsible ? 0 : (leftMeta?.minSize ?? 0);
                    const ariaMax = Math.min(
                        leftMeta?.maxSize ?? 100,
                        pairTotal - (rightMeta?.collapsible ? 0 : (rightMeta?.minSize ?? 0)),
                    );

                    return (
                        <React.Fragment key={pane.key ?? pane.props.id ?? index}>
                            <div
                                data-split-pane-slot={pane.props.id ?? String(index)}
                                data-collapsed={size <= 0 ? "true" : undefined}
                                style={{
                                    flexGrow: 0,
                                    flexShrink: 0,
                                    flexBasis: `${size}%`,
                                }}
                                className={cn(
                                    "min-h-0 min-w-0 overflow-hidden",
                                    size <= 0 && "pointer-events-none",
                                )}
                                aria-hidden={size <= 0 || undefined}
                            >
                                {pane}
                            </div>
                            {!isLast && (
                                <div
                                    role="separator"
                                    tabIndex={disabled ? -1 : 0}
                                    aria-orientation={isHorizontal ? "vertical" : "horizontal"}
                                    aria-label={`${handleAriaLabel} ${index + 1}`}
                                    aria-valuenow={Math.round(size)}
                                    aria-valuemin={Math.round(ariaMin)}
                                    aria-valuemax={Math.round(Math.max(ariaMin, ariaMax))}
                                    aria-disabled={disabled || undefined}
                                    data-resize-handle=""
                                    data-active={activeHandle === index ? "true" : undefined}
                                    onPointerDown={(event) => handlePointerDown(event, index)}
                                    onPointerMove={handlePointerMove}
                                    onPointerUp={finishDrag}
                                    onPointerCancel={finishDrag}
                                    onKeyDown={(event) => handleKeyDown(event, index)}
                                    className={cn(
                                        "group relative flex shrink-0 items-center justify-center bg-transparent transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-1",
                                        isHorizontal
                                            ? "w-2 cursor-col-resize touch-none"
                                            : "h-2 cursor-row-resize touch-none",
                                        disabled && "cursor-default opacity-50",
                                        activeHandle === index && "bg-primary-500/20",
                                        handleClassName,
                                    )}
                                >
                                    <span
                                        aria-hidden="true"
                                        className={cn(
                                            "rounded-full bg-[var(--ui-color-neutral-300)] transition-colors group-hover:bg-primary-500 group-focus-visible:bg-primary-500 dark:bg-[var(--ui-color-neutral-700)]",
                                            activeHandle === index && "bg-primary-500",
                                            isHorizontal ? "h-8 w-0.5" : "h-0.5 w-8",
                                        )}
                                    />
                                </div>
                            )}
                        </React.Fragment>
                    );
                })}
            </div>
        );
    },
);
SplitPane.displayName = "SplitPane";

export { SplitPane, SplitPanePanel };
