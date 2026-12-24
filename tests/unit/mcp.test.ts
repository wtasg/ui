// @vitest-environment node
import { spawn } from "node:child_process";
import path from "node:path";
import { describe, expect, it } from "vitest";
// @ts-expect-error - MCP server is plain ESM JavaScript
import { createMcpHandler } from "../../src/packages/mcp/server.js";

const { handleMessage } = createMcpHandler();

describe("MCP server protocol handler", () => {
    it("initializes, pings, and lists all 7 tools", () => {
        const init = handleMessage({ jsonrpc: "2.0", id: 1, method: "initialize" });
        expect(init.result.serverInfo.name).toBe("@wtasnorg/ui-mcp");
        expect(init.result.capabilities).toEqual({ tools: {}, resources: {} });

        expect(handleMessage({ jsonrpc: "2.0", id: 2, method: "ping" }).result).toEqual({});
        expect(handleMessage({ jsonrpc: "2.0", method: "notifications/initialized" })).toBeNull();

        const list = handleMessage({ jsonrpc: "2.0", id: 3, method: "tools/list" });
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

    it("executes all 7 tools and returns structured errors for bad input", () => {
        const search = handleMessage({
            jsonrpc: "2.0",
            id: 1,
            method: "tools/call",
            params: {
                name: "search_components",
                arguments: { query: "datagrid", category: "primitives", limit: 5 },
            },
        });
        const searchPayload = JSON.parse(search.result.content[0].text);
        expect(searchPayload.results[0].docName).toBe("DataGrid");

        const comp = handleMessage({
            jsonrpc: "2.0",
            id: 2,
            method: "tools/call",
            params: { name: "get_component", arguments: { name: "Button" } },
        });
        expect(JSON.parse(comp.result.content[0].text).importPath).toBe(
            "@wtasnorg/ui/primitives/Button",
        );

        const traversal = handleMessage({
            jsonrpc: "2.0",
            id: 3,
            method: "tools/call",
            params: { name: "get_component", arguments: { name: "../package.json" } },
        });
        expect(traversal.result.isError).toBe(true);

        const categories = handleMessage({
            jsonrpc: "2.0",
            id: 4,
            method: "tools/call",
            params: { name: "list_categories" },
        });
        expect(JSON.parse(categories.result.content[0].text).count).toBe(11);

        const tokens = handleMessage({
            jsonrpc: "2.0",
            id: 5,
            method: "tools/call",
            params: { name: "get_tokens", arguments: { mode: "dark" } },
        });
        expect(JSON.parse(tokens.result.content[0].text).tokens["--ui-background"]).toBe("#0a0a0a");

        const recipe = handleMessage({
            jsonrpc: "2.0",
            id: 6,
            method: "tools/call",
            params: { name: "get_recipe", arguments: { name: "app-shell" } },
        });
        expect(JSON.parse(recipe.result.content[0].text).code).toContain("<AppShell");

        const badImport = handleMessage({
            jsonrpc: "2.0",
            id: 7,
            method: "tools/call",
            params: {
                name: "validate_imports",
                arguments: {
                    code: [
                        'import { Button } from "@wtasnorg/ui/billing";',
                        'import { z } from "zod";',
                    ].join("\n"),
                },
            },
        });
        const validation = JSON.parse(badImport.result.content[0].text);
        expect(validation.valid).toBe(false);
        expect(validation.issues.length).toBe(2);

        const migration = handleMessage({
            jsonrpc: "2.0",
            id: 8,
            method: "tools/call",
            params: { name: "get_migration_guide", arguments: { from: "0.7.0" } },
        });
        expect(JSON.parse(migration.result.content[0].text).codemods[0].name).toBe(
            "codemod-button-props",
        );

        const unknownTool = handleMessage({
            jsonrpc: "2.0",
            id: 9,
            method: "tools/call",
            params: { name: "does_not_exist" },
        });
        expect(unknownTool.error.code).toBe(-32601);
    });

    it("lists and reads resources and blocks traversal URIs", () => {
        const list = handleMessage({ jsonrpc: "2.0", id: 1, method: "resources/list" });
        const uris = list.result.resources.map((r: { uri: string }) => r.uri);
        expect(uris).toContain("ui://catalog");
        expect(uris).toContain("ui://llms.txt");
        expect(uris).toContain("ui://tokens");
        expect(uris).toContain("ui://docs/Button");

        const buttonDoc = handleMessage({
            jsonrpc: "2.0",
            id: 2,
            method: "resources/read",
            params: { uri: "ui://docs/Button" },
        });
        expect(buttonDoc.result.contents[0].mimeType).toBe("text/markdown");
        expect(buttonDoc.result.contents[0].text).toContain("# Button Component");

        const traversal = handleMessage({
            jsonrpc: "2.0",
            id: 3,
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
