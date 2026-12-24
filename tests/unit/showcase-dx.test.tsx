import * as React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import ts from "typescript";
import { afterEach, describe, expect, it, vi } from "vitest";
import catalogData from "../../docs/catalog.json";
import { DEMO_DX_META } from "../../src/apps/showcase/src/App";
import { CodeBlock, DemoDxToolbar } from "../../src/apps/showcase/src/components/ShowcaseUI";
import { GlobalCommandPalette } from "../../src/apps/showcase/src/components/GlobalCommandPalette";

afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
});

describe("showcase DemoDxToolbar & CodeBlock", () => {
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

    it("preserves contextual accessible name on CodeBlock copy button", async () => {
        const writeText = vi.fn().mockResolvedValue(undefined);
        Object.assign(navigator, {
            clipboard: { writeText },
        });

        render(<CodeBlock code="npm install @wtasnorg/ui" label="Install" />);

        const copyButton = screen.getByRole("button", { name: "Copy Install" });
        expect(copyButton.textContent).toBe("Copy");

        fireEvent.click(copyButton);
        await waitFor(() => expect(writeText).toHaveBeenCalledWith("npm install @wtasnorg/ui"));
        expect(screen.getByRole("button", { name: "Install copied" }).textContent).toBe("Copied");
    });
});

describe("DEMO_DX_META integrity", () => {
    it("references real catalog modules, story IDs, and exported symbols", () => {
        const byDocName = new Map(catalogData.modules.map((mod) => [mod.docName, mod]));
        const exportCategoryByName = new Map<string, Set<string>>();
        const componentPropTables = new Map<
            string,
            { required: Set<string>; allowed: Set<string> }
        >();
        for (const mod of catalogData.modules) {
            for (const entry of mod.exports) {
                const cats = exportCategoryByName.get(entry.name) ?? new Set<string>();
                cats.add(mod.category);
                exportCategoryByName.set(entry.name, cats);
            }
            for (const table of mod.props) {
                const info = componentPropTables.get(table.name) ?? {
                    required: new Set<string>(),
                    allowed: new Set<string>(),
                };
                for (const prop of table.props) {
                    info.allowed.add(prop.name);
                    if (prop.required) {
                        info.required.add(prop.name);
                    }
                }
                componentPropTables.set(table.name, info);
            }
        }

        const parseJsxSnippets = (code: string) => {
            const source = ts.createSourceFile(
                "snippet.tsx",
                `const __snippet = (${code});`,
                ts.ScriptTarget.Latest,
                true,
                ts.ScriptKind.TSX,
            );
            const elements: Array<{
                tag: string;
                attrs: string[];
                hasChildren: boolean;
            }> = [];
            const visit = (node: ts.Node) => {
                if (ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node)) {
                    const opening = ts.isJsxElement(node) ? node.openingElement : node;
                    elements.push({
                        tag: opening.tagName.getText(source),
                        attrs: opening.attributes.properties
                            .filter(ts.isJsxAttribute)
                            .map((attr) => attr.name.getText(source)),
                        hasChildren: ts.isJsxElement(node) && node.children.length > 0,
                    });
                }
                ts.forEachChild(node, visit);
            };
            visit(source);
            return elements;
        };

        for (const [routeKey, meta] of Object.entries(DEMO_DX_META)) {
            const mod = byDocName.get(meta.docName);
            expect(mod, `${routeKey}: missing docName ${meta.docName}`).toBeTruthy();
            if (meta.storyId) {
                expect(mod?.storyId, `${routeKey}: storyId mismatch`).toBe(meta.storyId);
            }
            expect(
                meta.exampleCode.trim().length,
                `${routeKey}: empty exampleCode`,
            ).toBeGreaterThan(0);

            const openBrace = meta.importStatement.indexOf("{");
            const closeBrace = meta.importStatement.indexOf("}");
            const fromQuote = meta.importStatement.indexOf('"@wtasnorg/ui');
            expect(openBrace, `${routeKey}: missing '{'`).toBeGreaterThan(-1);
            expect(closeBrace, `${routeKey}: missing '}'`).toBeGreaterThan(openBrace);
            expect(fromQuote, `${routeKey}: missing @wtasnorg/ui specifier`).toBeGreaterThan(
                closeBrace,
            );
            const names = meta.importStatement
                .slice(openBrace + 1, closeBrace)
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean);
            const endQuote = meta.importStatement.indexOf('"', fromQuote + 1);
            const specifier = meta.importStatement.slice(fromQuote + 1, endQuote);
            const subpath =
                specifier === "@wtasnorg/ui" ? null : specifier.slice("@wtasnorg/ui/".length);

            for (const symbol of names) {
                const cats = exportCategoryByName.get(symbol);
                expect(cats, `${routeKey}: unknown export ${symbol}`).toBeTruthy();
                if (subpath) {
                    expect(
                        cats!.has(subpath),
                        `${routeKey}: ${symbol} is not exported from @wtasnorg/ui/${subpath}`,
                    ).toBe(true);
                }
            }

            const snippets = parseJsxSnippets(meta.exampleCode);
            expect(snippets.length, `${routeKey}: exampleCode has no JSX element`).toBeGreaterThan(
                0,
            );
            for (const snippet of snippets) {
                expect(
                    names.includes(snippet.tag),
                    `${routeKey}: example uses unimported component ${snippet.tag}`,
                ).toBe(true);
                const table = componentPropTables.get(snippet.tag);
                expect(table, `${routeKey}: no catalog props for ${snippet.tag}`).toBeTruthy();
                for (const attr of snippet.attrs) {
                    const isGlobal =
                        attr === "key" ||
                        attr === "style" ||
                        attr === "role" ||
                        attr.startsWith("aria-") ||
                        attr.startsWith("data-");
                    expect(
                        table!.allowed.has(attr) || isGlobal,
                        `${routeKey}: ${snippet.tag} does not accept prop ${attr}`,
                    ).toBe(true);
                }
                for (const required of table!.required) {
                    if (required === "children") {
                        expect(
                            snippet.hasChildren,
                            `${routeKey}: ${snippet.tag} requires children`,
                        ).toBe(true);
                    } else {
                        expect(
                            snippet.attrs.includes(required),
                            `${routeKey}: ${snippet.tag} missing required prop ${required}`,
                        ).toBe(true);
                    }
                }
            }
        }
    });
});

