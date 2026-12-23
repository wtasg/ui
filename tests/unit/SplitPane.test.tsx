import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import {
    SplitPane,
    SplitPanePanel,
    normalizeSplitSizes,
    resizeAdjacentPanes,
} from "../../src/packages/ui/src/components/SplitPane";

describe("SplitPane helpers", () => {
    it("normalizes sizes to sum to 100", () => {
        expect(normalizeSplitSizes([], 3)).toEqual([33.33, 33.33, 33.34]);
        expect(normalizeSplitSizes([1, 3], 2)).toEqual([25, 75]);
        expect(normalizeSplitSizes([-5, Number.NaN], 2)).toEqual([50, 50]);
        expect(normalizeSplitSizes([40], 1)).toEqual([100]);
        expect(normalizeSplitSizes([], 0)).toEqual([]);
    });

    it("clamps adjacent panes to min/max constraints", () => {
        const meta = [
            { minSize: 20, maxSize: 80, collapsible: false },
            { minSize: 20, maxSize: 80, collapsible: false },
        ];
        expect(resizeAdjacentPanes([50, 50], 0, -40, meta)).toEqual([20, 80]);
        expect(resizeAdjacentPanes([50, 50], 0, 40, meta)).toEqual([80, 20]);
        expect(resizeAdjacentPanes([50, 50], 0, 10, meta)).toEqual([60, 40]);
    });

    it("collapses collapsible panes below threshold", () => {
        const meta = [
            { minSize: 20, maxSize: 80, collapsible: true, collapseThreshold: 10 },
            { minSize: 20, maxSize: 100, collapsible: false },
        ];
        expect(resizeAdjacentPanes([25, 75], 0, -18, meta)).toEqual([0, 100]);
        expect(resizeAdjacentPanes([25, 75], 0, -10, meta)).toEqual([20, 80]);
    });
});

describe("SplitPane component", () => {
    it("renders panes and keyboard-accessible separator", () => {
        render(
            <SplitPane orientation="horizontal" defaultSizes={[30, 70]}>
                <SplitPanePanel id="nav">Nav</SplitPanePanel>
                <SplitPanePanel id="main">Main</SplitPanePanel>
            </SplitPane>,
        );

        expect(screen.getByText("Nav")).toBeTruthy();
        expect(screen.getByText("Main")).toBeTruthy();
        const separator = screen.getByRole("separator");
        expect(separator.getAttribute("aria-orientation")).toBe("vertical");
        expect(separator.getAttribute("aria-valuenow")).toBe("30");
    });

    it("resizes via Arrow keys, Shift+Arrow, Home, and End", () => {
        const onSizesChange = vi.fn();
        const onResizeEnd = vi.fn();

        render(
            <SplitPane
                orientation="horizontal"
                defaultSizes={[50, 50]}
                onSizesChange={onSizesChange}
                onResizeEnd={onResizeEnd}
            >
                <SplitPanePanel id="a" minSize={15} maxSize={85}>
                    A
                </SplitPanePanel>
                <SplitPanePanel id="b" minSize={15} maxSize={85}>
                    B
                </SplitPanePanel>
            </SplitPane>,
        );

        const separator = screen.getByRole("separator");
        fireEvent.keyDown(separator, { key: "ArrowRight" });
        expect(separator.getAttribute("aria-valuenow")).toBe("52");
        expect(onResizeEnd).toHaveBeenLastCalledWith([52, 48]);

        fireEvent.keyDown(separator, { key: "ArrowLeft", shiftKey: true });
        expect(separator.getAttribute("aria-valuenow")).toBe("42");

        fireEvent.keyDown(separator, { key: "Home" });
        expect(separator.getAttribute("aria-valuenow")).toBe("15");

        fireEvent.keyDown(separator, { key: "End" });
        expect(separator.getAttribute("aria-valuenow")).toBe("85");
    });

    it("supports vertical orientation with ArrowUp/ArrowDown", () => {
        render(
            <SplitPane orientation="vertical" defaultSizes={[40, 60]}>
                <SplitPanePanel id="top">Top</SplitPanePanel>
                <SplitPanePanel id="bottom">Bottom</SplitPanePanel>
            </SplitPane>,
        );

        const separator = screen.getByRole("separator");
        expect(separator.getAttribute("aria-orientation")).toBe("horizontal");
        fireEvent.keyDown(separator, { key: "ArrowDown" });
        expect(separator.getAttribute("aria-valuenow")).toBe("42");
        fireEvent.keyDown(separator, { key: "ArrowUp" });
        expect(separator.getAttribute("aria-valuenow")).toBe("40");
    });

    it("supports initial collapsed prop and Enter/Space toggle on collapsible panes", () => {
        render(
            <SplitPane orientation="horizontal" defaultSizes={[30, 70]}>
                <SplitPanePanel id="side" minSize={15} collapsible collapsed>
                    Side
                </SplitPanePanel>
                <SplitPanePanel id="main" minSize={30}>
                    Main
                </SplitPanePanel>
            </SplitPane>,
        );

        const separator = screen.getByRole("separator");
        expect(separator.getAttribute("aria-valuenow")).toBe("0");

        fireEvent.keyDown(separator, { key: "Enter" });
        expect(Number(separator.getAttribute("aria-valuenow"))).toBeGreaterThan(0);

        const expandedValue = separator.getAttribute("aria-valuenow");
        fireEvent.keyDown(separator, { key: " " });
        expect(separator.getAttribute("aria-valuenow")).toBe("0");

        fireEvent.keyDown(separator, { key: "Enter" });
        expect(separator.getAttribute("aria-valuenow")).toBe(expandedValue);
    });

    it("restores pre-collapse defaultSize and toggles right collapsible pane with Shift+Enter", () => {
        render(
            <SplitPane orientation="horizontal" defaultSizes={[35, 65]}>
                <SplitPanePanel id="left" minSize={15} collapsible collapsed>
                    Left
                </SplitPanePanel>
                <SplitPanePanel id="right" minSize={15} collapsible>
                    Right
                </SplitPanePanel>
            </SplitPane>,
        );

        const separator = screen.getByRole("separator");
        expect(separator.getAttribute("aria-valuenow")).toBe("0");

        // Restores exact pre-collapse 35%
        fireEvent.keyDown(separator, { key: "Enter" });
        expect(separator.getAttribute("aria-valuenow")).toBe("35");

        // Shift+Enter toggles the right collapsible pane when both are collapsible
        fireEvent.keyDown(separator, { key: "Enter", shiftKey: true });
        expect(separator.getAttribute("aria-valuenow")).toBe("100");

        fireEvent.keyDown(separator, { key: "Enter" });
        expect(separator.getAttribute("aria-valuenow")).toBe("35");
    });
});
