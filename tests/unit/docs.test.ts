// @vitest-environment node
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
// @ts-expect-error - docs tooling is plain ESM JavaScript
import { DOCS_DIR, generateDocs } from "../../scripts/generate-docs.js";
// @ts-expect-error - docs tooling is plain ESM JavaScript
import { loadPublicModules } from "../../scripts/lib/public-api.js";
// @ts-expect-error - docs tooling is plain ESM JavaScript
import { loadComponentProps } from "../../scripts/lib/props.js";
// @ts-expect-error - docs tooling is plain ESM JavaScript
import { buildCatalogSchema, validateCatalog } from "../../scripts/lib/catalog-schema.js";
// @ts-expect-error - docs tooling is plain ESM JavaScript
import { estimateTokens } from "../../scripts/lib/llms.js";
// @ts-expect-error - docs tooling is plain ESM JavaScript
import { copyAgentDocs, rewriteRootLlmsLinks } from "../../scripts/copy-agent-docs.js";

type ExtractedProp = {
    name: string;
    type: string;
    required: boolean;
    description: string;
};

type ExtractedComponent = {
    name: string;
    props: ExtractedProp[];
    inheritsDomAttributes: boolean;
};

describe("component prop extraction", () => {
    it("keeps branch-specific props from discriminated unions", () => {
        const propsByModule = loadComponentProps(loadPublicModules());
        const accordion = (propsByModule.get("Accordion") as ExtractedComponent[]).find(
            (component) => component.name === "Accordion",
        );

        expect(accordion).toBeDefined();
        if (!accordion) {
            throw new Error("Accordion props were not extracted");
        }

        const propsByName = new Map(accordion.props.map((prop) => [prop.name, prop]));

        // `collapsible` only exists on AccordionSingleProps, so the shared
        // property list used to drop it entirely. It must appear as optional.
        expect(propsByName.get("collapsible")).toMatchObject({
            type: "boolean",
            required: false,
        });

        // `type` exists on every union branch and is required in all of them.
        expect(propsByName.get("type")).toMatchObject({
            type: '"multiple" | "single"',
            required: true,
        });
    }, 60000);
});