describe("showcase GlobalCommandPalette & cache hook", () => {
    it("loads search-index entries, lists Theme Studio presets, and navigates", async () => {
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
        expect(screen.getByText("Theme Studio — Ocean preset")).toBeTruthy();
        expect(screen.getByText("Theme Studio — Emerald preset")).toBeTruthy();
        expect(screen.getByText("Open Storybook workbench")).toBeTruthy();

        fireEvent.click(screen.getByText("Theme Studio — Emerald preset"));
        expect(onNavigate).toHaveBeenCalledWith("#/theme-studio?preset=Emerald");

        fireEvent.click(buttonItem);
        expect(onNavigate).toHaveBeenCalledWith("#/component/Button");
    });

    it("syncs cached search index when re-enabled after closing mid-flight", async () => {
        vi.resetModules();
        const { useSearchIndex: freshUseSearchIndex } =
            await import("../../src/apps/showcase/src/catalog");
        let resolveFetch!: (value: unknown) => void;
        vi.stubGlobal(
            "fetch",
            vi.fn(
                () =>
                    new Promise((resolve) => {
                        resolveFetch = resolve;
                    }),
            ),
        );

        function Harness({ enabled }: { enabled: boolean }) {
            const { index } = freshUseSearchIndex(enabled);
            return <div data-testid="state">{index ? `loaded:${index.count}` : "loading"}</div>;
        }

        const { rerender } = render(<Harness enabled={true} />);
        expect(screen.getByTestId("state").textContent).toBe("loading");

        // Close before fetch resolves
        rerender(<Harness enabled={false} />);

        resolveFetch({
            ok: true,
            json: async () => ({
                apiVersion: "1",
                packageVersion: "0.9.0",
                count: 42,
                entries: [],
            }),
        });
        await Promise.resolve();
        await Promise.resolve();

        // Reopen: must sync from cache instead of staying stuck on "loading"
        rerender(<Harness enabled={true} />);
        await waitFor(() => expect(screen.getByTestId("state").textContent).toBe("loaded:42"));
    });
});
