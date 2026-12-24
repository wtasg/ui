import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";
import { ROOT_DIR } from "../../../scripts/lib/public-api.js";
import { searchDocsIndex } from "../../../scripts/lib/docs-api.js";

const ENTRY_PATH = fileURLToPath(import.meta.url);
const DEFAULT_DOCS_DIR = path.join(ROOT_DIR, "docs");
const PROTOCOL_VERSION = "2024-11-05";

const TOOL_DEFINITIONS = [
    {
        name: "search_components",
        description:
            "Search @wtasnorg/ui components, hooks, and utilities by keyword, category, or status.",
        inputSchema: {
            type: "object",
            properties: {
                query: { type: "string", description: "Search keyword or component name." },
                category: { type: "string", description: "Optional category id filter." },
                status: {
                    type: "string",
                    enum: ["stable", "experimental", "deprecated"],
                    description: "Optional lifecycle status filter.",
                },
                limit: {
                    type: "integer",
                    minimum: 1,
                    maximum: 200,
                    description: "Maximum number of results (default 25).",
                },
            },
            required: ["query"],
        },
    },
    {
        name: "get_component",
        description:
            "Return full metadata, import path, client boundary, props, types, exports, example, and links for a @wtasnorg/ui module.",
        inputSchema: {
            type: "object",
            properties: {
                name: { type: "string", description: "Component/module docName or key." },
            },
            required: ["name"],
        },
    },
    {
        name: "list_categories",
        description: "List all @wtasnorg/ui categories with descriptions and module counts.",
        inputSchema: { type: "object", properties: {} },
    },
    {
        name: "get_tokens",
        description:
            "Return design tokens extracted from globals.css, optionally filtered to a single theme mode.",
        inputSchema: {
            type: "object",
            properties: {
                mode: {
                    type: "string",
                    enum: ["light", "dark", "highContrast", "darkHighContrast"],
                    description: "Optional color mode filter.",
                },
            },
        },
    },
    {
        name: "get_recipe",
        description:
            "Return a curated multi-component SaaS recipe with copy-paste TSX by recipe id.",
        inputSchema: {
            type: "object",
            properties: {
                name: {
                    type: "string",
                    description:
                        "Recipe id (e.g. app-shell, auth-flow, billing-settings, data-grid-filters, panel-workspace).",
                },
            },
            required: ["name"],
        },
    },
    {
        name: "validate_imports",
        description:
            "Statically validate @wtasnorg/ui named imports against real subpath exports and flag static zod imports.",
        inputSchema: {
            type: "object",
            properties: {
                code: { type: "string", description: "TypeScript/TSX snippet to validate." },
            },
            required: ["code"],
        },
    },
    {
        name: "get_migration_guide",
        description:
            "Return available codemods and recent changelog highlights for upgrading @wtasnorg/ui.",
        inputSchema: {
            type: "object",
            properties: {
                from: { type: "string", description: "Optional current version." },
                to: { type: "string", description: "Optional target version." },
            },
        },
    },
];

function isSafeDocName(name) {
    if (typeof name !== "string" || name.length === 0) {
        return false;
    }
    if (name.includes("..") || name.includes("/") || name.includes("\\") || name.includes("\0")) {
        return false;
    }
    return /^[A-Za-z0-9._-]+$/.test(name);
}

function buildExportsByPath(catalog) {
    const map = new Map();
    const add = (specifier, exportName) => {
        if (!map.has(specifier)) {
            map.set(specifier, new Set());
        }
        map.get(specifier).add(exportName);
    };
    for (const mod of catalog.modules) {
        for (const entry of [...(mod.exports ?? []), ...(mod.types ?? [])]) {
            add("@wtasnorg/ui", entry.name);
            if (mod.categoryImportPath) {
                add(mod.categoryImportPath, entry.name);
            }
            if (mod.importPath) {
                add(mod.importPath, entry.name);
            }
        }
    }
    return map;
}

function textResult(data) {
    return {
        content: [
            {
                type: "text",
                text: typeof data === "string" ? data : `${JSON.stringify(data, null, 2)}`,
            },
        ],
    };
}

function errorResult(message) {
    return {
        isError: true,
        content: [{ type: "text", text: message }],
    };
}

function jsonRpcError(id, code, message) {
    return { jsonrpc: "2.0", id: id ?? null, error: { code, message } };
}

/**
 * Create a pure, read-only MCP JSON-RPC 2.0 request handler backed by `docs/`.
 * Zero shell execution, zero network calls, zero external dependencies.
 */