describe("documentation generator", () => {
    let docsDirectory: string;

    beforeEach(() => {
        docsDirectory = fs.mkdtempSync(path.join(os.tmpdir(), "wtasg-docs-"));
    });

    afterEach(() => {
        fs.rmSync(docsDirectory, { recursive: true, force: true });
    });

    it("writes deterministic module docs and the catalog", () => {
        const first = generateDocs({ docsDir: docsDirectory });

        expect(first.generated).toBeGreaterThan(20);
        expect(first.removed).toBe(0);
        expect(first.differences).toEqual([]);

        const catalogPath = path.join(docsDirectory, "catalog.json");
        const catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
        expect(catalog.version).toBe(1);
        expect(Array.isArray(catalog.modules)).toBe(true);
        expect(catalog.modules.length).toBe(first.generated);

        const buttonDoc = fs.readFileSync(path.join(docsDirectory, "Button.md"), "utf8");
        expect(buttonDoc).toContain("# Button Component");
        expect(buttonDoc).toContain("## Usage Example");
        expect(buttonDoc).toContain("## Props");
        expect(buttonDoc).toContain("| `priority` |");

        const hookDoc = fs.readFileSync(path.join(docsDirectory, "useMediaQuery.md"), "utf8");
        expect(hookDoc).toContain("# useMediaQuery Hook");

        const readTree = (root: string): Map<string, string> => {
            const entries = new Map<string, string>();
            const walk = (dir: string) => {
                for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
                    const full = path.join(dir, entry.name);
                    if (entry.isDirectory()) {
                        walk(full);
                    } else if (entry.isFile()) {
                        entries.set(path.relative(root, full), fs.readFileSync(full, "utf8"));
                    }
                }
            };
            walk(root);
            return entries;
        };

        const snapshot = readTree(docsDirectory);
        const second = generateDocs({ docsDir: docsDirectory });

        expect(second.generated).toBe(first.generated);
        expect(second.removed).toBe(0);
        for (const [file, contents] of snapshot) {
            expect(fs.readFileSync(path.join(docsDirectory, file), "utf8")).toBe(contents);
        }
    }, 60000);

    it("removes stale markdown docs and stale api/v1 files but leaves unrelated files alone", () => {
        generateDocs({ docsDir: docsDirectory });
        fs.writeFileSync(path.join(docsDirectory, "Stale.md"), "outdated\n", "utf8");
        fs.writeFileSync(
            path.join(docsDirectory, "api", "v1", "modules", "StaleTest.json"),
            "{}\n",
            "utf8",
        );
        fs.writeFileSync(path.join(docsDirectory, "notes.txt"), "keep\n", "utf8");

        const checkResult = generateDocs({ docsDir: docsDirectory, check: true });
        expect(checkResult.differences.join("\n")).toContain("StaleTest.json is stale");

        const result = generateDocs({ docsDir: docsDirectory });

        expect(result.removed).toBe(2);
        expect(fs.existsSync(path.join(docsDirectory, "Stale.md"))).toBe(false);
        expect(
            fs.existsSync(path.join(docsDirectory, "api", "v1", "modules", "StaleTest.json")),
        ).toBe(false);
        expect(fs.readFileSync(path.join(docsDirectory, "notes.txt"), "utf8")).toBe("keep\n");
    }, 60000);

    it("reports missing, stale, and out-of-date files in check mode without writing", () => {
        generateDocs({ docsDir: docsDirectory });
        fs.appendFileSync(path.join(docsDirectory, "Button.md"), "edited by hand\n", "utf8");
        fs.writeFileSync(path.join(docsDirectory, "Stale.md"), "stale\n", "utf8");
        fs.rmSync(path.join(docsDirectory, "catalog.json"));

        const result = generateDocs({ docsDir: docsDirectory, check: true });
        const differences = result.differences.join("\n");

        expect(result.removed).toBe(0);
        expect(differences).toContain("catalog.json is missing");
        expect(differences).toContain("Button.md is out of date");
        expect(differences).toContain("Stale.md is stale");
        expect(fs.existsSync(path.join(docsDirectory, "catalog.json"))).toBe(false);
        expect(fs.existsSync(path.join(docsDirectory, "Stale.md"))).toBe(true);
    }, 60000);

    it("respects custom catalog paths in write and check modes", () => {
        const customCatalogPath = path.join(docsDirectory, "meta", "custom-catalog.json");

        const written = generateDocs({ docsDir: docsDirectory, catalogPath: customCatalogPath });
        expect(written.generated).toBeGreaterThan(20);
        expect(fs.existsSync(customCatalogPath)).toBe(true);
        expect(
            generateDocs({
                docsDir: docsDirectory,
                catalogPath: customCatalogPath,
                check: true,
            }).differences,
        ).toEqual([]);

        fs.appendFileSync(customCatalogPath, "edited by hand\n", "utf8");

        const result = generateDocs({
            docsDir: docsDirectory,
            catalogPath: customCatalogPath,
            check: true,
        });
        const differences = result.differences.join("\n");

        expect(result.differences).toHaveLength(1);
        expect(differences).toMatch(/meta[\\/]custom-catalog\.json is out of date/);
    }, 60000);

    it("keeps committed documentation in sync with source metadata and types", () => {
        const result = generateDocs({ docsDir: DOCS_DIR, check: true });

        expect(result.differences).toEqual([]);
        expect(result.generated).toBeGreaterThan(20);
    }, 60000);
});

