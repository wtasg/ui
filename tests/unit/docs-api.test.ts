// @vitest-environment node
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import type { AddressInfo } from "node:net";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
// @ts-expect-error - docs tooling is plain ESM JavaScript
import { DOCS_DIR } from "../../scripts/generate-docs.js";
// @ts-expect-error - docs tooling is plain ESM JavaScript
import { searchDocsIndex } from "../../scripts/lib/docs-api.js";
// @ts-expect-error - docs tooling is plain ESM JavaScript
import { createDocsApiServer } from "../../scripts/serve-docs-api.js";
// @ts-expect-error - docs tooling is plain ESM JavaScript
import { copyAgentDocs } from "../../scripts/copy-agent-docs.js";

const API_DIR = path.join(DOCS_DIR, "api", "v1");

describe("versioned static Docs API", () => {
    it("generates index, categories, modules, tokens, recipes, search-index, and openapi.json", () => {
        for (const fileName of [
            "index.json",
            "tokens.json",
            "recipes.json",
            "search-index.json",
            "openapi.json",
        ]) {
            expect(fs.existsSync(path.join(API_DIR, fileName)), `missing ${fileName}`).toBe(true);
        }

        const index = JSON.parse(fs.readFileSync(path.join(API_DIR, "index.json"), "utf8"));
        const openapi = JSON.parse(fs.readFileSync(path.join(API_DIR, "openapi.json"), "utf8"));
        const button = JSON.parse(
            fs.readFileSync(path.join(API_DIR, "modules", "Button.json"), "utf8"),
        );

        expect(index.apiVersion).toBe("v1");
        expect(index.baseUrl).toBe("https://wtasg.github.io/ui/");
        expect(index.stats.modules).toBe(index.modules.length);
        expect(index.modules.length).toBeGreaterThan(100);
        expect(openapi.openapi).toBe("3.1.0");
        expect(Object.keys(openapi.components.schemas)).toEqual(
            expect.arrayContaining([
                "DocsApiIndex",
                "CategoryResponse",
                "ModuleResponse",
                "TokensResponse",
                "RecipesResponse",
                "SearchIndexResponse",
                "SearchResponse",
            ]),
        );
        expect(Object.keys(openapi.paths)).toEqual(
            expect.arrayContaining([
                "/api/v1/index.json",
                "/api/v1/categories/{id}.json",
                "/api/v1/modules/{docName}.json",
                "/api/v1/tokens.json",
                "/api/v1/recipes.json",
                "/api/v1/search-index.json",
                "/api/v1/openapi.json",
                "/api/v1/search",
            ]),
        );

        expect(button.importPath).toBe("@wtasnorg/ui/primitives/Button");
        expect(typeof button.markdown).toBe("string");
        expect(button.markdown).toContain("# Button Component");

        for (const category of index.categories) {
            expect(fs.existsSync(path.join(DOCS_DIR, category.apiUrl))).toBe(true);
        }
    });

    it("ranks and filters search index entries deterministically", () => {
        const searchIndex = JSON.parse(
            fs.readFileSync(path.join(API_DIR, "search-index.json"), "utf8"),
        );
        const buttonResults = searchDocsIndex(searchIndex.entries, {
            q: "button",
            category: "primitives",
            limit: 5,
        });
        expect(buttonResults.length).toBeGreaterThan(0);
        expect(buttonResults[0].docName).toBe("Button");

        const filtered = searchDocsIndex(searchIndex.entries, {
            category: "auth",
            status: "stable",
        });
        expect(filtered.every((item: { category: string }) => item.category === "auth")).toBe(true);
    });

    it("copies api/v1 artifacts cleanly into the deployment output directory", () => {
        const tmpOut = fs.mkdtempSync(path.join(os.tmpdir(), "wtasg-api-out-"));
        try {
            const { copiedApiFiles } = copyAgentDocs({ docsDir: DOCS_DIR, outDir: tmpOut });
            expect(copiedApiFiles).toBeGreaterThan(130);
            expect(fs.existsSync(path.join(tmpOut, "api", "v1", "index.json"))).toBe(true);
            expect(fs.existsSync(path.join(tmpOut, "api", "v1", "openapi.json"))).toBe(true);
            expect(fs.existsSync(path.join(tmpOut, "api", "v1", "modules", "Button.json"))).toBe(
                true,
            );
        } finally {
            fs.rmSync(tmpOut, { recursive: true, force: true });
        }
    });
});

describe("serve-docs-api local server", () => {
    const server = createDocsApiServer({ apiDir: API_DIR, host: "127.0.0.1", port: 0 });
    let baseUrl = "";

    beforeAll(async () => {
        await new Promise<void>((resolve) => {
            server.listen(0, "127.0.0.1", () => resolve());
        });
        const address = server.address() as AddressInfo;
        baseUrl = `http://127.0.0.1:${address.port}`;
    });

    afterAll(async () => {
        await new Promise<void>((resolve, reject) => {
            server.close((err?: Error) => (err ? reject(err) : resolve()));
        });
    });

    it("serves static endpoints, dynamic search, and CORS preflight", async () => {
        const indexRes = await fetch(`${baseUrl}/api/v1/index.json`);
        expect(indexRes.status).toBe(200);
        expect(indexRes.headers.get("access-control-allow-origin")).toBe("*");
        const index = (await indexRes.json()) as { apiVersion: string };
        expect(index.apiVersion).toBe("v1");

        const searchRes = await fetch(`${baseUrl}/api/v1/search?q=datagrid&category=primitives`);
        expect(searchRes.status).toBe(200);
        const searchBody = (await searchRes.json()) as {
            count: number;
            results: Array<{ docName: string }>;
        };
        expect(searchBody.count).toBeGreaterThan(0);
        expect(searchBody.results[0].docName).toBe("DataGrid");

        const preflight = await fetch(`${baseUrl}/api/v1/search`, { method: "OPTIONS" });
        expect(preflight.status).toBe(204);
        expect(preflight.headers.get("access-control-allow-origin")).toBe("*");
    });

    it("rejects path traversal and unsupported methods", async () => {
        const traversal = await fetch(`${baseUrl}/api/v1/..%2F..%2Fpackage.json`);
        expect(traversal.status).toBe(404);

        const postRes = await fetch(`${baseUrl}/api/v1/index.json`, { method: "POST" });
        expect(postRes.status).toBe(405);
    });
});