export function createMcpHandler({ docsDir = DEFAULT_DOCS_DIR } = {}) {
    const resolvedDocsDir = path.resolve(docsDir);
    let cache = null;

    const loadState = () => {
        if (cache) {
            return cache;
        }
        const catalogPath = path.join(resolvedDocsDir, "catalog.json");
        const llmsPath = path.join(resolvedDocsDir, "llms.txt");
        const searchIndexPath = path.join(resolvedDocsDir, "api", "v1", "search-index.json");

        const catalog = JSON.parse(fs.readFileSync(catalogPath, "utf-8"));
        const llmsTxt = fs.existsSync(llmsPath) ? fs.readFileSync(llmsPath, "utf-8") : "";
        const searchEntries = fs.existsSync(searchIndexPath)
            ? (JSON.parse(fs.readFileSync(searchIndexPath, "utf-8")).entries ?? [])
            : catalog.modules.map((mod) => ({
                  docName: mod.docName,
                  category: mod.category,
                  status: mod.status,
                  importPath: mod.importPath,
                  clientBoundary: mod.clientBoundary,
                  keywords: mod.keywords,
                  summary: mod.description,
                  apiUrl: mod.apiUrl,
                  docsUrl: mod.docsUrl,
                  storybookUrl: mod.storybookUrl,
              }));

        const modulesByName = new Map();
        for (const mod of catalog.modules) {
            modulesByName.set(mod.docName.toLowerCase(), mod);
            modulesByName.set(mod.key.toLowerCase(), mod);
        }

        const recipesById = new Map(catalog.recipes.map((r) => [r.id.toLowerCase(), r]));
        const exportsByPath = buildExportsByPath(catalog);

        cache = { catalog, llmsTxt, searchEntries, modulesByName, recipesById, exportsByPath };
        return cache;
    };

    const callTool = (name, rawArgs) => {
        const args = rawArgs && typeof rawArgs === "object" ? rawArgs : {};
        const state = loadState();

        switch (name) {
            case "search_components": {
                if (typeof args.query !== "string") {
                    return errorResult("Argument 'query' must be a string.");
                }
                const results = searchDocsIndex(state.searchEntries, {
                    q: args.query,
                    category: args.category ?? "",
                    status: args.status ?? "",
                    limit: args.limit ?? 25,
                });
                return textResult({ count: results.length, results });
            }

            case "get_component": {
                if (!isSafeDocName(args.name)) {
                    return errorResult("Invalid component name.");
                }
                const mod = state.modulesByName.get(args.name.toLowerCase());
                if (!mod) {
                    return errorResult(`Unknown component or module: "${args.name}".`);
                }
                return textResult(mod);
            }

            case "list_categories": {
                const categories = state.catalog.categories.map((cat) => ({
                    ...cat,
                    moduleCount: state.catalog.modules.filter((m) => m.category === cat.id).length,
                }));
                return textResult({ count: categories.length, categories });
            }

            case "get_tokens": {
                if (args.mode !== undefined) {
                    const modeTokens = state.catalog.tokens?.modes?.[args.mode];
                    if (!modeTokens) {
                        return errorResult(`Unknown theme mode: "${String(args.mode)}".`);
                    }
                    return textResult({ mode: args.mode, tokens: modeTokens });
                }
                return textResult(state.catalog.tokens);
            }

            case "get_recipe": {
                if (typeof args.name !== "string" || !args.name.trim()) {
                    return errorResult("Argument 'name' must be a non-empty string.");
                }
                const recipe = state.recipesById.get(args.name.trim().toLowerCase());
                if (!recipe) {
                    const available = [...state.catalog.recipes.map((r) => r.id)].join(", ");
                    return errorResult(`Unknown recipe "${args.name}". Available: ${available}`);
                }
                return textResult(recipe);
            }

            case "validate_imports": {
                if (typeof args.code !== "string") {
                    return errorResult("Argument 'code' must be a string.");
                }
                const issues = [];
                const importMatches = args.code.matchAll(
                    /import\s*\{([^}]+)\}\s*from\s*["'](@wtasnorg\/ui[^"']*)["']/g,
                );
                for (const match of importMatches) {
                    const specifier = match[2];
                    const allowed = state.exportsByPath.get(specifier);
                    if (!allowed) {
                        issues.push({
                            severity: "error",
                            message: `Unknown @wtasnorg/ui import path "${specifier}".`,
                        });
                        continue;
                    }
                    for (const rawItem of match[1].split(",")) {
                        const symbol = rawItem
                            .replace(/\btype\s+/, "")
                            .split(/\s+as\s+/)[0]
                            .trim();
                        if (symbol && !allowed.has(symbol)) {
                            issues.push({
                                severity: "error",
                                message: `Symbol "${symbol}" is not exported from "${specifier}".`,
                            });
                        }
                    }
                }

                if (/import\s+[^;]*\s+from\s+["']zod["']/.test(args.code)) {
                    issues.push({
                        severity: "warning",
                        message:
                            'Static import from "zod" detected. `zod` is an optional peer dependency; prefer dynamic `await import("zod")` inside library code.',
                    });
                }

                return textResult({ valid: issues.length === 0, issues });
            }

            case "get_migration_guide": {
                const changelogPath = path.join(ROOT_DIR, "CHANGELOG.md");
                const changelogExcerpt = fs.existsSync(changelogPath)
                    ? fs.readFileSync(changelogPath, "utf-8").split(/\r?\n/).slice(0, 60).join("\n")
                    : "";
                return textResult({
                    from: args.from ?? null,
                    to: args.to ?? state.catalog.packageVersion,
                    codemods: [
                        {
                            name: "codemod-button-props",
                            command: "npm run codemod:button -- <path>",
                            description:
                                "Migrates legacy Button props to current priority/size API.",
                        },
                    ],
                    changelogExcerpt,
                });
            }

            default:
                return null;
        }
    };

    const readResource = (uri) => {
        const state = loadState();
        if (uri === "ui://catalog") {
            return {
                uri,
                mimeType: "application/json",
                text: JSON.stringify(state.catalog, null, 2),
            };
        }
        if (uri === "ui://llms.txt") {
            return { uri, mimeType: "text/plain", text: state.llmsTxt };
        }
        if (uri === "ui://tokens") {
            return {
                uri,
                mimeType: "application/json",
                text: JSON.stringify(state.catalog.tokens, null, 2),
            };
        }
        if (typeof uri === "string" && uri.startsWith("ui://docs/")) {
            const docName = uri.slice("ui://docs/".length);
            if (!isSafeDocName(docName)) {
                return { error: "Invalid resource name." };
            }
            const mod = state.modulesByName.get(docName.toLowerCase());
            if (!mod) {
                return { error: `Unknown doc resource: "${docName}".` };
            }
            const docPath = path.join(resolvedDocsDir, `${mod.docName}.md`);
            if (!fs.existsSync(docPath)) {
                return { error: `Markdown doc not found for "${mod.docName}".` };
            }
            return {
                uri,
                mimeType: "text/markdown",
                text: fs.readFileSync(docPath, "utf-8"),
            };
        }
        return { error: `Unknown resource URI: "${String(uri)}".` };
    };

    const handleMessage = (message) => {
        if (!message || typeof message !== "object" || message.jsonrpc !== "2.0") {
            return jsonRpcError(message?.id, -32600, "Invalid JSON-RPC request.");
        }

        const { id, method, params } = message;

        // Notifications do not receive responses.
        if (id === undefined) {
            return null;
        }

        if (method === "initialize") {
            const state = loadState();
            return {
                jsonrpc: "2.0",
                id,
                result: {
                    protocolVersion: PROTOCOL_VERSION,
                    capabilities: {
                        tools: {},
                        resources: {},
                    },
                    serverInfo: {
                        name: "@wtasnorg/ui-mcp",
                        version: state.catalog.packageVersion,
                    },
                },
            };
        }

        if (method === "ping") {
            return { jsonrpc: "2.0", id, result: {} };
        }

        if (method === "tools/list") {
            return { jsonrpc: "2.0", id, result: { tools: TOOL_DEFINITIONS } };
        }

        if (method === "tools/call") {
            const toolName = params?.name;
            const result = callTool(toolName, params?.arguments);
            if (!result) {
                return jsonRpcError(id, -32601, `Unknown tool: "${String(toolName)}".`);
            }
            return { jsonrpc: "2.0", id, result };
        }

        if (method === "resources/list") {
            const state = loadState();
            const resources = [
                {
                    uri: "ui://catalog",
                    name: "Component Catalog (JSON)",
                    mimeType: "application/json",
                },
                { uri: "ui://llms.txt", name: "LLMs Index", mimeType: "text/plain" },
                { uri: "ui://tokens", name: "Design Tokens (JSON)", mimeType: "application/json" },
                ...state.catalog.modules.map((mod) => ({
                    uri: `ui://docs/${mod.docName}`,
                    name: `${mod.docName} Docs`,
                    mimeType: "text/markdown",
                })),
            ];
            return { jsonrpc: "2.0", id, result: { resources } };
        }

        if (method === "resources/read") {
            const uri = params?.uri;
            const resource = readResource(uri);
            if (resource.error) {
                return jsonRpcError(id, -32002, resource.error);
            }
            return { jsonrpc: "2.0", id, result: { contents: [resource] } };
        }

        return jsonRpcError(id, -32601, `Method not found: "${String(method)}".`);
    };

    return { handleMessage };
}

export function startStdioServer({ docsDir = DEFAULT_DOCS_DIR } = {}) {
    const { handleMessage } = createMcpHandler({ docsDir });
    const rl = readline.createInterface({
        input: process.stdin,
        crlfDelay: Infinity,
    });

    rl.on("line", (line) => {
        const trimmed = line.trim();
        if (!trimmed) {
            return;
        }
        let parsed;
        try {
            parsed = JSON.parse(trimmed);
        } catch {
            process.stdout.write(`${JSON.stringify(jsonRpcError(null, -32700, "Parse error."))}\n`);
            return;
        }
        const response = handleMessage(parsed);
        if (response) {
            process.stdout.write(`${JSON.stringify(response)}\n`);
        }
    });
}

if (process.argv[1] && path.resolve(process.argv[1]) === ENTRY_PATH) {
    startStdioServer();
}
