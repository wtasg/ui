import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
    clampPanelDimension,
    clampPanelPosition,
    clampPanelSize,
    hasAnyPanelFlag,
    usePanelState,
} from "@repo/ui/hooks/usePanelState";

describe("hasAnyPanelFlag", () => {
    it("returns false for undefined, false, or empty object", () => {
        expect(hasAnyPanelFlag(undefined)).toBe(false);
        expect(hasAnyPanelFlag(false)).toBe(false);
        expect(hasAnyPanelFlag({})).toBe(false);
        expect(hasAnyPanelFlag({ fixed: false })).toBe(false);
    });

    it("returns true when true or any flag is enabled", () => {
        expect(hasAnyPanelFlag(true)).toBe(true);
        expect(hasAnyPanelFlag({ floatable: true })).toBe(true);
        expect(hasAnyPanelFlag({ fixed: "left" })).toBe(true);
        expect(hasAnyPanelFlag({ fixed: "right" })).toBe(true);
        expect(hasAnyPanelFlag({ maximizable: true })).toBe(true);
        expect(hasAnyPanelFlag({ minimizable: true })).toBe(true);
        expect(hasAnyPanelFlag({ closeable: true })).toBe(true);
    });
});

describe("clampPanelPosition", () => {
    it("clamps coordinates within viewport bounds", () => {
        Object.defineProperty(window, "innerWidth", { value: 800, configurable: true });
        Object.defineProperty(window, "innerHeight", { value: 600, configurable: true });

        expect(clampPanelPosition({ x: -50, y: -20 }, 320, 40)).toEqual({ x: 0, y: 0 });
        expect(clampPanelPosition({ x: 1000, y: 900 }, 320, 40)).toEqual({ x: 480, y: 560 });
        expect(clampPanelPosition({ x: 100, y: 120 }, 320, 40)).toEqual({ x: 100, y: 120 });
    });
});

