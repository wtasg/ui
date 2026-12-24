import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";
import { searchDocsIndex } from "../../../scripts/lib/docs-api.js";

const ENTRY_PATH = fileURLToPath(import.meta.url);
const ROOT_DIR = path.resolve(path.dirname(ENTRY_PATH), "../../..");
const DEFAULT_DOCS_DIR = path.join(ROOT_DIR, "docs");

// This server handles single JSON-RPC 2.0 messages (no batch arrays).
const PROTOCOL_VERSION = "2024-11-05";
const MAX_VALIDATE_CODE_LENGTH = 200_000;
const SEMVER_PATTERN = "^v?\\d+\\.\\d+\\.\\d+$";

const BUTTON_FAMILY_COMPONENTS = new Set(["Button", "ButtonLink", "IconButton"]);
const DEPRECATED_BUTTON_PROPS = new Map([
    ["variant", "priority (run `npm run codemod:button -- <path>` to migrate)"],
    ["radius", "shape"],
]);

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
                category: { type: "string", description: "Optional valid category id filter." },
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
            "Return design tokens extracted from globals.css and Theme Studio presets from catalog.json, optionally filtered by `preset` and/or `mode`.",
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
                    description: "Optional Theme Studio preset name from catalog.tokens.presets.",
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
            "Lightweight zero-dependency heuristic check (maxLength: 200,000) for @wtasnorg/ui static imports/re-exports (named, type, default, namespace, side-effect, package.json exports), static zod imports, and common deprecated Button-family JSX props. For full TS/JSX parsing run `tsc --noEmit`.",
        inputSchema: {
            type: "object",
            additionalProperties: false,
            properties: {
                code: {
                    type: "string",
                    maxLength: MAX_VALIDATE_CODE_LENGTH,
                    description: "TypeScript/TSX snippet to validate.",
                },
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
                from: {
                    type: "string",
                    pattern: SEMVER_PATTERN,
                    description: "Optional current semver version (e.g. 0.7.0).",
                },
                to: {
                    type: "string",
                    pattern: SEMVER_PATTERN,
                    description: "Optional target semver version (e.g. 0.8.1).",
                },
            },
        },
    },
];

