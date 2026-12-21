import * as React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { LayerFrame, LayerItem, LayerStack, useLayerContext } from "@wtasnorg/ui";

function LayerProbe() {
    const ctx = useLayerContext();
    return (
        <>
            <button
                type="button"
                onClick={() => ctx.registerLayer({ id: "l1", label: "Layer One" })}
            >
                Re-register same layer
            </button>
            <button
                type="button"
                onClick={() => ctx.registerLayer({ id: "l1", label: "Layer One Updated" })}
            >
                Re-register changed layer
            </button>
            <button type="button" onClick={() => ctx.unregisterLayer("missing")}>
                Unregister missing layer
            </button>
        </>
    );
}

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
        expect(document.activeElement?.getAttribute("aria-current")).toBe("true");

        fireEvent.click(screen.getByRole("button", { name: /Layer Three/i }));
        const layer3 = container.querySelector('[data-layer-id="l3"]') as HTMLElement;
        expect(layer3.getAttribute("data-layer-active")).toBe("true");
    });

    it("supports keyboard cycling and Escape to close drawer", () => {
        const { container } = renderBasicLayers();

        const region = screen.getByRole("region", { name: "Test Layers" });
        fireEvent.keyDown(region, { key: "ArrowRight" });
        expect(
            container.querySelector('[data-layer-id="l2"]')?.getAttribute("data-layer-active"),
        ).toBe("true");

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

        expect(
            container.querySelector('[data-layer-id="l2"]')?.getAttribute("data-layer-active"),
        ).toBe("true");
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

    it("closes the drawer with Escape when focus is outside the layer region", () => {
        renderBasicLayers({
            panel: { maximizable: true },
        });

        fireEvent.click(screen.getByRole("button", { name: "Maximize panel" }));
        fireEvent.click(screen.getByRole("button", { name: "Toggle layer drawer" }));
        expect(document.querySelector("[data-layer-drawer]")).not.toBeNull();

        const headerButton = screen.getByRole("button", { name: "Restore panel size" });
        headerButton.focus();
        fireEvent.keyDown(headerButton, { key: "Escape" });

        expect(document.querySelector("[data-layer-drawer]")).toBeNull();
        expect(document.querySelector("[data-panel-mode='maximized']")).not.toBeNull();
    });

    it("does not cycle layers when arrow keys originate from editable controls", () => {
        const { container } = render(
            <LayerFrame title="Editable">
                <LayerStack>
                    <LayerItem layerId="l1" label="One">
                        <input aria-label="Layer input" />
                    </LayerItem>
                    <LayerItem layerId="l2" label="Two">
                        <div>Two</div>
                    </LayerItem>
                </LayerStack>
            </LayerFrame>,
        );

        const input = screen.getByRole("textbox", { name: "Layer input" });
        fireEvent.keyDown(input, { key: "ArrowRight" });
        expect(
            container.querySelector('[data-layer-id="l1"]')?.getAttribute("data-layer-active"),
        ).toBe("true");
    });

    it("allows nested interactive controls to handle arrow keys", () => {
        const onInnerKeyDown = vi.fn();
        const { container } = render(
            <LayerFrame title="Nested controls">
                <LayerStack>
                    <LayerItem layerId="l1" label="One">
                        <button type="button" onKeyDown={onInnerKeyDown}>
                            Inner control
                        </button>
                        <div role="slider" tabIndex={0} aria-label="Volume" />
                    </LayerItem>
                    <LayerItem layerId="l2" label="Two">
                        <div>Two</div>
                    </LayerItem>
                </LayerStack>
            </LayerFrame>,
        );

        const innerButton = screen.getByRole("button", { name: "Inner control" });
        fireEvent.keyDown(innerButton, { key: "ArrowRight" });
        expect(onInnerKeyDown).toHaveBeenCalledTimes(1);
        expect(onInnerKeyDown.mock.calls[0]?.[0]?.defaultPrevented).toBe(false);
        expect(
            container.querySelector('[data-layer-id="l1"]')?.getAttribute("data-layer-active"),
        ).toBe("true");

        fireEvent.keyDown(screen.getByRole("slider", { name: "Volume" }), { key: "ArrowLeft" });
        expect(
            container.querySelector('[data-layer-id="l1"]')?.getAttribute("data-layer-active"),
        ).toBe("true");
    });

    it("keeps toolbar keyboard cycling to a single callback invocation", () => {
        const onActiveIdChange = vi.fn();
        const onLayerNext = vi.fn();

        const { container } = renderBasicLayers({
            onActiveIdChange,
            callbacks: { onLayerNext },
        });

        fireEvent.keyDown(screen.getByRole("button", { name: "Next layer" }), {
            key: "ArrowRight",
        });
        expect(
            container.querySelector('[data-layer-id="l2"]')?.getAttribute("data-layer-active"),
        ).toBe("true");
        expect(onActiveIdChange).toHaveBeenCalledTimes(1);
        expect(onLayerNext).toHaveBeenCalledTimes(1);
    });

    it("keeps the active layer and drawer above custom inactive z-index values", () => {
        const { container } = render(
            <LayerFrame title="Custom Z">
                <LayerStack>
                    <LayerItem layerId="l1" label="One">
                        <div>One</div>
                    </LayerItem>
                    <LayerItem layerId="l2" label="Two" zIndex={100}>
                        <div>Two</div>
                    </LayerItem>
                    <LayerItem layerId="l3" label="Three">
                        <div>Three</div>
                    </LayerItem>
                </LayerStack>
            </LayerFrame>,
        );

        const activeZ = Number(
            container.querySelector('[data-layer-id="l1"]')?.getAttribute("data-layer-z-index"),
        );
        const customInactiveZ = Number(
            container.querySelector('[data-layer-id="l2"]')?.getAttribute("data-layer-z-index"),
        );
        expect(customInactiveZ).toBe(100);
        expect(activeZ).toBeGreaterThan(customInactiveZ);

        fireEvent.click(screen.getByRole("button", { name: "Toggle layer drawer" }));
        const drawer = container.querySelector("[data-layer-drawer]") as HTMLElement;
        expect(Number(drawer.style.zIndex)).toBeGreaterThan(customInactiveZ);
    });

    it("keeps inactive layers interactive when inactivePointerEvents is auto", () => {
        const onInactiveClick = vi.fn();
        const { container } = render(
            <LayerFrame title="Interactive inactive" inactivePointerEvents="auto">
                <LayerStack>
                    <LayerItem layerId="l1" label="One">
                        <div>One</div>
                    </LayerItem>
                    <LayerItem layerId="l2" label="Two">
                        <button type="button" onClick={onInactiveClick}>
                            Inactive action
                        </button>
                    </LayerItem>
                </LayerStack>
            </LayerFrame>,
        );

        const layer2 = container.querySelector('[data-layer-id="l2"]') as HTMLElement;
        expect(layer2.hasAttribute("inert")).toBe(false);
        expect(layer2.getAttribute("aria-hidden")).toBeNull();
        expect(layer2.className).not.toContain("pointer-events-none");

        fireEvent.click(screen.getByRole("button", { name: "Inactive action" }));
        expect(onInactiveClick).toHaveBeenCalledTimes(1);
    });

    it("keeps computed z-index above inline style zIndex overrides", () => {
        const { container } = render(
            <LayerFrame title="Inline styles">
                <LayerStack>
                    <LayerItem layerId="l1" label="One" style={{ zIndex: 999, color: "red" }}>
                        <div>One</div>
                    </LayerItem>
                    <LayerItem layerId="l2" label="Two" style={{ zIndex: 1000 }}>
                        <div>Two</div>
                    </LayerItem>
                </LayerStack>
            </LayerFrame>,
        );

        const layer1 = container.querySelector('[data-layer-id="l1"]') as HTMLElement;
        const layer2 = container.querySelector('[data-layer-id="l2"]') as HTMLElement;
        expect(Number(layer1.style.zIndex)).toBeGreaterThan(Number(layer2.style.zIndex));
        expect(layer1.style.zIndex).toBe(layer1.getAttribute("data-layer-z-index"));
        expect(layer2.style.zIndex).toBe(layer2.getAttribute("data-layer-z-index"));
        expect(layer1.style.color).toBe("red");
    });

    it("marks inactive layers inert and leaves server-rendered layers accessible", () => {
        const { container } = renderBasicLayers();
        const layer1 = container.querySelector('[data-layer-id="l1"]') as HTMLElement;
        const layer2 = container.querySelector('[data-layer-id="l2"]') as HTMLElement;

        expect(layer1.hasAttribute("inert")).toBe(false);
        expect(layer1.getAttribute("aria-hidden")).toBeNull();
        expect(layer2.hasAttribute("inert")).toBe(true);
        expect(layer2.getAttribute("aria-hidden")).toBe("true");

        const html = renderToString(
            <LayerFrame title="SSR">
                <LayerStack>
                    <LayerItem layerId="ssr-1" label="One">
                        <div>Server Content One</div>
                    </LayerItem>
                    <LayerItem layerId="ssr-2" label="Two">
                        <div>Server Content Two</div>
                    </LayerItem>
                </LayerStack>
            </LayerFrame>,
        );
        expect(html).toContain("Server Content One");
        expect(html).not.toMatch(/<div data-layer-id="[^"]+"[^>]*aria-hidden=/);
        expect(html).not.toMatch(/<div data-layer-id="[^"]+"[^>]*inert=/);
    });

    it("throws when layer context consumers render outside a LayerFrame", () => {
        expect(() =>
            render(
                <LayerStack>
                    <div>Orphan</div>
                </LayerStack>,
            ),
        ).toThrow("Layer subcomponents must be used inside a <LayerFrame>.");
    });

    it("falls back to generic labels for non-string titles and hides controls when requested", () => {
        const { unmount } = render(
            <LayerFrame title={<span>Node title</span>}>
                <LayerStack>
                    <LayerItem layerId="l1" label="One">
                        <div>One</div>
                    </LayerItem>
                </LayerStack>
            </LayerFrame>,
        );

        expect(screen.getByRole("region", { name: "Layered container" })).toBeTruthy();
        expect(screen.getByRole("toolbar", { name: "Layer controls" })).toBeTruthy();
        unmount();

        const hidden = render(
            <LayerFrame title="Hidden controls" showControls={false}>
                <LayerStack>
                    <LayerItem layerId="l1" label="One">
                        <div>One</div>
                    </LayerItem>
                </LayerStack>
            </LayerFrame>,
        );
        expect(hidden.container.querySelector("[data-layer-header]")).toBeNull();

        const panelHidden = renderBasicLayers({
            showControls: false,
            panel: { title: "Panel Override", maximizable: true },
        });
        expect(screen.getByRole("toolbar", { name: "Panel Override panel controls" })).toBeTruthy();
        expect(panelHidden.container.querySelector("[data-layer-header]")).toBeNull();
    });

    it("focuses the drawer itself when there are no layer buttons and ignores unrelated keys", () => {
        const { container } = render(
            <LayerFrame title="Empty layers">
                <LayerStack>{null}</LayerStack>
            </LayerFrame>,
        );

        fireEvent.click(screen.getByRole("button", { name: "Toggle layer drawer" }));
        const drawer = container.querySelector("[data-layer-drawer]") as HTMLElement;
        expect(drawer).not.toBeNull();
        expect(document.activeElement).toBe(drawer);

        fireEvent.keyDown(document, { key: "Enter" });
        expect(container.querySelector("[data-layer-drawer]")).not.toBeNull();

        fireEvent.keyDown(document, { key: "Escape" });
        expect(container.querySelector("[data-layer-drawer]")).toBeNull();
    });

    it("ignores modified or prevented arrow keys and supports ArrowLeft cycling", () => {
        const { container } = renderBasicLayers();
        const region = screen.getByRole("region", { name: "Test Layers" });

        fireEvent.keyDown(region, { key: "ArrowRight", altKey: true });
        expect(
            container.querySelector('[data-layer-id="l1"]')?.getAttribute("data-layer-active"),
        ).toBe("true");

        const prevented = new KeyboardEvent("keydown", {
            key: "ArrowRight",
            bubbles: true,
            cancelable: true,
        });
        prevented.preventDefault();
        fireEvent(region, prevented);
        expect(
            container.querySelector('[data-layer-id="l1"]')?.getAttribute("data-layer-active"),
        ).toBe("true");

        fireEvent.keyDown(region, { key: "ArrowLeft" });
        expect(
            container.querySelector('[data-layer-id="l3"]')?.getAttribute("data-layer-active"),
        ).toBe("true");
    });

    it("deduplicates unchanged layer registrations and updates changed metadata", () => {
        const { container } = render(
            <LayerFrame title="Registry">
                <LayerProbe />
                <LayerStack>
                    <LayerItem layerId="l1" label="Layer One">
                        <div>One</div>
                    </LayerItem>
                </LayerStack>
            </LayerFrame>,
        );

        fireEvent.click(screen.getByRole("button", { name: "Re-register same layer" }));
        fireEvent.click(screen.getByRole("button", { name: "Unregister missing layer" }));
        expect(
            container.querySelector('[data-layer-id="l1"]')?.getAttribute("data-layer-active"),
        ).toBe("true");

        fireEvent.click(screen.getByRole("button", { name: "Re-register changed layer" }));
        fireEvent.click(screen.getByRole("button", { name: "Toggle layer drawer" }));
        expect(screen.getByText("Layer One Updated")).toBeTruthy();
    });

    it("ignores keyboard events originating from non-HTMLElement nodes", () => {
        const { container } = render(
            <LayerFrame title="SVG target">
                <LayerStack>
                    <LayerItem layerId="l1" label="One">
                        <svg data-testid="layer-svg" />
                    </LayerItem>
                    <LayerItem layerId="l2" label="Two">
                        <div>Two</div>
                    </LayerItem>
                </LayerStack>
            </LayerFrame>,
        );

        fireEvent.keyDown(screen.getByTestId("layer-svg"), { key: "ArrowRight" });
        expect(
            container.querySelector('[data-layer-id="l1"]')?.getAttribute("data-layer-active"),
        ).toBe("true");
    });
});
