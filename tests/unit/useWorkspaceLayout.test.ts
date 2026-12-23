import { afterEach, describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import {
    createWorkspaceLayout,
    useWorkspaceLayout,
    validateWorkspaceLayout,
} from "../../src/packages/ui/src/hooks/useWorkspaceLayout";

afterEach(() => {
    window.localStorage.clear();
});

const baseLayout = createWorkspaceLayout({
    version: 1,
    slots: {
        left: ["explorer"],
        center: ["editor", "preview"],
        right: ["inspector"],
        bottom: ["terminal"],
    },
});

describe("validateWorkspaceLayout", () => {
    it("rejects invalid shapes and filters unsafe keys", () => {
        expect(validateWorkspaceLayout(null)).toBeNull();
        expect(validateWorkspaceLayout({ version: "1", slots: {} })).toBeNull();
        expect(validateWorkspaceLayout({ version: 1, slots: { left: [] } })).toBeNull();

        const valid = validateWorkspaceLayout({
            version: 1,
            slots: {
                left: ["__proto__", "explorer"],
                center: ["editor"],
                right: [],
                bottom: [],
            },
            floating: {
                constructor: { position: { x: 0, y: 0 } },
                notes: { position: { x: 10, y: 20 }, size: { width: 320, height: 240 } },
            },
        });
        expect(valid?.slots.left).toEqual(["explorer"]);
        expect(valid?.floating.notes?.position).toEqual({ x: 10, y: 20 });
        expect(Object.prototype.hasOwnProperty.call(valid?.floating ?? {}, "constructor")).toBe(
            false,
        );
    });
});

describe("useWorkspaceLayout", () => {
    it("moves, floats, minimizes, maximizes, closes, and restores panels", () => {
        const { result } = renderHook(() => useWorkspaceLayout({ defaultLayout: baseLayout }));

        act(() => result.current.movePanel("editor", "right"));
        expect(result.current.layout.slots.right).toContain("editor");
        expect(result.current.layout.activeTabs.right).toBe("editor");

        act(() => result.current.floatPanel("inspector", { x: 120, y: 80 }));
        expect(result.current.layout.floating.inspector?.position).toEqual({ x: 120, y: 80 });
        expect(result.current.layout.slots.right).not.toContain("inspector");

        act(() => result.current.minimizePanel("terminal"));
        expect(result.current.layout.minimized).toContain("terminal");

        act(() => result.current.restorePanel("terminal"));
        expect(result.current.layout.minimized).not.toContain("terminal");

        act(() => result.current.maximizePanel("editor"));
        expect(result.current.layout.maximizedId).toBe("editor");
        act(() => result.current.maximizePanel("editor"));
        expect(result.current.layout.maximizedId).toBeNull();

        act(() => result.current.closePanel("preview"));
        expect(result.current.layout.closed).toContain("preview");
    });

    it("supports undo, redo, reset, and export/import with schema migration", () => {
        const migrate = vi.fn((raw: unknown) => {
            const old = raw as {
                version: number;
                slots: { left: string[]; center: string[]; right: string[]; bottom: string[] };
            };
            return createWorkspaceLayout({
                version: 2,
                slots: old.slots,
            });
        });

        const v2Default = createWorkspaceLayout({ version: 2, slots: baseLayout.slots });
        const { result } = renderHook(() =>
            useWorkspaceLayout({ defaultLayout: v2Default, migrate }),
        );

        act(() => result.current.movePanel("explorer", "right"));
        expect(result.current.canUndo).toBe(true);
        expect(result.current.layout.slots.right).toContain("explorer");

        act(() => result.current.undo());
        expect(result.current.layout.slots.left).toContain("explorer");
        expect(result.current.canRedo).toBe(true);

        act(() => result.current.redo());
        expect(result.current.layout.slots.right).toContain("explorer");

        act(() => result.current.resetLayout());
        expect(result.current.layout.slots.left).toEqual(["explorer"]);

        const exported = result.current.exportLayout();
        expect(JSON.parse(exported).version).toBe(2);

        let badImport: ReturnType<typeof result.current.importLayout>;
        act(() => {
            badImport = result.current.importLayout("{bad json");
        });
        expect(badImport!.ok).toBe(false);

        let migratedImport: ReturnType<typeof result.current.importLayout>;
        act(() => {
            migratedImport = result.current.importLayout(JSON.stringify(baseLayout));
        });
        expect(migratedImport!.ok).toBe(true);
        expect(migrate).toHaveBeenCalledTimes(1);
    });

    it("manages named presets and CommandPalette items", () => {
        const { result } = renderHook(() => useWorkspaceLayout({ defaultLayout: baseLayout }));

        let presetId = "";
        act(() => {
            const saved = result.current.savePreset("Focus");
            presetId = saved.id;
        });
        expect(result.current.presets).toHaveLength(1);
        expect(result.current.presets[0]?.name).toBe("Focus");

        act(() => result.current.renamePreset(presetId, "Deep Focus"));
        expect(result.current.presets[0]?.name).toBe("Deep Focus");

        act(() => result.current.movePanel("explorer", "bottom"));
        act(() => result.current.applyPreset(presetId));
        expect(result.current.layout.slots.left).toEqual(["explorer"]);

        const commands = result.current.getWorkspaceCommandItems([
            { id: "editor", title: "Editor" },
        ]);
        expect(commands.some((c) => c.label.includes("Deep Focus"))).toBe(true);
        expect(commands.some((c) => c.label.includes("Editor"))).toBe(true);

        act(() => result.current.deletePreset(presetId));
        expect(result.current.presets).toHaveLength(0);
    });

    it("persists and rehydrates layout from localStorage", () => {
        const key = "ws-test-layout";
        const first = renderHook(() =>
            useWorkspaceLayout({ defaultLayout: baseLayout, persistenceKey: key }),
        );
        act(() => first.result.current.movePanel("explorer", "right"));
        first.unmount();

        const second = renderHook(() =>
            useWorkspaceLayout({ defaultLayout: baseLayout, persistenceKey: key }),
        );
        expect(second.result.current.layout.slots.right).toContain("explorer");
    });

    it("composes back-to-back mutations and batched undo calls in one tick", () => {
        const onLayoutChange = vi.fn();
        const { result } = renderHook(() =>
            useWorkspaceLayout({ defaultLayout: baseLayout, onLayoutChange }),
        );

        act(() => {
            result.current.movePanel("explorer", "right");
            result.current.floatPanel("terminal", { x: 40, y: 50 });
        });

        expect(result.current.layout.slots.right).toContain("explorer");
        expect(result.current.layout.floating.terminal?.position).toEqual({ x: 40, y: 50 });

        act(() => {
            result.current.undo();
            result.current.undo();
        });

        expect(result.current.layout.slots.left).toContain("explorer");
        expect(result.current.layout.slots.bottom).toContain("terminal");
        expect(result.current.layout.floating.terminal).toBeUndefined();
    });

    it("rejects mismatched schema version without migrate and enforces maxHistory", () => {
        const v2Default = createWorkspaceLayout({ version: 2, slots: baseLayout.slots });
        const { result } = renderHook(() =>
            useWorkspaceLayout({ defaultLayout: v2Default, maxHistory: 2 }),
        );

        let importResult: ReturnType<typeof result.current.importLayout>;
        act(() => {
            importResult = result.current.importLayout(JSON.stringify(baseLayout));
        });
        expect(importResult!.ok).toBe(false);

        act(() => {
            result.current.movePanel("explorer", "right");
            result.current.movePanel("explorer", "bottom");
            result.current.movePanel("explorer", "center");
        });

        let undoCount = 0;
        while (result.current.canUndo && undoCount < 5) {
            act(() => {
                result.current.undo();
            });
            undoCount += 1;
        }
        expect(undoCount).toBe(2);

        const commands = result.current.getWorkspaceCommandItems([
            { id: "editor", title: "Editor" },
        ]);
        expect(commands.some((c) => c.label === "Dock bottom: Editor")).toBe(true);
    });
});
