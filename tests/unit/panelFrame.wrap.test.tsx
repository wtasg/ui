import * as React from "react";
import { renderToString } from "react-dom/server";
import { render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const WRAP_MODULE = "../../src/packages/ui/src/components/panelFrame.wrap";

describe("panelFrame.wrap cold path", () => {
    beforeEach(() => {
        vi.resetModules();
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it("dynamically loads PanelFrame for fixed and resizable panels after a cold reset", async () => {
        const { wrapWithPanelFrame } = await import(WRAP_MODULE);

        function Harness() {
            return wrapWithPanelFrame(
                { title: "Cold fixed", fixed: "left", resizable: true },
                <div>Cold fixed body</div>,
            );
        }

        render(<Harness />);

        expect(screen.getByText("Cold fixed body")).toBeTruthy();
        await waitFor(() => {
            expect(document.querySelector('[data-panel-mode="left"]')).toBeTruthy();
        });
        expect(document.querySelectorAll("[data-panel-resize-handle]").length).toBeGreaterThan(0);
    });

    it("keeps the child rendered after a transient import failure and retries on remount", async () => {
        const panelFrameModule = "../../src/packages/ui/src/components/PanelFrame";
        vi.doMock(panelFrameModule, () => {
            throw new Error("transient PanelFrame chunk failure");
        });
        const { wrapWithPanelFrame } = await import(WRAP_MODULE);

        function Harness() {
            return wrapWithPanelFrame(
                { title: "Retry panel", closeable: true },
                <div>Retry body</div>,
            );
        }

        const { unmount } = render(<Harness />);
        expect(screen.getByText("Retry body")).toBeTruthy();
        await new Promise((resolve) => setTimeout(resolve, 0));
        expect(screen.getByText("Retry body")).toBeTruthy();
        expect(document.querySelector("[data-panel-header]")).toBeNull();
        unmount();

        vi.doUnmock(panelFrameModule);
        render(<Harness />);
        await waitFor(() => {
            expect(document.querySelector("[data-panel-header]")).toBeTruthy();
        });
    });

    it("renders unwrapped markup during SSR and swaps to PanelFrame on the client", async () => {
        const { wrapWithPanelFrame } = await import(WRAP_MODULE);
        const element = wrapWithPanelFrame(
            { title: "SSR swap", closeable: true },
            <div>SSR swap body</div>,
        );

        const html = renderToString(element);
        expect(html).toContain("SSR swap body");
        expect(html).not.toContain("data-panel-header");
        expect(html).not.toContain("Switched to client rendering");
        expect(html).not.toContain("<!--$!-->");

        render(<Harness element={element} />);
        expect(screen.getByText("SSR swap body")).toBeTruthy();
        await waitFor(() => {
            expect(document.querySelector("[data-panel-header]")).toBeTruthy();
        });
    });
});

function Harness({ element }: { element: React.ReactElement }) {
    return element;
}
