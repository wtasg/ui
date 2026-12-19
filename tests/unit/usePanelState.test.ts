import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { clampPanelPosition, hasAnyPanelFlag, usePanelState } from "@repo/ui/hooks/usePanelState";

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
});
