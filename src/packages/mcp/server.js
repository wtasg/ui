import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";
import { searchDocsIndex } from "../../../scripts/lib/docs-api.js";

const ENTRY_PATH = fileURLToPath(import.meta.url);
const ROOT_DIR = path.resolve(path.dirname(ENTRY_PATH), "../../..");
const DEFAULT_DOCS_DIR = path.join(ROOT_DIR, "docs");

const SUPPORTED_PROTOCOL_VERSIONS = ["2025-06-18", "2025-03-26", "2024-11-05"];
const DEFAULT_PROTOCOL_VERSION = "2024-11-05";

/**
 * Curated Theme Studio presets matching `src/apps/showcase/src/ThemeStudioPage.tsx`.
 */
const THEME_PRESETS = Object.freeze({
    ocean: {
        name: "Ocean",
        primary: "#2563eb",
        primaryHover: "#1d4ed8",
        accent: "#c026d3",
        background: "#ffffff",
        foreground: "#171717",
        surface: "#ffffff",
        border: "#e5e5e5",
        radiusPx: 8,
        fontScale: 100,
    },
    emerald: {
        name: "Emerald",
        primary: "#059669",
        primaryHover: "#047857",
        accent: "#0284c7",
        background: "#f8fafc",
        foreground: "#0f172a",
        surface: "#ffffff",
        border: "#e2e8f0",
        radiusPx: 10,
        fontScale: 100,
    },
    violet: {
        name: "Violet",
        primary: "#7c3aed",
        primaryHover: "#6d28d9",
        accent: "#db2777",
        background: "#faf5ff",
        foreground: "#1e1b4b",
        surface: "#ffffff",
        border: "#e9d5ff",
        radiusPx: 12,
        fontScale: 100,
    },
    amber: {
        name: "Amber",
        primary: "#b45309",
        primaryHover: "#92400e",
        accent: "#0f766e",
        background: "#fffbeb",
        foreground: "#1c1917",
        surface: "#ffffff",
        border: "#fde68a",
        radiusPx: 6,
        fontScale: 100,
    },
});

const DEPRECATED_COMPONENT_PROPS = [
    {
        component: "Button",
        prop: "variant",
        replacement: "priority (run `npm run codemod:button -- <path>` to migrate)",
    },
    {
        component: "Button",
        prop: "radius",
        replacement: "rounded",
    },
];