const TOOL_BY_NAME = new Map(TOOL_DEFINITIONS.map((tool) => [tool.name, tool]));
const SEMVER_RE = /^v?\d+\.\d+\.\d+$/;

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
        if (propSchema.type === "string") {
            if (typeof value !== "string") {
                return { ok: false, message: `Argument "${key}" must be a string.` };
            }
            if (propSchema.maxLength !== undefined && value.length > propSchema.maxLength) {
                return {
                    ok: false,
                    message: `Argument "${key}" exceeds maxLength of ${propSchema.maxLength}.`,
                };
            }
            if (propSchema.pattern === SEMVER_PATTERN && !SEMVER_RE.test(value)) {
                return {
                    ok: false,
                    message: `Argument "${key}" must match semver pattern (e.g. 0.8.1).`,
                };
            }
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

const REGEX_PRECEDING_PUNCT = new Set([
    "(",
    "[",
    "{",
    ",",
    ";",
    ":",
    "=",
    "!",
    "?",
    "&",
    "|",
    "^",
    "~",
    "+",
    "-",
    "*",
    "%",
]);
const REGEX_PRECEDING_KEYWORDS = new Set([
    "return",
    "throw",
    "case",
    "typeof",
    "void",
    "delete",
    "in",
    "of",
    "yield",
    "await",
]);

function isRegexStart(prevToken) {
    if (!prevToken) {
        return true;
    }
    if (prevToken.type === "punct") {
        return REGEX_PRECEDING_PUNCT.has(prevToken.value);
    }
    if (prevToken.type === "ident") {
        return REGEX_PRECEDING_KEYWORDS.has(prevToken.value);
    }
    return false;
}

function tokenizeCode(source) {
    const tokens = [];
    const n = source.length;
    let i = 0;

    const scanTemplateLiteral = () => {
        // Assumes opening backtick at `i`; consume it.
        i += 1;
        let value = "";
        while (i < n) {
            const c = source[i];
            if (c === "\\") {
                value += source[i + 1] ?? "";
                i += 2;
                continue;
            }
            if (c === "`") {
                i += 1;
                tokens.push({ type: "template", value });
                return;
            }
            if (c === "$" && source[i + 1] === "{") {
                i += 2;
                let depth = 1;
                while (i < n && depth > 0) {
                    const inner = source[i];
                    if (inner === "'" || inner === '"') {
                        const q = inner;
                        i += 1;
                        while (i < n && source[i] !== q) {
                            i += source[i] === "\\" ? 2 : 1;
                        }
                        i += 1;
                        continue;
                    }
                    if (inner === "`") {
                        scanTemplateLiteral();
                        continue;
                    }
                    if (inner === "{") depth += 1;
                    else if (inner === "}") depth -= 1;
                    i += 1;
                }
                continue;
            }
            value += c;
            i += 1;
        }
        tokens.push({ type: "template", value });
    };

    while (i < n) {
        const ch = source[i];
        const next = source[i + 1];

        if (ch === "/" && next === "/") {
            while (i < n && source[i] !== "\n") i += 1;
            continue;
        }
        if (ch === "/" && next === "*") {
            i += 2;
            while (i < n && !(source[i] === "*" && source[i + 1] === "/")) i += 1;
            i += 2;
            continue;
        }
        if (ch === "/" && isRegexStart(tokens[tokens.length - 1])) {
            i += 1;
            let inCharClass = false;
            while (i < n) {
                const rc = source[i];
                if (rc === "\\") {
                    i += 2;
                    continue;
                }
                if (rc === "[") inCharClass = true;
                else if (rc === "]") inCharClass = false;
                else if (rc === "/" && !inCharClass) {
                    i += 1;
                    while (i < n && /[a-z]/i.test(source[i])) i += 1;
                    break;
                } else if (rc === "\n") {
                    break;
                }
                i += 1;
            }
            tokens.push({ type: "regex", value: "" });
            continue;
        }
        if (ch === "'" || ch === '"') {
            const quote = ch;
            let value = "";
            i += 1;
            while (i < n && source[i] !== quote) {
                if (source[i] === "\\" && i + 1 < n) {
                    value += source[i + 1];
                    i += 2;
                    continue;
                }
                value += source[i];
                i += 1;
            }
            i += 1;
            tokens.push({ type: "string", value });
            continue;
        }
        if (ch === "`") {
            scanTemplateLiteral();
            continue;
        }
        if (/[A-Za-z_$]/.test(ch)) {
            let ident = ch;
            i += 1;
            while (i < n && /[A-Za-z0-9_$-]/.test(source[i])) {
                ident += source[i];
                i += 1;
            }
            tokens.push({ type: "ident", value: ident });
            continue;
        }
        if (/\s/.test(ch)) {
            i += 1;
            continue;
        }
        tokens.push({ type: "punct", value: ch });
        i += 1;
    }

    return tokens;
}

/**
 * Single-pass linear tokenizer that replaces comments (keeping whitespace for
 * block comments so `import/*c*\/{` remains `import {`), and masks string and
 * template-literal bodies so regexes/scanners never confuse strings with code.
 */
function scanImportsAndJsx(source, exportsByPath) {
    const issues = [];
    const codeTokens = tokenizeCode(source);
    const n = source.length;
    const buttonAliases = new Set(BUTTON_FAMILY_COMPONENTS);
    const namespaceAliases = new Map();

    const checkSpecifier = (
        specifier,
        namedItems,
        { isDefault = false, namespaceAlias = null } = {},
    ) => {
        if (specifier === "zod") {
            issues.push({
                severity: "warning",
                message:
                    'Static import from "zod" detected. `zod` is an optional peer dependency; prefer dynamic `await import("zod")` inside library code.',
            });
            return;
        }
        if (specifier !== "@wtasnorg/ui" && !specifier.startsWith("@wtasnorg/ui/")) {
            return;
        }

        const allowed = exportsByPath.get(specifier);
        if (!allowed) {
            issues.push({
                severity: "error",
                message: `Unknown @wtasnorg/ui import path "${specifier}".`,
            });
            return;
        }
        if (namespaceAlias) {
            namespaceAliases.set(namespaceAlias, allowed);
        }
        if (isDefault) {
            issues.push({
                severity: "error",
                message: `Default import from "${specifier}" is not supported; use named exports.`,
            });
        }
        for (const item of namedItems) {
            if (!allowed.has(item.imported)) {
                issues.push({
                    severity: "error",
                    message: `Symbol "${item.imported}" is not exported from "${specifier}".`,
                });
            } else if (BUTTON_FAMILY_COMPONENTS.has(item.imported) && item.local) {
                buttonAliases.add(item.local);
            }
        }
    };

    // Single linear pass over tokens for import / export ... from statements.
    for (let idx = 0; idx < codeTokens.length; idx += 1) {
        const tok = codeTokens[idx];
        if (tok.type !== "ident" || (tok.value !== "import" && tok.value !== "export")) {
            continue;
        }

        const isImport = tok.value === "import";
        let cursor = idx + 1;
        if (cursor >= codeTokens.length) {
            continue;
        }

        // Side-effect import: `import "@wtasnorg/ui/..."`
        if (isImport && codeTokens[cursor].type === "string") {
            checkSpecifier(codeTokens[cursor].value, []);
            idx = cursor;
            continue;
        }

        // Skip optional `type` modifier
        if (codeTokens[cursor].type === "ident" && codeTokens[cursor].value === "type") {
            cursor += 1;
            if (cursor >= codeTokens.length) {
                continue;
            }
        }

        const namedItems = [];
        let hasDefault = false;
        let hasClause = false;

        // Default import identifier before optional comma
        if (
            isImport &&
            codeTokens[cursor].type === "ident" &&
            codeTokens[cursor].value !== "from"
        ) {
            hasDefault = true;
            hasClause = true;
            cursor += 1;
            if (codeTokens[cursor]?.value === ",") {
                cursor += 1;
            }
        }

        // Namespace import/export: `* as X` or `*`
        let namespaceAlias = null;
        if (codeTokens[cursor]?.value === "*") {
            hasClause = true;
            cursor += 1;
            if (codeTokens[cursor]?.value === "as") {
                if (codeTokens[cursor + 1]?.type === "ident") {
                    namespaceAlias = codeTokens[cursor + 1].value;
                }
                cursor += 2;
            }
        } else if (codeTokens[cursor]?.value === "{") {
            hasClause = true;
            cursor += 1;
            let closed = false;
            while (cursor < codeTokens.length) {
                const cur = codeTokens[cursor];
                if (cur.value === "}") {
                    closed = true;
                    cursor += 1;
                    break;
                }
                if (cur.value === ";") {
                    break;
                }
                if (cur.type === "ident" && (cur.value === "import" || cur.value === "export")) {
                    break;
                }
                if (cur.value === ",") {
                    cursor += 1;
                    continue;
                }
                if (cur.type === "ident" && cur.value === "type") {
                    cursor += 1;
                }
                if (codeTokens[cursor]?.type === "ident") {
                    const imported = codeTokens[cursor].value;
                    let local = imported;
                    cursor += 1;
                    if (
                        codeTokens[cursor]?.value === "as" &&
                        codeTokens[cursor + 1]?.type === "ident"
                    ) {
                        local = codeTokens[cursor + 1].value;
                        cursor += 2;
                    }
                    namedItems.push({ imported, local });
                } else {
                    cursor += 1;
                }
            }
            if (!closed) {
                idx = cursor - 1;
                continue;
            }
        }

        if (
            hasClause &&
            codeTokens[cursor]?.value === "from" &&
            codeTokens[cursor + 1]?.type === "string"
        ) {
            const specifier = codeTokens[cursor + 1].value;
            checkSpecifier(specifier, namedItems, { isDefault: hasDefault, namespaceAlias });
            idx = cursor + 1;
        }
    }

    // Quote- and brace-aware linear JSX opening-tag scan for deprecated Button-family props.
    let p = 0;
    while (p < n) {
        const ch = source[p];
        const next = source[p + 1];
        if (ch === "/" && next === "/") {
            while (p < n && source[p] !== "\n") p += 1;
            continue;
        }
        if (ch === "/" && next === "*") {
            p += 2;
            while (p < n && !(source[p] === "*" && source[p + 1] === "/")) p += 1;
            p += 2;
            continue;
        }
        if (ch === "'" || ch === '"' || ch === "`") {
            const quote = ch;
            p += 1;
            while (p < n && source[p] !== quote) {
                if (source[p] === "\\") p += 2;
                else p += 1;
            }
            p += 1;
            continue;
        }
        if (ch === "<" && /[A-Za-z]/.test(next ?? "")) {
            let tagStart = p + 1;
            let tagEnd = tagStart;
            while (tagEnd < n && /[A-Za-z0-9_.]/.test(source[tagEnd])) tagEnd += 1;
            const tagName = source.slice(tagStart, tagEnd);
            p = tagEnd;

            const isTrackedButton =
                buttonAliases.has(tagName) ||
                (() => {
                    const dot = tagName.indexOf(".");
                    if (dot === -1) return false;
                    const ns = tagName.slice(0, dot);
                    const member = tagName.slice(dot + 1);
                    return (
                        Boolean(namespaceAliases.get(ns)?.has(member)) &&
                        BUTTON_FAMILY_COMPONENTS.has(member)
                    );
                })();
            if (!isTrackedButton) {
                continue;
            }

            // Parse attributes until unquoted/unbraced `>` or `/>`
            let braceDepth = 0;
            while (p < n) {
                const c = source[p];
                if (c === "'" || c === '"' || c === "`") {
                    const q = c;
                    p += 1;
                    while (p < n && source[p] !== q) {
                        if (source[p] === "\\") p += 2;
                        else p += 1;
                    }
                    p += 1;
                    continue;
                }
                if (c === "{") {
                    braceDepth += 1;
                    p += 1;
                    continue;
                }
                if (c === "}") {
                    braceDepth = Math.max(0, braceDepth - 1);
                    p += 1;
                    continue;
                }
                if (braceDepth === 0 && c === ">") {
                    p += 1;
                    break;
                }
                if (braceDepth === 0 && /[A-Za-z_]/.test(c)) {
                    let attrEnd = p + 1;
                    while (attrEnd < n && /[A-Za-z0-9_-]/.test(source[attrEnd])) attrEnd += 1;
                    const attrName = source.slice(p, attrEnd);
                    let afterAttr = attrEnd;
                    while (afterAttr < n && /\s/.test(source[afterAttr])) afterAttr += 1;
                    if (source[afterAttr] === "=" && DEPRECATED_BUTTON_PROPS.has(attrName)) {
                        issues.push({
                            severity: "warning",
                            message: `Deprecated prop "${attrName}" on <${tagName}>. Use ${DEPRECATED_BUTTON_PROPS.get(attrName)}.`,
                        });
                    }
                    p = attrEnd;
                    continue;
                }
                p += 1;
            }
            continue;
        }
        p += 1;
    }

    return issues;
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

    return filtered.map((s) => s.lines.join("\n").trim()).join("\n\n");
}

function isPlainObject(value) {
    return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function isValidRequestId(id) {
    return typeof id === "string" || (typeof id === "number" && Number.isInteger(id));
}

function buildExportsByPath(catalog) {
    const map = new Map();
    // Derive non-module exports directly from package.json (e.g. styles.css, package.json).
    const pkgPath = path.join(ROOT_DIR, "package.json");
    if (fs.existsSync(pkgPath)) {
        const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8"));
        for (const exportKey of Object.keys(pkg.exports ?? {})) {
            if (exportKey === "." || exportKey.includes("*")) {
                continue;
            }
            const specifier = `${catalog.packageName}${exportKey.slice(1)}`;
            if (!map.has(specifier)) {
                map.set(specifier, new Set());
            }
        }
    }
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
 * Create a pure, zero-dependency, read-only MCP JSON-RPC 2.0 request handler
 * backed by `docs/`. Zero shell execution, zero network calls, zero devDeps.
 */
export function createMcpHandler({ docsDir = DEFAULT_DOCS_DIR, changelogPath = null } = {}) {
    const resolvedDocsDir = path.resolve(docsDir);
    const resolvedChangelogPath = changelogPath
        ? path.resolve(changelogPath)
        : path.join(resolvedDocsDir, "..", "CHANGELOG.md");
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
        const searchEntries = JSON.parse(fs.readFileSync(searchIndexPath, "utf-8")).entries ?? [];

        const categoryIds = new Set(catalog.categories.map((cat) => cat.id));
        const presets = Array.isArray(catalog.tokens?.presets) ? catalog.tokens.presets : [];
        const presetsByName = new Map(presets.map((p) => [p.name.toLowerCase(), p]));

        const modulesByName = new Map();
        for (const mod of catalog.modules) {
            modulesByName.set(mod.docName.toLowerCase(), mod);
            modulesByName.set(mod.key.toLowerCase(), mod);
        }

        const recipesById = new Map(catalog.recipes.map((r) => [r.id.toLowerCase(), r]));
        const exportsByPath = buildExportsByPath(catalog);

        cache = {
            catalog,
            llmsTxt,
            searchEntries,
            categoryIds,
            presets,
            presetsByName,
            modulesByName,
            recipesById,
            exportsByPath,
        };
        return cache;
    };

    const callTool = (id, params) => {
        if (!params || typeof params !== "object" || Array.isArray(params)) {
            return jsonRpcError(id, -32602, "Invalid params: expected object.");
        }
        const toolName = params.name;
        if (typeof toolName !== "string" || !TOOL_BY_NAME.has(toolName)) {
            return jsonRpcError(id, -32602, `Unknown tool: "${String(toolName)}".`);
        }

        const toolDef = TOOL_BY_NAME.get(toolName);
        const validation = validateToolArgs(toolDef.inputSchema, params.arguments);
        if (!validation.ok) {
            return jsonRpcError(id, -32602, validation.message);
        }

        const args = validation.args;
        const state = loadState();

        switch (toolName) {
            case "search_components": {
                if (args.category !== undefined && !state.categoryIds.has(args.category)) {
                    return jsonRpcError(
                        id,
                        -32602,
                        `Unknown category "${args.category}". Valid: ${[...state.categoryIds].join(", ")}`,
                    );
                }
                const results = searchDocsIndex(state.searchEntries, {
                    q: args.query,
                    category: args.category ?? "",
                    status: args.status ?? "",
                    limit: args.limit ?? 25,
                });
                return {
                    jsonrpc: "2.0",
                    id,
                    result: textResult({ count: results.length, results }),
                };
            }

            case "get_component": {
                if (!isSafeDocName(args.name)) {
                    return jsonRpcError(id, -32602, "Invalid component name.");
                }
                const mod = state.modulesByName.get(args.name.toLowerCase());
                if (!mod) {
                    return {
                        jsonrpc: "2.0",
                        id,
                        result: errorResult(`Unknown component or module: "${args.name}".`),
                    };
                }
                return { jsonrpc: "2.0", id, result: textResult(mod) };
            }

            case "list_categories": {
                const categories = state.catalog.categories.map((cat) => ({
                    ...cat,
                    moduleCount: state.catalog.modules.filter((m) => m.category === cat.id).length,
                }));
                return {
                    jsonrpc: "2.0",
                    id,
                    result: textResult({ count: categories.length, categories }),
                };
            }

            case "get_tokens": {
                const modes = state.catalog.tokens?.modes ?? {};
                const payload = {};

                if (args.mode !== undefined) {
                    if (!Object.hasOwn(modes, args.mode)) {
                        return jsonRpcError(id, -32602, `Unknown theme mode: "${args.mode}".`);
                    }
                    payload.mode = args.mode;
                    payload.tokens = modes[args.mode];
                }

                if (args.preset !== undefined) {
                    const preset = state.presetsByName.get(args.preset.toLowerCase());
                    if (!preset) {
                        const available = state.presets.map((p) => p.name).join(", ");
                        return jsonRpcError(
                            id,
                            -32602,
                            `Unknown theme preset "${args.preset}". Available: ${available}`,
                        );
                    }
                    payload.preset = preset;
                }

                if (args.mode === undefined && args.preset === undefined) {
                    return { jsonrpc: "2.0", id, result: textResult(state.catalog.tokens) };
                }

                return { jsonrpc: "2.0", id, result: textResult(payload) };
            }

            case "get_recipe": {
                if (!args.name.trim()) {
                    return jsonRpcError(id, -32602, "Argument 'name' must be a non-empty string.");
                }
                const recipe = state.recipesById.get(args.name.trim().toLowerCase());
                if (!recipe) {
                    const available = state.catalog.recipes.map((r) => r.id).join(", ");
                    return {
                        jsonrpc: "2.0",
                        id,
                        result: errorResult(
                            `Unknown recipe "${args.name}". Available: ${available}`,
                        ),
                    };
                }
                return { jsonrpc: "2.0", id, result: textResult(recipe) };
            }

            case "validate_imports": {
                const issues = scanImportsAndJsx(args.code, state.exportsByPath);
                return {
                    jsonrpc: "2.0",
                    id,
                    result: textResult({ valid: issues.length === 0, issues }),
                };
            }

            case "get_migration_guide": {
                const changelogText = fs.existsSync(resolvedChangelogPath)
                    ? fs.readFileSync(resolvedChangelogPath, "utf-8")
                    : "";
                const effectiveTo = args.to ?? state.catalog.packageVersion;
                const changelogExcerpt = extractChangelogExcerpt(
                    changelogText,
                    args.from,
                    effectiveTo,
                );
                return {
                    jsonrpc: "2.0",
                    id,
                    result: textResult({
                        from: args.from ?? null,
                        to: effectiveTo,
                        codemods: [
                            {
                                name: "button-props",
                                command: "npm run dx -- codemod button-props <path> --dry-run",
                                description:
                                    "Migrates legacy Button props to current priority/shape API (also available via `npm run codemod:button -- <path>`).",
                            },
                        ],
                        changelogExcerpt,
                    }),
                };
            }

            default:
                return jsonRpcError(id, -32602, `Unknown tool: "${toolName}".`);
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
        if (!isPlainObject(message) || message.jsonrpc !== "2.0") {
            return jsonRpcError(
                isValidRequestId(message?.id) ? message.id : null,
                -32600,
                "Invalid JSON-RPC request.",
            );
        }

        const { id, method, params } = message;
        if (typeof method !== "string" || method.length === 0) {
            return jsonRpcError(isValidRequestId(id) ? id : null, -32600, "Invalid method.");
        }

        if (id === undefined) {
            return null;
        }
        if (!isValidRequestId(id)) {
            return jsonRpcError(null, -32600, "Invalid request id.");
        }

        try {
            if (method === "initialize") {
                if (
                    !isPlainObject(params) ||
                    typeof params.protocolVersion !== "string" ||
                    !isPlainObject(params.capabilities) ||
                    !isPlainObject(params.clientInfo) ||
                    typeof params.clientInfo.name !== "string" ||
                    typeof params.clientInfo.version !== "string"
                ) {
                    return jsonRpcError(
                        id,
                        -32602,
                        "Invalid initialize params: expected protocolVersion, capabilities, and clientInfo.{name,version}.",
                    );
                }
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
                if (
                    params !== undefined &&
                    (!isPlainObject(params) ||
                        (params.cursor !== undefined && typeof params.cursor !== "string"))
                ) {
                    return jsonRpcError(
                        id,
                        -32602,
                        "Invalid params: expected optional { cursor?: string }.",
                    );
                }
                return { jsonrpc: "2.0", id, result: { tools: TOOL_DEFINITIONS } };
            }

            if (method === "tools/call") {
                return callTool(id, params);
            }

            if (method === "resources/list") {
                if (
                    params !== undefined &&
                    (!isPlainObject(params) ||
                        (params.cursor !== undefined && typeof params.cursor !== "string"))
                ) {
                    return jsonRpcError(
                        id,
                        -32602,
                        "Invalid params: expected optional { cursor?: string }.",
                    );
                }
                const state = loadState();
                const resources = [
                    {
                        uri: "ui://catalog",
                        name: "Component Catalog (JSON)",
                        mimeType: "application/json",
                    },
                    { uri: "ui://llms.txt", name: "LLMs Index", mimeType: "text/plain" },
                    {
                        uri: "ui://tokens",
                        name: "Design Tokens (JSON)",
                        mimeType: "application/json",
                    },
                    ...state.catalog.modules.map((mod) => ({
                        uri: `ui://docs/${mod.docName}`,
                        name: `${mod.docName} Docs`,
                        mimeType: "text/markdown",
                    })),
                ];
                return { jsonrpc: "2.0", id, result: { resources } };
            }

            if (method === "resources/read") {
                if (!isPlainObject(params) || typeof params.uri !== "string" || !params.uri) {
                    return jsonRpcError(id, -32602, "Invalid params: expected { uri: string }.");
                }
                const resource = readResource(params.uri);
                if (resource.error) {
                    return jsonRpcError(id, -32002, resource.error);
                }
                return { jsonrpc: "2.0", id, result: { contents: [resource] } };
            }

            return jsonRpcError(id, -32601, `Method not found: "${method}".`);
        } catch (error) {
            process.stderr.write(
                `[wtasnorg-ui-mcp] ${error instanceof Error ? error.message : String(error)}\n`,
            );
            return jsonRpcError(id, -32603, "Internal error.");
        }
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
