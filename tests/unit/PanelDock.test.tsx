import * as React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Card, PanelDockProvider, PanelDockTray, PanelFrame, usePanelDock } from "@repo/ui";

function DockProbe({
    id,
    title,
    registerTwice = false,
}: {
    id: string;
    title: React.ReactNode;
    registerTwice?: boolean;
}) {
    const dock = usePanelDock();
    const registered = React.useRef(false);
    const restore = React.useCallback(() => undefined, []);

    React.useEffect(() => {
        if (!dock || registered.current) return;
        registered.current = true;
        const entry = { id, title, status: "minimized" as const, restore };
        dock.register(entry);
        if (registerTwice) {
            dock.register(entry);
        }
        dock.unregister("missing-entry");
    }, [dock, id, registerTwice, restore, title]);

    return null;
}

describe("PanelDockProvider & PanelDockTray", () => {
    it("hides the floating footer tray when no panels are minimized or closed", () => {
        render(
            <PanelDockProvider>
                <PanelFrame title="Visible" minimizable closeable>
                    <div>Hello</div>
                </PanelFrame>
            </PanelDockProvider>,
        );

        expect(document.querySelector("[data-panel-dock-tray]")).toBeNull();
    });

    it("adds a minimized panel to the footer tray and restores it on click", () => {
        render(
            <PanelDockProvider>
                <PanelFrame title="Metrics" minimizable closeable>
                    <div>Chart body</div>
                </PanelFrame>
            </PanelDockProvider>,
        );

        fireEvent.click(screen.getByRole("button", { name: "Minimize panel" }));

        const tray = screen.getByRole("region", { name: "Minimized and closed panels" });
        expect(tray).toBeTruthy();

        const restoreBtn = within(tray).getByRole("button", { name: "Restore Metrics" });
        fireEvent.click(restoreBtn);

        expect(document.querySelector("[data-panel-dock-tray]")).toBeNull();
        expect(screen.getByText("Chart body").closest("[hidden]")).toBeNull();
    });

    it("adds a closed panel to the footer tray and brings it back on click", async () => {
        render(
            <PanelDockProvider>
                <Card panel={{ title: "Summary Card", closeable: true }}>
                    <div>Summary body</div>
                </Card>
            </PanelDockProvider>,
        );

        expect(screen.getByText("Summary body")).toBeTruthy();

        fireEvent.click(await screen.findByRole("button", { name: "Close panel" }));
        expect(screen.queryByText("Summary body")).toBeNull();

        const tray = screen.getByRole("region", { name: "Minimized and closed panels" });
        fireEvent.click(within(tray).getByRole("button", { name: "Restore Summary Card" }));

        expect(screen.getByText("Summary body")).toBeTruthy();
        expect(document.querySelector("[data-panel-dock-tray]")).toBeNull();
    });

    it("tracks multiple minimized and closed panels independently", () => {
        render(
            <PanelDockProvider>
                <PanelFrame title="Alpha" minimizable closeable defaultMinimized>
                    <div>Alpha body</div>
                </PanelFrame>
                <PanelFrame title="Beta" minimizable closeable defaultClosed>
                    <div>Beta body</div>
                </PanelFrame>
            </PanelDockProvider>,
        );

        const tray = screen.getByRole("region", { name: "Minimized and closed panels" });
        expect(within(tray).getByRole("button", { name: "Restore Alpha" })).toBeTruthy();
        expect(within(tray).getByRole("button", { name: "Restore Beta" })).toBeTruthy();

        fireEvent.click(within(tray).getByRole("button", { name: "Restore Beta" }));
        expect(screen.getByText("Beta body")).toBeTruthy();
        expect(within(tray).getByRole("button", { name: "Restore Alpha" })).toBeTruthy();
        expect(within(tray).queryByRole("button", { name: "Restore Beta" })).toBeNull();
    });

    it("supports standalone PanelDockTray with showTray={false}", () => {
        render(
            <PanelDockProvider showTray={false}>
                <PanelFrame title="Custom" closeable defaultClosed>
                    <div>Custom body</div>
                </PanelFrame>
                <PanelDockTray className="custom-tray" />
            </PanelDockProvider>,
        );

        const tray = screen.getByRole("region", { name: "Minimized and closed panels" });
        expect(tray.className).toContain("custom-tray");
        expect(within(tray).getByRole("button", { name: "Restore Custom" })).toBeTruthy();
    });

    it("groups minimized and closed panels into drawers when reaching 2 of each", () => {
        render(
            <PanelDockProvider>
                <PanelFrame title="Min One" minimizable defaultMinimized>
                    <div>Min One body</div>
                </PanelFrame>
                <PanelFrame title="Min Two" minimizable defaultMinimized>
                    <div>Min Two body</div>
                </PanelFrame>
                <PanelFrame title="Closed One" closeable defaultClosed>
                    <div>Closed One body</div>
                </PanelFrame>
                <PanelFrame title="Closed Two" closeable defaultClosed>
                    <div>Closed Two body</div>
                </PanelFrame>
            </PanelDockProvider>,
        );

        const tray = screen.getByRole("region", { name: "Minimized and closed panels" });
        const minDrawerBtn = within(tray).getByRole("button", { name: "Minimized panels (2)" });
        const closedDrawerBtn = within(tray).getByRole("button", { name: "Closed panels (2)" });

        expect(minDrawerBtn).toBeTruthy();
        expect(closedDrawerBtn).toBeTruthy();

        // Open minimized drawer and restore one item
        fireEvent.click(minDrawerBtn);
        const minDrawer = document.querySelector(
            "[data-panel-dock-drawer='minimized']",
        ) as HTMLElement;
        expect(minDrawer).not.toBeNull();
        fireEvent.click(within(minDrawer).getByRole("button", { name: "Restore Min One" }));

        // Only 1 minimized item remains -> shown inline again
        expect(within(tray).getByRole("button", { name: "Restore Min Two" })).toBeTruthy();
        expect(within(tray).queryByRole("button", { name: "Minimized panels (2)" })).toBeNull();

        // Open closed drawer and restore one item
        fireEvent.click(closedDrawerBtn);
        const closedDrawer = document.querySelector(
            "[data-panel-dock-drawer='closed']",
        ) as HTMLElement;
        expect(closedDrawer).not.toBeNull();
        fireEvent.click(within(closedDrawer).getByRole("button", { name: "Restore Closed One" }));

        expect(screen.getByText("Closed One body")).toBeTruthy();
        expect(within(tray).getByRole("button", { name: "Restore Closed Two" })).toBeTruthy();
    });

    it("uses fallback labels for non-string or empty titles and deduplicates registrations", () => {
        render(
            <PanelDockProvider showTray={false}>
                <DockProbe id="node" title={<span>Node title</span>} registerTwice />
                <DockProbe id="empty" title="" />
                <PanelDockTray groupThreshold={5} />
            </PanelDockProvider>,
        );

        const tray = screen.getByRole("region", { name: "Minimized and closed panels" });
        const restoreButtons = within(tray).getAllByRole("button", { name: "Restore panel" });
        expect(restoreButtons).toHaveLength(2);
        expect(within(tray).getByText("Node title")).toBeTruthy();
        expect(within(tray).getByText("Panel")).toBeTruthy();
    });
});
