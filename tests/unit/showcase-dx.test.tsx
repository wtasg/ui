import * as React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { DemoDxToolbar } from "../../src/apps/showcase/src/components/ShowcaseUI";
import { GlobalCommandPalette } from "../../src/apps/showcase/src/components/GlobalCommandPalette";

describe("showcase DemoDxToolbar", () => {
    it("renders copy-import, copy-TSX, and quick-links to Storybook, .md, and .json", async () => {
        const writeText = vi.fn().mockResolvedValue(undefined);
        Object.assign(navigator, {
            clipboard: { writeText },
        });

        render(
            <DemoDxToolbar
                importStatement='import { Button } from "@wtasnorg/ui/primitives/Button";'
                exampleCode="<Button>Save</Button>"
                docName="Button"
                storyId="primitives-button--docs"
            />,
        );

        expect(
            screen.getByText('import { Button } from "@wtasnorg/ui/primitives/Button";'),
        ).toBeTruthy();

        fireEvent.click(screen.getByRole("button", { name: "Copy import" }));
        await waitFor(() =>
            expect(writeText).toHaveBeenCalledWith(
                'import { Button } from "@wtasnorg/ui/primitives/Button";',
            ),
        );

        fireEvent.click(screen.getByRole("button", { name: "Copy TSX" }));
        await waitFor(() => expect(writeText).toHaveBeenCalledWith("<Button>Save</Button>"));

        expect(screen.getByRole("link", { name: "Storybook ↗" }).getAttribute("href")).toContain(
            "primitives-button--docs",
        );
        expect(screen.getByRole("link", { name: ".md ↗" }).getAttribute("href")).toContain(
            "Button.md",
        );
        expect(screen.getByRole("link", { name: ".json ↗" }).getAttribute("href")).toContain(
            "Button.json",
        );
    });
});

describe("showcase GlobalCommandPalette", () => {
    it("loads search-index entries and navigates when an item is selected", async () => {
        const onNavigate = vi.fn();
        const onOpenChange = vi.fn();
        const mockFetch = vi.fn().mockResolvedValue({
            ok: true,
            json: async () => ({
                apiVersion: "1",
                packageVersion: "0.9.0",
                count: 1,
                entries: [
                    {
                        docName: "Button",
                        category: "primitives",
                        status: "stable",
                        importPath: "@wtasnorg/ui/primitives/Button",
                        clientBoundary: true,
                        keywords: ["button"],
                        propNames: ["priority"],
                        summary: "Primary action button component.",
                        apiUrl: "api/v1/modules/Button.json",
                        docsUrl: "docs/Button.md",
                        storybookUrl: "storybook/?path=/docs/primitives-button--docs",
                    },
                ],
            }),
        });
        vi.stubGlobal("fetch", mockFetch);

        render(
            <GlobalCommandPalette
                open={true}
                onOpenChange={onOpenChange}
                onNavigate={onNavigate}
            />,
        );

        const buttonItem = await screen.findByText("Button");
        expect(buttonItem).toBeTruthy();
        expect(screen.getByText("Theme Studio — Light & Dark preview")).toBeTruthy();
        expect(screen.getByText("Open Storybook workbench")).toBeTruthy();

        fireEvent.click(buttonItem);
        expect(onNavigate).toHaveBeenCalledWith("#/component/Button");

        vi.unstubAllGlobals();
    });
});
