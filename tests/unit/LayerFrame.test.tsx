import * as React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LayerFrame, LayerItem, LayerStack } from "@wtasnorg/ui";

function renderBasicLayers(props: Partial<React.ComponentProps<typeof LayerFrame>> = {}) {
    return render(
        <LayerFrame title="Test Layers" {...props}>
            <LayerStack>
                <LayerItem layerId="l1" label="Layer One">
                    <div>Content One</div>
                </LayerItem>
                <LayerItem layerId="l2" label="Layer Two">
                    <div>Content Two</div>
                </LayerItem>
                <LayerItem layerId="l3" label="Layer Three">
                    <div>Content Three</div>
                </LayerItem>
            </LayerStack>
        </LayerFrame>,
    );
}

describe("LayerFrame", () => {
    it("renders centered top bar controls and cycles layers via z-index", () => {
        const { container } = renderBasicLayers();

        const layer1 = container.querySelector('[data-layer-id="l1"]') as HTMLElement;
        const layer2 = container.querySelector('[data-layer-id="l2"]') as HTMLElement;
        const layer3 = container.querySelector('[data-layer-id="l3"]') as HTMLElement;

        expect(layer1.getAttribute("data-layer-active")).toBe("true");
        expect(Number(layer1.style.zIndex)).toBeGreaterThan(Number(layer2.style.zIndex));
        expect(Number(layer1.style.zIndex)).toBeGreaterThan(Number(layer3.style.zIndex));

        fireEvent.click(screen.getByRole("button", { name: "Next layer" }));
        expect(layer2.getAttribute("data-layer-active")).toBe("true");
        expect(Number(layer2.style.zIndex)).toBeGreaterThan(Number(layer1.style.zIndex));

        fireEvent.click(screen.getByRole("button", { name: "Previous layer" }));
        expect(layer1.getAttribute("data-layer-active")).toBe("true");
    });

    it("opens the drawer, lists layers, and selects a layer directly", () => {
        const { container } = renderBasicLayers();

        expect(container.querySelector("[data-layer-drawer]")).toBeNull();

        fireEvent.click(screen.getByRole("button", { name: "Toggle layer drawer" }));
        expect(container.querySelector("[data-layer-drawer]")).not.toBeNull();

        fireEvent.click(screen.getByRole("button", { name: /Layer Three/i }));
        const layer3 = container.querySelector('[data-layer-id="l3"]') as HTMLElement;
        expect(layer3.getAttribute("data-layer-active")).toBe("true");
    });

    it("supports keyboard cycling and Escape to close drawer", () => {
        const { container } = renderBasicLayers();

        const region = screen.getByRole("region", { name: "Test Layers" });
        fireEvent.keyDown(region, { key: "ArrowRight" });
        expect(container.querySelector('[data-layer-id="l2"]')?.getAttribute("data-layer-active")).toBe(
            "true",
        );

        fireEvent.click(screen.getByRole("button", { name: "Toggle layer drawer" }));
        expect(container.querySelector("[data-layer-drawer]")).not.toBeNull();

        fireEvent.keyDown(region, { key: "Escape" });
        expect(container.querySelector("[data-layer-drawer]")).toBeNull();
    });

    it("integrates with PanelFrame using a single unified top bar", () => {
        const { container } = renderBasicLayers({
            panel: {
                floatable: true,
                minimizable: true,
                maximizable: true,
                closeable: true,
            },
        });

        // Unified header: PanelFrame header exists, standalone LayerFrame header does not
        expect(container.querySelectorAll("[data-panel-header]").length).toBe(1);
        expect(container.querySelectorAll("[data-layer-header]").length).toBe(0);

        // Both layer controls and panel controls are available
        expect(screen.getByRole("button", { name: "Previous layer" })).toBeTruthy();
        expect(screen.getByRole("button", { name: "Toggle layer drawer" })).toBeTruthy();
        expect(screen.getByRole("button", { name: "Next layer" })).toBeTruthy();
        expect(screen.getByRole("button", { name: "Minimize panel" })).toBeTruthy();

        // Cycle layer, minimize, restore -> active layer is preserved
        fireEvent.click(screen.getByRole("button", { name: "Next layer" }));
        fireEvent.click(screen.getByRole("button", { name: "Minimize panel" }));
        fireEvent.click(screen.getByRole("button", { name: "Restore panel" }));

        expect(container.querySelector('[data-layer-id="l2"]')?.getAttribute("data-layer-active")).toBe(
            "true",
        );
    });

    it("closes drawer before exiting maximized PanelFrame on Escape", () => {
        renderBasicLayers({
            panel: { maximizable: true },
        });

        fireEvent.click(screen.getByRole("button", { name: "Maximize panel" }));
        expect(document.querySelector("[data-panel-mode='maximized']")).not.toBeNull();

        fireEvent.click(screen.getByRole("button", { name: "Toggle layer drawer" }));
        expect(document.querySelector("[data-layer-drawer]")).not.toBeNull();

        const region = screen.getByRole("region", { name: "Test Layers" });
        fireEvent.keyDown(region, { key: "Escape" });

        // Drawer closed, still maximized
        expect(document.querySelector("[data-layer-drawer]")).toBeNull();
        expect(document.querySelector("[data-panel-mode='maximized']")).not.toBeNull();
    });
});
