// @vitest-environment node
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
// @ts-expect-error - MCP server is plain ESM JavaScript
import { createMcpHandler } from "../../src/packages/mcp/server.js";

const { handleMessage } = createMcpHandler();

const VALID_INIT_PARAMS = {
    protocolVersion: "2024-11-05",
    capabilities: {},
    clientInfo: { name: "test-client", version: "1.0.0" },
};

describe("MCP server protocol handler", () => {
    it("initializes with single honest protocol version, pings, and lists all 7 tools", () => {
        const initDefault = handleMessage({
            jsonrpc: "2.0",
            id: 1,
            method: "initialize",
            params: VALID_INIT_PARAMS,
        });
        expect(initDefault.result.serverInfo.name).toBe("@wtasnorg/ui-mcp");
        expect(initDefault.result.protocolVersion).toBe("2024-11-05");
        expect(initDefault.result.capabilities).toEqual({ tools: {}, resources: {} });

        const initNewer = handleMessage({
            jsonrpc: "2.0",
            id: 2,
            method: "initialize",
            params: { ...VALID_INIT_PARAMS, protocolVersion: "2025-06-18" },
        });
        expect(initNewer.result.protocolVersion).toBe("2024-11-05");

        // Invalid initialize params return -32602
        expect(handleMessage({ jsonrpc: "2.0", id: 3, method: "initialize" }).error.code).toBe(
            -32602,
        );
        expect(
            handleMessage({
                jsonrpc: "2.0",
                id: 4,
                method: "initialize",
                params: { protocolVersion: "2024-11-05" },
            }).error.code,
        ).toBe(-32602);

        // Invalid RequestId and missing/non-string method return -32600
        for (const badId of [null, true, 1.5]) {
            expect(handleMessage({ jsonrpc: "2.0", id: badId, method: "ping" }).error.code).toBe(
                -32600,
            );
        }
        expect(handleMessage({ jsonrpc: "2.0", id: 5 }).error.code).toBe(-32600);
        expect(handleMessage({ jsonrpc: "2.0", id: 6, method: 42 }).error.code).toBe(-32600);

        expect(handleMessage({ jsonrpc: "2.0", id: 7, method: "ping" }).result).toEqual({});
        expect(handleMessage({ jsonrpc: "2.0", method: "notifications/initialized" })).toBeNull();

        expect(
            handleMessage({ jsonrpc: "2.0", id: 10, method: "tools/list", params: "bad" }).error
                .code,
        ).toBe(-32602);
        expect(
            handleMessage({
                jsonrpc: "2.0",
                id: 11,
                method: "resources/list",
                params: { cursor: 9 },
            }).error.code,
        ).toBe(-32602);

        const list = handleMessage({ jsonrpc: "2.0", id: 8, method: "tools/list" });
        const names = list.result.tools.map((tool: { name: string }) => tool.name);
        expect(names).toEqual([
            "search_components",
            "get_component",
            "list_categories",
            "get_tokens",
            "get_recipe",
            "validate_imports",
            "get_migration_guide",
        ]);
    });

    it("does not import public-api.js or typescript and consumes shared presets/search-index", () => {
        const source = fs.readFileSync(
            path.resolve(process.cwd(), "src/packages/mcp/server.js"),
            "utf-8",
        );
        expect(source).not.toContain("public-api.js");
        expect(source).not.toContain('from "typescript"');
        expect(source).not.toContain("THEME_PRESETS");

        const searchIndex = JSON.parse(
            fs.readFileSync(path.resolve(process.cwd(), "docs/api/v1/search-index.json"), "utf-8"),
        );
        const buttonEntry = searchIndex.entries.find(
            (e: { docName: string }) => e.docName === "Button",
        );
        expect(buttonEntry.propNames).toContain("fullWidth");

        const tokensApi = JSON.parse(
            fs.readFileSync(path.resolve(process.cwd(), "docs/api/v1/tokens.json"), "utf-8"),
        );
        expect(tokensApi.presets.length).toBe(4);
    });

    it("searches by prop names via docs/api/v1/search-index.json", () => {
        const search = handleMessage({
            jsonrpc: "2.0",
            id: 1,
            method: "tools/call",
            params: {
                name: "search_components",
                arguments: { query: "fullWidth", limit: 10 },
            },
        });
        const payload = JSON.parse(search.result.content[0].text);
        expect(payload.count).toBeGreaterThan(0);
        expect(payload.results.some((r: { docName: string }) => r.docName === "Button")).toBe(true);
    });

    it("enforces JSON-RPC -32602 for invalid params, unknown tools, and bad schema args", () => {
        expect(
            handleMessage({
                jsonrpc: "2.0",
                id: 1,
                method: "tools/call",
                params: { name: "does_not_exist" },
            }).error.code,
        ).toBe(-32602);

        expect(
            handleMessage({
                jsonrpc: "2.0",
                id: 2,
                method: "tools/call",
                params: "bad-params",
            }).error.code,
        ).toBe(-32602);

        for (const badMode of ["__proto__", "constructor", "toString"]) {
            expect(
                handleMessage({
                    jsonrpc: "2.0",
                    id: 3,
                    method: "tools/call",
                    params: { name: "get_tokens", arguments: { mode: badMode } },
                }).error.code,
                `expected -32602 for mode=${badMode}`,
            ).toBe(-32602);
        }

        expect(
            handleMessage({
                jsonrpc: "2.0",
                id: 4,
                method: "tools/call",
                params: { name: "get_tokens", arguments: { extra: true } },
            }).error.code,
        ).toBe(-32602);

        expect(
            handleMessage({
                jsonrpc: "2.0",
                id: 5,
                method: "tools/call",
                params: {
                    name: "search_components",
                    arguments: { query: "btn", category: "bogus" },
                },
            }).error.code,
        ).toBe(-32602);

        expect(
            handleMessage({
                jsonrpc: "2.0",
                id: 6,
                method: "tools/call",
                params: { name: "search_components", arguments: { query: "btn", limit: 999 } },
            }).error.code,
        ).toBe(-32602);

        expect(
            handleMessage({
                jsonrpc: "2.0",
                id: 7,
                method: "tools/call",
                params: { name: "get_migration_guide", arguments: { from: "not-a-version" } },
            }).error.code,
        ).toBe(-32602);

        expect(
            handleMessage({
                jsonrpc: "2.0",
                id: 8,
                method: "tools/call",
                params: { name: "get_component", arguments: { name: "../package.json" } },
            }).error.code,
        ).toBe(-32602);

        // Execution-level misses return isError: true tool results
        const unknownComp = handleMessage({
            jsonrpc: "2.0",
            id: 9,
            method: "tools/call",
            params: { name: "get_component", arguments: { name: "NoSuchWidget" } },
        });
        expect(unknownComp.result.isError).toBe(true);
    });

    it("executes get_component, list_categories, get_tokens, get_recipe, and get_migration_guide", () => {
        const comp = handleMessage({
            jsonrpc: "2.0",
            id: 1,
            method: "tools/call",
            params: { name: "get_component", arguments: { name: "Button" } },
        });
        const buttonPayload = JSON.parse(comp.result.content[0].text);
        expect(buttonPayload.importPath).toBe("@wtasnorg/ui/primitives/Button");
        expect(typeof buttonPayload.a11y).toBe("string");
        expect(buttonPayload.a11y.length).toBeGreaterThan(10);

        const categories = handleMessage({
            jsonrpc: "2.0",
            id: 2,
            method: "tools/call",
            params: { name: "list_categories" },
        });
        expect(JSON.parse(categories.result.content[0].text).count).toBe(11);

        const tokens = handleMessage({
            jsonrpc: "2.0",
            id: 3,
            method: "tools/call",
            params: { name: "get_tokens", arguments: { mode: "dark", preset: "Emerald" } },
        });
        const tokensPayload = JSON.parse(tokens.result.content[0].text);
        expect(tokensPayload.tokens["--ui-background"]).toBe("#0a0a0a");
        expect(tokensPayload.preset.name).toBe("Emerald");

        const recipe = handleMessage({
            jsonrpc: "2.0",
            id: 4,
            method: "tools/call",
            params: { name: "get_recipe", arguments: { name: "app-shell" } },
        });
        expect(JSON.parse(recipe.result.content[0].text).code).toContain("<AppShell");

        const migration = handleMessage({
            jsonrpc: "2.0",
            id: 5,
            method: "tools/call",
            params: { name: "get_migration_guide", arguments: { from: "0.7.0", to: "0.8.1" } },
        });
        const migrationPayload = JSON.parse(migration.result.content[0].text);
        expect(migrationPayload.changelogExcerpt).toContain("0.8.1");
        expect(migrationPayload.changelogExcerpt).not.toContain("## [0.6.0]");
        expect(migrationPayload.codemods[0].name).toBe("button-props");
        expect(migrationPayload.codemods[0].description).toContain("priority/shape");
    });

    it("validates imports, re-exports, strings/templates, JSX edge cases, and runs in O(n)", () => {
        const res = handleMessage({
            jsonrpc: "2.0",
            id: 1,
            method: "tools/call",
            params: {
                name: "validate_imports",
                arguments: {
                    code: [
                        'const u = "http://x"; const a = "/*";',
                        'const t = `import { TemplateFake } from "@wtasnorg/ui/billing";`;',
                        '// import { CommentFake } from "@wtasnorg/ui/billing";',
                        'import/*c*/{ Ghost } from "@wtasnorg/ui/billing";',
                        'import "@wtasnorg/ui/styles.css";',
                        'import "@wtasnorg/ui/package.json";',
                        'const re = /"http:\\/\\/x"/;',
                        "const msg = `hello ${name}`;",
                        'import * as B from "@wtasnorg/ui/billing";',
                        'export const billingBtn = <B.Button variant="primary" />;',
                        'import "@wtasnorg/ui/does-not-exist";',
                        'import * as X from "@wtasnorg/ui/nope";',
                        'import * as UI from "@wtasnorg/ui/primitives/Button";',
                        'import BDefault, { Button as B, ButtonLink } from "@wtasnorg/ui/primitives/Button";',
                        'import type { NotARealType } from "@wtasnorg/ui/primitives/Button";',
                        'import { z } from "zod";',
                        'export const e1 = <B onClick={() => go()} variant = "primary" />;',
                        'export const e2 = <ButtonLink title="a > b" radius="px4" />;',
                        'export const e3 = <UI.Button variant="primary" />;',
                    ].join("\n"),
                },
            },
        });
        const validation = JSON.parse(res.result.content[0].text);
        expect(validation.valid).toBe(false);
        const messages = validation.issues.map((i: { message: string }) => i.message).join("\n");
        expect(messages).not.toContain("TemplateFake");
        expect(messages).not.toContain("CommentFake");
        expect(messages).toContain('Symbol "Ghost" is not exported from "@wtasnorg/ui/billing"');
        expect(messages).toContain(
            'Unknown @wtasnorg/ui import path "@wtasnorg/ui/does-not-exist"',
        );
        expect(messages).toContain('Unknown @wtasnorg/ui import path "@wtasnorg/ui/nope"');
        expect(messages).toContain("Default import");
        expect(messages).toContain("NotARealType");
        expect(messages).toContain("zod");
        expect(messages).not.toContain('"@wtasnorg/ui/styles.css"');
        expect(messages).not.toContain('"@wtasnorg/ui/package.json"');
        expect(messages).not.toContain("<B.Button>");
        expect(messages).toContain('Deprecated prop "variant" on <B>');
        expect(messages).toContain('Deprecated prop "radius" on <ButtonLink>');
        expect(messages).toContain('Deprecated prop "variant" on <UI.Button>');

        // Regression test: 160 KB of repeated `import {` must complete in well under 250ms (O(n))
        const start = performance.now();
        const huge = "import { ".repeat(18000);
        handleMessage({
            jsonrpc: "2.0",
            id: 2,
            method: "tools/call",
            params: { name: "validate_imports", arguments: { code: huge } },
        });
        expect(performance.now() - start).toBeLessThan(250);

        // Exceeding maxLength returns -32602
        expect(
            handleMessage({
                jsonrpc: "2.0",
                id: 3,
                method: "tools/call",
                params: { name: "validate_imports", arguments: { code: "a".repeat(200_001) } },
            }).error.code,
        ).toBe(-32602);
    });

    it("lists and reads all 4 resource types and blocks traversal/unknown URIs", () => {
        const list = handleMessage({ jsonrpc: "2.0", id: 1, method: "resources/list" });
        const uris = list.result.resources.map((r: { uri: string }) => r.uri);
        expect(uris).toContain("ui://catalog");
        expect(uris).toContain("ui://llms.txt");
        expect(uris).toContain("ui://tokens");
        expect(uris).toContain("ui://docs/Button");

        const catalogRes = handleMessage({
            jsonrpc: "2.0",
            id: 2,
            method: "resources/read",
            params: { uri: "ui://catalog" },
        });
        expect(JSON.parse(catalogRes.result.contents[0].text).packageName).toBe("@wtasnorg/ui");

        const llmsRes = handleMessage({
            jsonrpc: "2.0",
            id: 3,
            method: "resources/read",
            params: { uri: "ui://llms.txt" },
        });
        expect(llmsRes.result.contents[0].text).toContain("# @wtasnorg/ui");

        const tokensRes = handleMessage({
            jsonrpc: "2.0",
            id: 4,
            method: "resources/read",
            params: { uri: "ui://tokens" },
        });
        expect(JSON.parse(tokensRes.result.contents[0].text).presets.length).toBe(4);

        const buttonDoc = handleMessage({
            jsonrpc: "2.0",
            id: 5,
            method: "resources/read",
            params: { uri: "ui://docs/Button" },
        });
        expect(buttonDoc.result.contents[0].text).toContain("# Button Component");

        expect(
            handleMessage({
                jsonrpc: "2.0",
                id: 6,
                method: "resources/read",
                params: { uri: "ui://docs/DoesNotExist" },
            }).error.code,
        ).toBe(-32002);

        expect(
            handleMessage({
                jsonrpc: "2.0",
                id: 7,
                method: "resources/read",
                params: { uri: "ui://docs/../package.json" },
            }).error.code,
        ).toBe(-32002);
        expect(
            handleMessage({
                jsonrpc: "2.0",
                id: 8,
                method: "resources/read",
                params: {},
            }).error.code,
        ).toBe(-32602);
    });

    it("returns -32603 instead of crashing when docsDir is missing", () => {
        const broken = createMcpHandler({ docsDir: "/nonexistent/wtasg-mcp-docs" });
        const res = broken.handleMessage({
            jsonrpc: "2.0",
            id: 1,
            method: "initialize",
            params: VALID_INIT_PARAMS,
        });
        expect(res.error.code).toBe(-32603);
    });

    it("communicates cleanly over stdio transport", async () => {
        const serverPath = path.resolve(process.cwd(), "src/packages/mcp/server.js");
        const child = spawn(process.execPath, [serverPath], {
            stdio: ["pipe", "pipe", "pipe"],
        });

        const stdoutChunks: string[] = [];
        child.stdout.on("data", (chunk) => stdoutChunks.push(String(chunk)));

        child.stdin.write(
            `${JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: VALID_INIT_PARAMS })}\n`,
        );
        child.stdin.write(`${JSON.stringify({ jsonrpc: "2.0", id: 2, method: "ping" })}\n`);
        child.stdin.write("not valid json\n");
        child.stdin.end();

        await new Promise<void>((resolve, reject) => {
            child.on("error", reject);
            child.on("close", (code) =>
                code === 0 ? resolve() : reject(new Error(`exit ${code}`)),
            );
        });

        const responses = stdoutChunks
            .join("")
            .trim()
            .split(/\r?\n/)
            .map((line) => JSON.parse(line));
        expect(responses).toHaveLength(3);
        expect(responses[0].result.serverInfo.name).toBe("@wtasnorg/ui-mcp");
        expect(responses[1].result).toEqual({});
        expect(responses[2].error.code).toBe(-32700);
    });
});