describe("enriched catalog metadata and schema", () => {
    it("produces a valid enriched catalog with import paths, tokens, and recipes", () => {
        const catalogPath = path.join(DOCS_DIR, "catalog.json");
        const schemaPath = path.join(DOCS_DIR, "catalog.schema.json");
        const catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
        const schema = JSON.parse(fs.readFileSync(schemaPath, "utf8"));

        expect(validateCatalog(catalog)).toEqual([]);
        expect(schema).toEqual(buildCatalogSchema());
        expect(schema.$schema).toBe("https://json-schema.org/draft/2020-12/schema");
        expect(catalog.schemaVersion).toBe("1.1.0");
        expect(catalog.packageName).toBe("@wtasnorg/ui");
        expect(catalog.recipes.length).toBeGreaterThanOrEqual(5);
        expect(Object.keys(catalog.tokens.modes)).toEqual([
            "light",
            "dark",
            "highContrast",
            "darkHighContrast",
        ]);
        for (const mode of Object.values(catalog.tokens.modes) as Record<string, string>[]) {
            expect(Object.keys(mode).length).toBeGreaterThan(0);
        }
        expect(Object.keys(catalog.tokens.semanticColors).length).toBeGreaterThan(0);
        expect(Object.keys(catalog.tokens.palette.primary).length).toBeGreaterThan(0);
        expect(Object.keys(catalog.tokens.palette.accent).length).toBeGreaterThan(0);
        expect(Object.keys(catalog.tokens.shadows).length).toBeGreaterThan(0);
        expect(Object.keys(catalog.tokens.animations).length).toBeGreaterThan(0);

        const button = catalog.modules.find((mod: { docName: string }) => mod.docName === "Button");
        expect(button).toMatchObject({
            importPath: "@wtasnorg/ui/primitives/Button",
            categoryImportPath: "@wtasnorg/ui/primitives",
            docsUrl: "docs/Button.md",
            apiUrl: "api/v1/modules/Button.json",
        });

        const authValidation = catalog.modules.find(
            (mod: { docName: string }) => mod.docName === "auth.validation",
        );
        expect(authValidation?.peerDependencies).toContainEqual({
            name: "zod",
            optional: true,
        });

        const dialog = catalog.modules.find((mod: { docName: string }) => mod.docName === "Dialog");
        expect(dialog?.clientBoundary).toBe(true);
        expect(dialog?.subcomponents.length).toBeGreaterThan(0);
        expect(catalog.modules.some((mod: { tokens: string[] }) => mod.tokens.length > 0)).toBe(
            true,
        );
    });

    it("rejects unsafe URLs, empty/invalid recipe code, and unknown module references", () => {
        const catalog = JSON.parse(fs.readFileSync(path.join(DOCS_DIR, "catalog.json"), "utf8"));
        const mutated = structuredClone(catalog);
        mutated.modules[0].docsUrl = "../secrets.md";
        mutated.modules[0].apiUrl = ["javascript", "alert(1)"].join(":");
        mutated.recipes.push({
            id: "bad-recipe",
            title: "Bad",
            description: "Invalid ref",
            modules: ["DoesNotExist"],
            importPath: "@wtasnorg/ui/primitives",
            code: "",
        });
        mutated.recipes.push({
            id: "hallucinated-import",
            title: "Hallucinated",
            description: "Invalid import symbol",
            modules: ["Button"],
            importPath: "@wtasnorg/ui/primitives",
            code: 'import { NonExistentWidget } from "@wtasnorg/ui/primitives";',
        });
        mutated.recipes.push({
            id: "wrong-path-import",
            title: "Wrong path",
            description: "Valid symbol imported from wrong category barrel",
            modules: ["Button"],
            importPath: "@wtasnorg/ui/billing",
            code: 'import { Button } from "@wtasnorg/ui/billing";',
        });

        const errors = validateCatalog(mutated);
        expect(errors.some((msg: string) => msg.includes("unsafe docsUrl"))).toBe(true);
        expect(errors.some((msg: string) => msg.includes("unsafe apiUrl"))).toBe(true);
        expect(errors.some((msg: string) => msg.includes("DoesNotExist"))).toBe(true);
        expect(errors.some((msg: string) => msg.includes("empty code"))).toBe(true);
        expect(errors.some((msg: string) => msg.includes("NonExistentWidget"))).toBe(true);
        expect(
            errors.some(
                (msg: string) => msg.includes("Button") && msg.includes("@wtasnorg/ui/billing"),
            ),
        ).toBe(true);
    });
});