const TOOL_DEFINITIONS = [
    {
        name: "search_components",
        description:
            "Search @wtasnorg/ui components, hooks, and utilities by name, description, keyword, or prop name.",
        inputSchema: {
            type: "object",
            additionalProperties: false,
            properties: {
                query: { type: "string", description: "Search keyword, component, or prop name." },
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
            additionalProperties: false,
            properties: {
                name: { type: "string", description: "Component/module docName or key." },
            },
            required: ["name"],
        },
    },
    {
        name: "list_categories",
        description: "List all @wtasnorg/ui categories with descriptions and module counts.",
        inputSchema: {
            type: "object",
            additionalProperties: false,
            properties: {},
        },
    },
    {
        name: "get_tokens",
        description:
            "Return design tokens extracted from globals.css and Theme Studio presets, optionally filtered by `preset` and/or `mode`.",
        inputSchema: {
            type: "object",
            additionalProperties: false,
            properties: {
                mode: {
                    type: "string",
                    enum: ["light", "dark", "highContrast", "darkHighContrast"],
                    description: "Optional color mode filter.",
                },
                preset: {
                    type: "string",
                    enum: ["Ocean", "Emerald", "Violet", "Amber"],
                    description: "Optional Theme Studio preset name.",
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
            additionalProperties: false,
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
            "Statically validate @wtasnorg/ui named & type imports against real subpath exports, flag static zod imports, and detect known deprecated props.",
        inputSchema: {
            type: "object",
            additionalProperties: false,
            properties: {
                code: { type: "string", description: "TypeScript/TSX snippet to validate." },
            },
            required: ["code"],
        },
    },
    {
        name: "get_migration_guide",
        description:
            "Return available codemods and matching CHANGELOG.md highlights for upgrading @wtasnorg/ui.",
        inputSchema: {
            type: "object",
            additionalProperties: false,
            properties: {
                from: { type: "string", description: "Optional current version (e.g. 0.7.0)." },
                to: { type: "string", description: "Optional target version (e.g. 0.8.1)." },
            },
        },
    },
];

const TOOL_BY_NAME = new Map(TOOL_DEFINITIONS.map((tool) => [tool.name, tool]));

function isSafeDocName(name) {
    if (typeof name !== "string" || name.length === 0) {
        return false;
    }
    if (name.includes("..") || name.includes("/") || name.includes("\\") || name.includes("\0")) {
        return false;
    }
    return /^[A-Za-z0-9._-]+$/.test(name);
}

function validateToolArgs(schema, rawArgs) {
    if (rawArgs === undefined) {
        if ((schema.required ?? []).length > 0) {
            return {
                ok: false,
                message: `Missing required arguments: ${schema.required.join(", ")}.`,
            };
        }
        return { ok: true, args: {} };
    }
    if (!rawArgs || typeof rawArgs !== "object" || Array.isArray(rawArgs)) {
        return { ok: false, message: "Tool arguments must be a JSON object." };
    }

    const properties = schema.properties ?? {};
    for (const key of Object.keys(rawArgs)) {
        if (!Object.hasOwn(properties, key)) {
            return { ok: false, message: `Unknown argument "${key}".` };
        }
    }

    for (const reqKey of schema.required ?? []) {
        if (!Object.hasOwn(rawArgs, reqKey) || rawArgs[reqKey] === undefined) {
            return { ok: false, message: `Missing required argument "${reqKey}".` };
        }
    }

    for (const [key, value] of Object.entries(rawArgs)) {
        if (value === undefined) {
            continue;
        }
        const propSchema = properties[key];
        if (propSchema.type === "string" && typeof value !== "string") {
            return { ok: false, message: `Argument "${key}" must be a string.` };
        }
        if (propSchema.type === "integer") {
            if (typeof value !== "number" || !Number.isInteger(value)) {
                return { ok: false, message: `Argument "${key}" must be an integer.` };
            }
            if (propSchema.minimum !== undefined && value < propSchema.minimum) {
                return {
                    ok: false,
                    message: `Argument "${key}" must be >= ${propSchema.minimum}.`,
                };
            }
            if (propSchema.maximum !== undefined && value > propSchema.maximum) {
                return {
                    ok: false,
                    message: `Argument "${key}" must be <= ${propSchema.maximum}.`,
                };
            }
        }
        if (Array.isArray(propSchema.enum) && !propSchema.enum.includes(value)) {
            return {
                ok: false,
                message: `Argument "${key}" must be one of: ${propSchema.enum.join(", ")}.`,
            };
        }
    }

    return { ok: true, args: rawArgs };
}

function stripComments(code) {
    let out = "";
    let i = 0;
    while (i < code.length) {
        const ch = code[i];
        const next = code[i + 1];
        if (ch === "/" && next === "/") {
            while (i < code.length && code[i] !== "\n") {
                i += 1;
            }
            continue;
        }
        if (ch === "/" && next === "*") {
            i += 2;
            while (i < code.length && !(code[i] === "*" && code[i + 1] === "/")) {
                i += 1;
            }
            i += 2;
            continue;
        }
        out += ch;
        i += 1;
    }
    return out;
}

function compareSemver(a, b) {
    const pa = String(a)
        .replace(/^v/, "")
        .split(".")
        .map((n) => Number.parseInt(n, 10) || 0);
    const pb = String(b)
        .replace(/^v/, "")
        .split(".")
        .map((n) => Number.parseInt(n, 10) || 0);
    for (let i = 0; i < 3; i += 1) {
        if ((pa[i] ?? 0) !== (pb[i] ?? 0)) {
            return (pa[i] ?? 0) - (pb[i] ?? 0);
        }
    }
    return 0;
}

function extractChangelogExcerpt(changelogText, fromVersion, toVersion) {
    if (!changelogText) {
        return "";
    }
    if (!fromVersion && !toVersion) {
        return changelogText.split(/\r?\n/).slice(0, 60).join("\n");
    }

    const lines = changelogText.split(/\r?\n/);
    const sections = [];
    let current = null;
    for (const line of lines) {
        const match = /^##\s+\[?v?(\d+\.\d+\.\d+)\]?/.exec(line);
        if (match) {
            if (current) {
                sections.push(current);
            }
            current = { version: match[1], lines: [line] };
        } else if (current) {
            current.lines.push(line);
        }
    }
    if (current) {
        sections.push(current);
    }

    const filtered = sections.filter((section) => {
        if (fromVersion && compareSemver(section.version, fromVersion) <= 0) {
            return false;
        }
        if (toVersion && compareSemver(section.version, toVersion) > 0) {
            return false;
        }
        return true;
    });

    if (filtered.length === 0) {
        return "";
    }
    return filtered.map((s) => s.lines.join("\n").trim()).join("\n\n");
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

function collectPropNames(mod) {
    const names = new Set();
    for (const comp of mod.props ?? []) {
        for (const prop of comp.props ?? []) {
            if (prop?.name) {
                names.add(prop.name);
            }
        }
    }
    return [...names].sort();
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
 * Create a pure, zero-dependency, read-only MCP JSON-RPC 2.0 request handler
 * backed by `docs/`. Zero shell execution, zero network calls, zero devDeps.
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

        const catalog = JSON.parse(fs.readFileSync(catalogPath, "utf-8"));
        const llmsTxt = fs.existsSync(llmsPath) ? fs.readFileSync(llmsPath, "utf-8") : "";

        const searchEntries = catalog.modules.map((mod) => ({
            docName: mod.docName,
            category: mod.category,
            status: mod.status,
            importPath: mod.importPath,
            clientBoundary: mod.clientBoundary,
            keywords: mod.keywords,
            propNames: collectPropNames(mod),
            summary: mod.description.replace(/\s+/g, " ").trim(),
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
        const toolDef = TOOL_BY_NAME.get(name);
        if (!toolDef) {
            return null;
        }

        const validation = validateToolArgs(toolDef.inputSchema, rawArgs);
        if (!validation.ok) {
            return errorResult(validation.message);
        }
        const args = validation.args;
        const state = loadState();

        switch (name) {
            case "search_components": {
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
                const modes = state.catalog.tokens?.modes ?? {};
                const payload = {};

                if (args.mode !== undefined) {
                    if (!Object.hasOwn(modes, args.mode)) {
                        return errorResult(`Unknown theme mode: "${args.mode}".`);
                    }
                    payload.mode = args.mode;
                    payload.tokens = modes[args.mode];
                }

                if (args.preset !== undefined) {
                    const presetKey = args.preset.toLowerCase();
                    if (!Object.hasOwn(THEME_PRESETS, presetKey)) {
                        return errorResult(`Unknown theme preset: "${args.preset}".`);
                    }
                    payload.preset = THEME_PRESETS[presetKey];
                }

                if (args.mode === undefined && args.preset === undefined) {
                    return textResult({
                        ...state.catalog.tokens,
                        presets: Object.values(THEME_PRESETS),
                    });
                }

                return textResult(payload);
            }

            case "get_recipe": {
                if (!args.name.trim()) {
                    return errorResult("Argument 'name' must be a non-empty string.");
                }
                const recipe = state.recipesById.get(args.name.trim().toLowerCase());
                if (!recipe) {
                    const available = state.catalog.recipes.map((r) => r.id).join(", ");
                    return errorResult(`Unknown recipe "${args.name}". Available: ${available}`);
                }
                return textResult(recipe);
            }

            case "validate_imports": {
                const cleaned = stripComments(args.code);
                const issues = [];
                const importMatches = [
                    ...cleaned.matchAll(
                        /import\s+\{([^}]+)\}\s*from\s*["'](@wtasnorg\/ui[^"']*)["']/g,
                    ),
                    ...cleaned.matchAll(
                        /import\s+type\s+\{([^}]+)\}\s*from\s*["'](@wtasnorg\/ui[^"']*)["']/g,
                    ),
                ];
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

                if (/import\s+[^;]*\s+from\s+["']zod["']/.test(cleaned)) {
                    issues.push({
                        severity: "warning",
                        message:
                            'Static import from "zod" detected. `zod` is an optional peer dependency; prefer dynamic `await import("zod")` inside library code.',
                    });
                }

                for (const dep of DEPRECATED_COMPONENT_PROPS) {
                    const jsxTagStart = `<${dep.component}`;
                    let idx = cleaned.indexOf(jsxTagStart);
                    while (idx !== -1) {
                        const after = cleaned[idx + jsxTagStart.length];
                        if (after && /\s/.test(after)) {
                            const tagEnd = cleaned.indexOf(">", idx);
                            if (tagEnd !== -1) {
                                const tagSnippet = cleaned.slice(idx, tagEnd);
                                if (
                                    tagSnippet.includes(` ${dep.prop}=`) ||
                                    tagSnippet.includes(`\n${dep.prop}=`) ||
                                    tagSnippet.includes(`\t${dep.prop}=`)
                                ) {
                                    issues.push({
                                        severity: "warning",
                                        message: `Deprecated prop "${dep.prop}" on <${dep.component}>. Use ${dep.replacement}.`,
                                    });
                                }
                            }
                        }
                        idx = cleaned.indexOf(jsxTagStart, idx + jsxTagStart.length);
                    }
                }

                return textResult({ valid: issues.length === 0, issues });
            }

            case "get_migration_guide": {
                const changelogPath = path.join(ROOT_DIR, "CHANGELOG.md");
                const changelogText = fs.existsSync(changelogPath)
                    ? fs.readFileSync(changelogPath, "utf-8")
                    : "";
                const changelogExcerpt = extractChangelogExcerpt(changelogText, args.from, args.to);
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
                text: JSON.stringify(
                    { ...state.catalog.tokens, presets: Object.values(THEME_PRESETS) },
                    null,
                    2,
                ),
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

        if (id === undefined) {
            return null;
        }

        if (method === "initialize") {
            const state = loadState();
            const requested = params?.protocolVersion;
            const protocolVersion = SUPPORTED_PROTOCOL_VERSIONS.includes(requested)
                ? requested
                : DEFAULT_PROTOCOL_VERSION;
            return {
                jsonrpc: "2.0",
                id,
                result: {
                    protocolVersion,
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
