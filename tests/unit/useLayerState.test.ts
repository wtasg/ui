import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { computeLayerZIndex, useLayerState } from "@wtasnorg/ui";

const LAYER_IDS = ["a", "b", "c"] as const;

describe("computeLayerZIndex", () => {
    it("promotes the active layer above all inactive siblings", () => {
        const count = 3;
        expect(computeLayerZIndex(0, 0, count)).toBe(5);
        expect(computeLayerZIndex(1, 0, count)).toBe(2);
        expect(computeLayerZIndex(2, 0, count)).toBe(3);
    });

    it("promotes the active layer above custom inactive z-index values", () => {
        expect(computeLayerZIndex(0, 0, 3, 1, 100)).toBe(101);
        expect(computeLayerZIndex(0, 0, 3, 1, 2)).toBe(5);
    });
});

describe("useLayerState", () => {
    beforeEach(() => {
        window.localStorage.clear();
    });

    it("defaults to the first layer and loops on next/prev", () => {
        const { result } = renderHook(() => useLayerState(LAYER_IDS));

        expect(result.current.activeId).toBe("a");
        expect(result.current.activeIndex).toBe(0);
        expect(result.current.canPrev).toBe(true);
        expect(result.current.canNext).toBe(true);

        act(() => result.current.next());
        expect(result.current.activeId).toBe("b");

        act(() => result.current.next());
        expect(result.current.activeId).toBe("c");

        act(() => result.current.next());
        expect(result.current.activeId).toBe("a");

        act(() => result.current.prev());
        expect(result.current.activeId).toBe("c");
    });

    it("clamps navigation when loop is false", () => {
        const { result } = renderHook(() => useLayerState(LAYER_IDS, { loop: false }));

        expect(result.current.canPrev).toBe(false);
        expect(result.current.canNext).toBe(true);

        act(() => result.current.prev());
        expect(result.current.activeId).toBe("a");

        act(() => result.current.select(2));
        expect(result.current.activeId).toBe("c");
        expect(result.current.canNext).toBe(false);

        act(() => result.current.next());
        expect(result.current.activeId).toBe("c");
    });

    it("supports controlled activeId and callbacks", () => {
        const onActiveIdChange = vi.fn();
        const onLayerChange = vi.fn();
        const onLayerNext = vi.fn();
        const onLayerPrev = vi.fn();

        const { result, rerender } = renderHook(
            ({ activeId }) =>
                useLayerState(LAYER_IDS, {
                    activeId,
                    onActiveIdChange,
                    callbacks: { onLayerChange, onLayerNext, onLayerPrev },
                }),
            { initialProps: { activeId: "a" } },
        );

        act(() => result.current.next());
        expect(onActiveIdChange).toHaveBeenCalledWith("b");
        expect(onLayerChange).toHaveBeenCalledWith("b", 1);
        expect(onLayerNext).toHaveBeenCalledWith("b", 1);
        // Remains controlled at "a" until prop updates
        expect(result.current.activeId).toBe("a");

        rerender({ activeId: "b" });
        expect(result.current.activeId).toBe("b");

        act(() => result.current.prev());
        expect(onLayerPrev).toHaveBeenCalledWith("a", 0);
    });

    it("toggles drawer state and persists activeId when persistenceKey is set", () => {
        const onDrawerToggle = vi.fn();
        const { result } = renderHook(() =>
            useLayerState(LAYER_IDS, {
                persistenceKey: "test-layer-key",
                callbacks: { onDrawerToggle },
            }),
        );

        expect(result.current.drawerOpen).toBe(false);
        act(() => result.current.toggleDrawer());
        expect(result.current.drawerOpen).toBe(true);
        expect(onDrawerToggle).toHaveBeenCalledWith(true);

        act(() => result.current.select("c"));
        expect(JSON.parse(window.localStorage.getItem("test-layer-key") ?? "{}")).toEqual({
            activeId: "c",
        });

        const second = renderHook(() =>
            useLayerState(LAYER_IDS, { persistenceKey: "test-layer-key" }),
        );
        expect(second.result.current.activeId).toBe("c");
    });

    it("does not persist while activeId is controlled", () => {
        renderHook(() =>
            useLayerState(LAYER_IDS, {
                activeId: "b",
                persistenceKey: "controlled-layer-key",
            }),
        );

        expect(window.localStorage.getItem("controlled-layer-key")).toBeNull();
    });

    it("falls back to first layer if active layer is removed", () => {
        const { result, rerender } = renderHook(
            ({ ids }) => useLayerState(ids, { defaultActiveId: "c" }),
            { initialProps: { ids: ["a", "b", "c"] } },
        );

        expect(result.current.activeId).toBe("c");
        rerender({ ids: ["a", "b"] });
        expect(result.current.activeId).toBe("a");
        expect(result.current.activeIndex).toBe(0);
    });

    it("ignores malformed or primitive persisted payloads", () => {
        const payloads = ["{not-json", "null", "42"];
        for (const [index, payload] of payloads.entries()) {
            const key = `invalid-layer-key-${index}`;
            window.localStorage.setItem(key, payload);
            const { result, unmount } = renderHook(() =>
                useLayerState(LAYER_IDS, { persistenceKey: key }),
            );
            expect(result.current.activeId).toBe("a");
            expect(result.current.activeIndex).toBe(0);
            unmount();
        }
    });

    it("handles controlled drawer state and no-op navigation with zero layers", () => {
        const onDrawerOpenChange = vi.fn();
        const controlled = renderHook(() =>
            useLayerState(LAYER_IDS, {
                drawerOpen: false,
                onDrawerOpenChange,
            }),
        );
        act(() => controlled.result.current.toggleDrawer());
        expect(controlled.result.current.drawerOpen).toBe(false);
        expect(onDrawerOpenChange).toHaveBeenCalledWith(true);
        controlled.unmount();

        const empty = renderHook(() => useLayerState([]));
        expect(empty.result.current.activeId).toBeUndefined();
        expect(empty.result.current.activeIndex).toBe(-1);
        expect(empty.result.current.canPrev).toBe(false);
        expect(empty.result.current.canNext).toBe(false);
        act(() => {
            empty.result.current.next();
            empty.result.current.prev();
            empty.result.current.select("missing");
            empty.result.current.select(0);
        });
        expect(empty.result.current.activeId).toBeUndefined();
    });

    it("selects layers by id and ignores unknown ids", () => {
        const { result } = renderHook(() => useLayerState(LAYER_IDS));

        act(() => result.current.select("missing"));
        expect(result.current.activeId).toBe("a");

        act(() => result.current.select("b"));
        expect(result.current.activeId).toBe("b");
        expect(result.current.activeIndex).toBe(1);
    });
});