describe("agent-friendly artifacts (llms.txt, AGENTS.md, rules pack)", () => {
    it("generates concise llms.txt with valid relative links and full reference", () => {
        const llmsPath = path.join(DOCS_DIR, "llms.txt");
        const llmsFullPath = path.join(DOCS_DIR, "llms-full.txt");
        const llms = fs.readFileSync(llmsPath, "utf8");
        const llmsFull = fs.readFileSync(llmsFullPath, "utf8");

        expect(llms).toContain("# @wtasnorg/ui");
        expect(llms).toContain("@wtasnorg/ui/styles.css");
        expect(llms).toContain("optional");
        expect(estimateTokens(llms)).toBeLessThan(12000);
        expect(llmsFull.length).toBeGreaterThan(llms.length);
        expect(llmsFull).toContain("## Recipe Code Snippets");
        expect(llmsFull).toContain("## Module References");

        const linkMatches = [...llms.matchAll(/\]\(\.\/([^)]+)\)/g)];
        expect(linkMatches.length).toBeGreaterThan(120);
        for (const match of linkMatches) {
            const target = path.join(DOCS_DIR, match[1]);
            expect(fs.existsSync(target), `broken llms.txt link: ${match[1]}`).toBe(true);
        }
    });

    it("ships repository AGENTS.md and consumer agent rules templates", () => {
        const repoRoot = path.resolve(DOCS_DIR, "..");
        expect(fs.existsSync(path.join(repoRoot, "AGENTS.md"))).toBe(true);
        expect(fs.existsSync(path.join(repoRoot, "examples", "agent-rules", "README.md"))).toBe(
            true,
        );
        expect(
            fs.existsSync(path.join(repoRoot, "examples", "agent-rules", "wtasnorg-ui.mdc")),
        ).toBe(true);
    });

    it("copies agent docs to output dir with zero broken links in root and docs copies", () => {
        const tmpOut = fs.mkdtempSync(path.join(os.tmpdir(), "wtasg-agent-out-"));
        try {
            // Simulate Vite's static catalog.json emission at the site root.
            fs.copyFileSync(path.join(DOCS_DIR, "catalog.json"), path.join(tmpOut, "catalog.json"));
            const { copiedMarkdown } = copyAgentDocs({ docsDir: DOCS_DIR, outDir: tmpOut });
            expect(copiedMarkdown).toBeGreaterThan(100);

            expect(rewriteRootLlmsLinks("[Button](./Button.md)")).toBe(
                "[Button](./docs/Button.md)",
            );
            expect(rewriteRootLlmsLinks("[Catalog](./catalog.json)")).toBe(
                "[Catalog](./catalog.json)",
            );
            expect(rewriteRootLlmsLinks("[Schema](./catalog.schema.json)")).toBe(
                "[Schema](./docs/catalog.schema.json)",
            );
            expect(rewriteRootLlmsLinks("[Already](./docs/Button.md)")).toBe(
                "[Already](./docs/Button.md)",
            );

            for (const relFile of [
                "llms.txt",
                "llms-full.txt",
                path.join("docs", "llms.txt"),
                path.join("docs", "llms-full.txt"),
            ]) {
                const filePath = path.join(tmpOut, relFile);
                const content = fs.readFileSync(filePath, "utf8");
                const baseDir = path.dirname(filePath);
                const links = [...content.matchAll(/\]\(\.\/([^)]+)\)/g)].map((m) => m[1]);
                expect(links.length).toBeGreaterThan(120);
                for (const target of links) {
                    expect(
                        fs.existsSync(path.join(baseDir, target)),
                        `broken link in ${relFile}: ./${target}`,
                    ).toBe(true);
                }
            }
        } finally {
            fs.rmSync(tmpOut, { recursive: true, force: true });
        }
    });
});
