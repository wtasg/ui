import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { PanelWorkspace } from "../../src/packages/ui/src/components/PanelWorkspace";
import { createWorkspaceLayout } from "../../src/packages/ui/src/hooks/useWorkspaceLayout";

const panels = [
    { id: "explorer", title: "Explorer", content: <div>Explorer body</div> },
    { id: "editor", title: "Editor", content: <div>Editor body</div> },
    { id: "preview", title: "Preview", content: <div>Preview body</div> },
    { id: "terminal", title: "Terminal", content: <div>Terminal body</div> },
];

const defaultLayout = createWorkspaceLayout({
    slots: {
        left: ["explorer"],
        center: ["editor", "preview"],
        right: [],
        bottom: ["terminal"],
    },
});

describe("PanelWorkspace", () => {
    it("renders active slots, switches tabs, minimizes/restores, and maximizes", () => {
        render(
            <PanelWorkspace
                panels={panels}
                defaultLayout={defaultLayout}
                defaultPresets={[{ id: "default", name: "Default", layout: defaultLayout }]}
            />,
        );

        expect(screen.getByText("Explorer body")).toBeTruthy();
        expect(screen.getByText("Editor body")).toBeTruthy();
        expect(screen.getByText("Terminal body")).toBeTruthy();

        // Switch tab in center slot
        fireEvent.click(screen.getByRole("tab", { name: "Preview" }));
        expect(screen.getByText("Preview body")).toBeTruthy();

        // Minimize terminal and restore from dock tray
        fireEvent.click(screen.getByRole("button", { name: "Minimize Terminal" }));
        expect(screen.queryByText("Terminal body")).toBeNull();
        expect(screen.getByRole("region", { name: "Workspace dock tray" })).toBeTruthy();

        fireEvent.click(screen.getByRole("button", { name: /Terminal/i }));
        expect(screen.getByText("Terminal body")).toBeTruthy();

        // Maximize and exit with Escape
        fireEvent.click(screen.getByRole("button", { name: "Maximize Explorer" }));
        expect(screen.queryByText("Terminal body")).toBeNull();
        fireEvent.keyDown(window, { key: "Escape" });
        expect(screen.getByText("Terminal body")).toBeTruthy();
    });

    it("supports undo/redo, saving presets, and opening command palette", () => {
        render(<PanelWorkspace panels={panels} defaultLayout={defaultLayout} />);

        // Float explorer then undo/redo
        fireEvent.click(screen.getByRole("button", { name: "Float Explorer" }));
        expect(
            screen.getByRole("button", { name: "Undo layout change" }).hasAttribute("disabled"),
        ).toBe(false);
        fireEvent.click(screen.getByRole("button", { name: "Undo layout change" }));
        expect(
            screen.getByRole("button", { name: "Redo layout change" }).hasAttribute("disabled"),
        ).toBe(false);

        // Save preset
        fireEvent.click(screen.getByRole("button", { name: "Save preset" }));
        fireEvent.change(screen.getByLabelText("New preset name"), { target: { value: "Coding" } });
        fireEvent.click(screen.getByRole("button", { name: "Save" }));
        expect(screen.getByRole("button", { name: "Coding" })).toBeTruthy();

        // Open command palette
        fireEvent.click(screen.getByRole("button", { name: "Commands" }));
        expect(screen.getByRole("combobox", { name: "Workspace commands" })).toBeTruthy();
    });

    it("omits aria-controls on inactive tabs and preserves hidden slot size on resize", () => {
        render(<PanelWorkspace panels={panels} defaultLayout={defaultLayout} />);

        const editorTab = screen.getByRole("tab", { name: "Editor" });
        const previewTab = screen.getByRole("tab", { name: "Preview" });
        expect(editorTab.getAttribute("aria-controls")).toBeTruthy();
        expect(previewTab.getAttribute("aria-controls")).toBeNull();

        // Resize in 2-column mode (right slot is hidden)
        const horizontalSeparator = screen.getByRole("separator", {
            name: /Resize horizontal workspace pane/i,
        });
        fireEvent.keyDown(horizontalSeparator, { key: "ArrowRight" });

        // Move preview to right slot and ensure it is NOT stuck at 0% width
        fireEvent.click(screen.getByRole("button", { name: "Commands" }));
        fireEvent.change(screen.getByRole("combobox", { name: "Workspace commands" }), {
            target: { value: "Dock right: Preview" },
        });
        fireEvent.click(screen.getByRole("option", { name: /Dock right: Preview/i }));

        const separators = screen.getAllByRole("separator", {
            name: /Resize horizontal workspace pane/i,
        });
        expect(separators).toHaveLength(2);
        const rightSlot = document.querySelector('[data-split-pane-slot="right"]');
        expect(rightSlot?.getAttribute("data-collapsed")).toBeNull();
    });
});
