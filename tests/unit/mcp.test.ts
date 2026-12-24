// @vitest-environment node
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
// @ts-expect-error - MCP server is plain ESM JavaScript
import { createMcpHandler } from "../../src/packages/mcp/server.js";

const { handleMessage } = createMcpHandler();

describe("MCP server protocol handler", () => {
    it("initializes with protocol version negotiation, pings, and lists all 7 tools", () => {
        const initDefault = handleMessage({ jsonrpc: "2.0", id: 1, method: "initialize" });
        expect(initDefault.result.serverInfo.name).toBe("@wtasnorg/ui-mcp");
        expect(initDefault.result.protocolVersion).toBe("2024-11-05");
        expect(initDefault.result.capabilities).toEqual({ tools: {}, resources: {} });

        const initNewer = handleMessage({
            jsonrpc: "2.0",
            id: 2,
            method: "initialize",
            params: { protocolVersion: "2025-06-18" },
        });
        expect(initNewer.result.protocolVersion).toBe("2025-06-18");

        expect(handleMessage({ jsonrpc: "2.0", id: 3, method: "ping" }).result).toEqual({});
        expect(handleMessage({ jsonrpc: "2.0", method: "notifications/initialized" })).toBeNull();

        const list = handleMessage({ jsonrpc: "2.0", id: 4, method: "tools/list" });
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

    it("does not import public-api.js or typescript transitively", () => {
        const source = fs.readFileSync(
            path.resolve(process.cwd(), "src/packages/mcp/server.js"),
            "utf-8",
        );
        expect(source).not.toContain("public-api.js");
        expect(source).not.toContain('from "typescript"');
    });

    it("searches by prop names in addition to name, description, and keywords", () => {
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

    it("executes all 7 tools strictly and returns errors for invalid/prototype args", () => {
        const comp = handleMessage({
            jsonrpc: "2.0",
            id: 1,
            method: "tools/call",
            params: { name: "get_component", arguments: { name: "Button" } },
        });
        expect(JSON.parse(comp.result.content[0].text).importPath).toBe(
            "@wtasnorg/ui/primitives/Button",
        );

        const traversal = handleMessage({
            jsonrpc: "2.0",
            id: 2,
            method: "tools/call",
            params: { name: "get_component", arguments: { name: "../package.json" } },
        });
        expect(traversal.result.isError).toBe(true);

        const categories = handleMessage({
            jsonrpc: "2.0",
            id: 3,
            method: "tools/call",
            params: { name: "list_categories" },
        });
        expect(JSON.parse(categories.result.content[0].text).count).toBe(11);

        // Tokens: mode + preset + prototype-pollution rejection
        const tokensDark = handleMessage({
            jsonrpc: "2.0",
            id: 4,
            method: "tools/call",
            params: { name: "get_tokens", arguments: { mode: "dark", preset: "Emerald" } },
        });
        const tokensPayload = JSON.parse(tokensDark.result.content[0].text);
        expect(tokensPayload.tokens["--ui-background"]).toBe("#0a0a0a");
        expect(tokensPayload.preset.name).toBe("Emerald");

        for (const badMode of ["__proto__", "constructor", "toString"]) {
            const bad = handleMessage({
                jsonrpc: "2.0",
                id: 5,
                method: "tools/call",
                params: { name: "get_tokens", arguments: { mode: badMode } },
            });
            expect(bad.result.isError, `expected error for mode=${badMode}`).toBe(true);
        }

        // Strict schema validation (unknown keys, wrong types, range)
        const unknownKey = handleMessage({
            jsonrpc: "2.0",
            id: 6,
            method: "tools/call",
            params: { name: "get_tokens", arguments: { extra: true } },
        });
        expect(unknownKey.result.isError).toBe(true);

        const badSearchArgs = handleMessage({
            jsonrpc: "2.0",
            id: 7,
            method: "tools/call",
            params: { name: "search_components", arguments: { query: "btn", category: 123 } },
        });
        expect(badSearchArgs.result.isError).toBe(true);

        const badLimit = handleMessage({
            jsonrpc: "2.0",
            id: 8,
            method: "tools/call",
            params: { name: "search_components", arguments: { query: "btn", limit: 999 } },
        });
        expect(badLimit.result.isError).toBe(true);

        const badMigration = handleMessage({
            jsonrpc: "2.0",
            id: 9,
            method: "tools/call",
            params: { name: "get_migration_guide", arguments: { from: {}, to: [] } },
        });
        expect(badMigration.result.isError).toBe(true);

        const recipe = handleMessage({
            jsonrpc: "2.0",
            id: 10,
            method: "tools/call",
            params: { name: "get_recipe", arguments: { name: "app-shell" } },
        });
        expect(JSON.parse(recipe.result.content[0].text).code).toContain("<AppShell");

        // validate_imports: wrong barrel, import type, deprecated JSX props, static zod, comment-ignored
        const badImport = handleMessage({
            jsonrpc: "2.0",
            id: 11,
            method: "tools/call",
            params: {
                name: "validate_imports",
                arguments: {
                    code: [
                        '// import { Ghost } from "@wtasnorg/ui/billing";',
                        'import { Button } from "@wtasnorg/ui/billing";',
                        'import type { NotARealType } from "@wtasnorg/ui/primitives/Button";',
                        'import { z } from "zod";',
                        'export const el = <Button variant="primary" radius="px4" />;',
                    ].join("\n"),
                },
            },
        });
        const validation = JSON.parse(badImport.result.content[0].text);
        expect(validation.valid).toBe(false);
        const messages = validation.issues.map((i: { message: string }) => i.message).join("\n");
        expect(messages).not.toContain("Ghost");
        expect(messages).toContain('Symbol "Button" is not exported from "@wtasnorg/ui/billing"');
        expect(messages).toContain("NotARealType");
        expect(messages).toContain("zod");
        expect(messages).toContain('Deprecated prop "variant"');
        expect(messages).toContain('Deprecated prop "radius"');

        // get_migration_guide filters CHANGELOG sections by from/to
        const migration = handleMessage({
            jsonrpc: "2.0",
            id: 12,
            method: "tools/call",
            params: { name: "get_migration_guide", arguments: { from: "0.7.0", to: "0.8.1" } },
        });
        const migrationPayload = JSON.parse(migration.result.content[0].text);
        expect(migrationPayload.codemods[0].name).toBe("codemod-button-props");
        expect(migrationPayload.changelogExcerpt).toContain("0.8.1");
        expect(migrationPayload.changelogExcerpt).not.toContain("## [0.6.0]");

        const unknownTool = handleMessage({
            jsonrpc: "2.0",
            id: 13,
            method: "tools/call",
            params: { name: "does_not_exist" },
        });
        expect(unknownTool.error.code).toBe(-32601);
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
        expect(catalogRes.result.contents[0].mimeType).toBe("application/json");
        expect(JSON.parse(catalogRes.result.contents[0].text).packageName).toBe("@wtasnorg/ui");

        const llmsRes = handleMessage({
            jsonrpc: "2.0",
            id: 3,
            method: "resources/read",
            params: { uri: "ui://llms.txt" },
        });
        expect(llmsRes.result.contents[0].mimeType).toBe("text/plain");
        expect(llmsRes.result.contents[0].text).toContain("# @wtasnorg/ui");

        const tokensRes = handleMessage({
            jsonrpc: "2.0",
            id: 4,
            method: "resources/read",
            params: { uri: "ui://tokens" },
        });
        const tokensJson = JSON.parse(tokensRes.result.contents[0].text);
        expect(tokensJson.modes.light).toBeDefined();
        expect(tokensJson.presets.length).toBe(4);

        const buttonDoc = handleMessage({
            jsonrpc: "2.0",
            id: 5,
            method: "resources/read",
            params: { uri: "ui://docs/Button" },
        });
        expect(buttonDoc.result.contents[0].mimeType).toBe("text/markdown");
        expect(buttonDoc.result.contents[0].text).toContain("# Button Component");

        const unknownDoc = handleMessage({
            jsonrpc: "2.0",
            id: 6,
            method: "resources/read",
            params: { uri: "ui://docs/DoesNotExist" },
        });
        expect(unknownDoc.error.code).toBe(-32002);

        const traversal = handleMessage({
            jsonrpc: "2.0",
            id: 7,
            method: "resources/read",
            params: { uri: "ui://docs/../package.json" },
        });
        expect(traversal.error.code).toBe(-32002);
    });

    it("communicates cleanly over stdio transport", async () => {
        const serverPath = path.resolve(process.cwd(), "src/packages/mcp/server.js");
        const child = spawn(process.execPath, [serverPath], {
            stdio: ["pipe", "pipe", "pipe"],
        });

        const stdoutChunks: string[] = [];
        child.stdout.on("data", (chunk) => stdoutChunks.push(String(chunk)));

        child.stdin.write(`${JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize" })}\n`);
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