describe("usePanelState", () => {
    beforeEach(() => {
        window.localStorage.clear();
    });

    it("defaults to fixed side when provided", () => {
        const { result } = renderHook(() => usePanelState({ fixed: "right" }));
        expect(result.current.placement).toBe("right");
        expect(result.current.isDetached).toBe(true);
    });

    it("toggles float, dock, minimize, close, and restore", () => {
        const { result } = renderHook(() =>
            usePanelState({
                defaultPlacement: "normal",
                floatable: true,
                fixed: "left",
                minimizable: true,
                closeable: true,
            }),
        );

        expect(result.current.placement).toBe("normal");
        expect(result.current.isDetached).toBe(false);

        act(() => result.current.toggleFloat());
        expect(result.current.placement).toBe("floating");
        expect(result.current.isDetached).toBe(true);

        act(() => result.current.toggleFloat());
        expect(result.current.placement).toBe("normal");

        act(() => result.current.dock("left"));
        expect(result.current.placement).toBe("left");

        act(() => result.current.dock("left"));
        expect(result.current.placement).toBe("normal");

        act(() => result.current.toggleMinimize());
        expect(result.current.minimized).toBe(true);

        act(() => result.current.close());
        expect(result.current.closed).toBe(true);

        act(() => result.current.restore());
        expect(result.current.closed).toBe(false);
        expect(result.current.minimized).toBe(false);
    });

    it("restores previous placement after exiting maximized mode", () => {
        const { result } = renderHook(() => usePanelState({ defaultPlacement: "floating" }));

        act(() => result.current.toggleMaximize());
        expect(result.current.maximized).toBe(true);

        act(() => result.current.setPlacement("right"));
        expect(result.current.placement).toBe("right");

        act(() => result.current.toggleMaximize());
        expect(result.current.maximized).toBe(false);
        expect(result.current.placement).toBe("floating");
    });

    it("supports controlled callbacks without mutating internal state", () => {
        const onClosedChange = vi.fn();
        const { result } = renderHook(() => usePanelState({ closed: false, onClosedChange }));

        act(() => result.current.close());
        expect(onClosedChange).toHaveBeenCalledWith(true);
        expect(result.current.closed).toBe(false);
    });

    it("keeps maximize and minimize mutually exclusive and notifies callbacks", () => {
        const onMaximizedChange = vi.fn();
        const onMinimizedChange = vi.fn();
        const { result } = renderHook(() =>
            usePanelState({
                defaultPlacement: "floating",
                onMaximizedChange,
                onMinimizedChange,
            }),
        );

        act(() => result.current.toggleMinimize());
        expect(result.current.minimized).toBe(true);
        expect(result.current.maximized).toBe(false);

        act(() => result.current.toggleMaximize());
        expect(result.current.maximized).toBe(true);
        expect(result.current.minimized).toBe(false);
        expect(onMinimizedChange).toHaveBeenLastCalledWith(false);
        expect(onMaximizedChange).toHaveBeenLastCalledWith(true);

        act(() => result.current.toggleMinimize());
        expect(result.current.minimized).toBe(true);
        expect(result.current.maximized).toBe(false);
        expect(result.current.placement).toBe("floating");
        expect(onMaximizedChange).toHaveBeenLastCalledWith(false);
        expect(onMinimizedChange).toHaveBeenLastCalledWith(true);
    });

    it("persists state when persistenceKey is provided", () => {
        const key = "test-panel-state";
        const { result, unmount } = renderHook(() => usePanelState({ persistenceKey: key }));

        act(() => {
            result.current.toggleFloat();
            result.current.toggleMinimize();
            result.current.setPosition({ x: 120, y: 150 });
        });

        unmount();

        const { result: rehydrated } = renderHook(() => usePanelState({ persistenceKey: key }));
        expect(rehydrated.current.placement).toBe("floating");
        expect(rehydrated.current.minimized).toBe(true);
        expect(rehydrated.current.position).toEqual({ x: 120, y: 150 });
    });

    it("rehydrates every persisted field including left and right placements", () => {
        window.localStorage.setItem(
            "all-panel-state",
            JSON.stringify({
                placement: "left",
                maximized: true,
                minimized: true,
                closed: true,
                position: { x: 12, y: 34 },
            }),
        );

        const left = renderHook(() => usePanelState({ persistenceKey: "all-panel-state" }));
        expect(left.result.current.placement).toBe("left");
        expect(left.result.current.maximized).toBe(true);
        expect(left.result.current.minimized).toBe(true);
        expect(left.result.current.closed).toBe(true);
        expect(left.result.current.position).toEqual({ x: 12, y: 34 });
        left.unmount();

        window.localStorage.setItem("right-panel-state", JSON.stringify({ placement: "right" }));
        const right = renderHook(() => usePanelState({ persistenceKey: "right-panel-state" }));
        expect(right.result.current.placement).toBe("right");
        right.unmount();
    });

    it("falls back safely when persisted state is malformed or invalid", () => {
        const payloads = [
            "{not-json",
            "null",
            "42",
            JSON.stringify({}),
            JSON.stringify({
                placement: "bogus",
                maximized: "yes",
                minimized: 1,
                closed: "no",
                position: { x: "nope", y: 2 },
            }),
        ];

        for (const [index, payload] of payloads.entries()) {
            const key = `invalid-panel-state-${index}`;
            window.localStorage.setItem(key, payload);
            const view = renderHook(() => usePanelState({ persistenceKey: key }));
            expect(view.result.current.placement).toBe("normal");
            expect(view.result.current.maximized).toBe(false);
            expect(view.result.current.minimized).toBe(false);
            expect(view.result.current.closed).toBe(false);
            expect(view.result.current.position).toEqual({ x: 24, y: 24 });
            view.unmount();
        }
    });

    it("does not override controlled fields while rehydrating persisted state", () => {
        window.localStorage.setItem(
            "controlled-panel-state",
            JSON.stringify({
                placement: "left",
                maximized: true,
                minimized: true,
                closed: true,
                position: { x: 22, y: 44 },
            }),
        );

        const { result } = renderHook(() =>
            usePanelState({
                persistenceKey: "controlled-panel-state",
                placement: "normal",
                maximized: false,
                minimized: false,
                closed: false,
            }),
        );

        expect(result.current.placement).toBe("normal");
        expect(result.current.maximized).toBe(false);
        expect(result.current.minimized).toBe(false);
        expect(result.current.closed).toBe(false);
        expect(result.current.position).toEqual({ x: 22, y: 44 });
    });

    it("respects controlled setters for placement, minimized, and maximized state", () => {
        const onPlacementChange = vi.fn();
        const placement = renderHook(() =>
            usePanelState({ placement: "normal", onPlacementChange }),
        );
        act(() => placement.result.current.setPlacement("left"));
        expect(onPlacementChange).toHaveBeenCalledWith("left");
        expect(placement.result.current.placement).toBe("normal");
        placement.unmount();

        const onMaximizedChange = vi.fn();
        const maximized = renderHook(() => usePanelState({ maximized: false, onMaximizedChange }));
        act(() => maximized.result.current.setMaximized(true));
        expect(onMaximizedChange).toHaveBeenCalledWith(true);
        expect(maximized.result.current.maximized).toBe(false);
        maximized.unmount();

        const onMinimizedChange = vi.fn();
        const minimized = renderHook(() => usePanelState({ minimized: true, onMinimizedChange }));
        act(() => minimized.result.current.setMaximized(true));
        expect(onMinimizedChange).toHaveBeenCalledWith(false);
        expect(minimized.result.current.minimized).toBe(true);
        expect(minimized.result.current.maximized).toBe(true);
        minimized.unmount();
    });

    it("handles controlled minimized and maximized transitions and placement restoration", () => {
        const onMaximizedChange = vi.fn();
        const controlledMaximized = renderHook(() =>
            usePanelState({ maximized: true, onMaximizedChange }),
        );
        act(() => controlledMaximized.result.current.setMinimized(true));
        expect(onMaximizedChange).toHaveBeenCalledWith(false);
        expect(controlledMaximized.result.current.minimized).toBe(true);
        expect(controlledMaximized.result.current.maximized).toBe(true);
        controlledMaximized.unmount();

        const onMinimizedChange = vi.fn();
        const controlledMinimized = renderHook(() =>
            usePanelState({ defaultMinimized: false, minimized: false, onMinimizedChange }),
        );
        act(() => controlledMinimized.result.current.toggleMinimize());
        expect(onMinimizedChange).toHaveBeenCalledWith(true);
        expect(controlledMinimized.result.current.minimized).toBe(false);
        controlledMinimized.unmount();

        const restored = renderHook(() => usePanelState({ defaultPlacement: "floating" }));
        act(() => restored.result.current.toggleMaximize());
        act(() => restored.result.current.setPlacement("right"));
        act(() => restored.result.current.toggleMinimize());
        expect(restored.result.current.maximized).toBe(false);
        expect(restored.result.current.minimized).toBe(true);
        expect(restored.result.current.placement).toBe("floating");
    });

    it("clears maximized mode when toggling float or docking", () => {
        const floating = renderHook(() => usePanelState({ defaultPlacement: "floating" }));
        act(() => floating.result.current.toggleMaximize());
        act(() => floating.result.current.toggleFloat());
        expect(floating.result.current.maximized).toBe(false);
        expect(floating.result.current.placement).toBe("normal");
        floating.unmount();

        const docked = renderHook(() => usePanelState());
        act(() => docked.result.current.toggleMaximize());
        act(() => docked.result.current.dock("left"));
        expect(docked.result.current.maximized).toBe(false);
        expect(docked.result.current.placement).toBe("left");
    });

    it("returns the position unchanged when clamping without a window", () => {
        const originalWindow = globalThis.window;
        vi.stubGlobal("window", undefined);
        try {
            expect(clampPanelPosition({ x: -10, y: 20 }, 320, 40)).toEqual({ x: -10, y: 20 });
        } finally {
            vi.stubGlobal("window", originalWindow);
        }
    });

    it("recognizes resizable in hasAnyPanelFlag and persists/rehydrates size", () => {
        expect(hasAnyPanelFlag({ resizable: true })).toBe(true);

        const key = "test-panel-size-state";
        const { result, unmount } = renderHook(() =>
            usePanelState({ persistenceKey: key, resizable: true }),
        );

        act(() => {
            result.current.setSize({ width: 420, height: 310 });
        });
        unmount();

        const { result: rehydrated } = renderHook(() =>
            usePanelState({ persistenceKey: key, resizable: true }),
        );
        expect(rehydrated.current.size).toEqual({ width: 420, height: 310 });
    });

    it("clamps panel dimensions and sizes safely", () => {
        expect(clampPanelDimension(100, 200, 600)).toBe(200);
        expect(clampPanelDimension(750, 200, 600)).toBe(600);
        expect(clampPanelDimension(350, 200, 600)).toBe(350);
        expect(clampPanelDimension(300, 250, 180)).toBe(180);

        expect(
            clampPanelSize({ width: 100, height: 900 }, { maxWidth: 800, maxHeight: 500 }),
        ).toEqual({ width: 200, height: 500 });
    });
});
