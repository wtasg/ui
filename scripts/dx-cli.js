#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { searchDocsIndex } from "./lib/docs-api.js";

const ENTRY_PATH = fileURLToPath(import.meta.url);
const ROOT_DIR = path.resolve(path.dirname(ENTRY_PATH), "..");
const DEFAULT_DOCS_DIR = path.join(ROOT_DIR, "docs");

const CODEMODS = Object.freeze({
    "button-props": {
        name: "button-props",
        script: path.join(ROOT_DIR, "scripts", "codemod-button-props.js"),
        description: "Migrates legacy Button/ButtonLink/IconButton variant & radius props.",
    },
});

const SOURCE_EXTENSIONS = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs"]);
const STYLE_EXTENSIONS = new Set([".css"]);
const SCAN_ROOT_DIRS = ["src", "app", "pages", "components"];

function stripCommentsSimple(code) {
    let out = "";
    let i = 0;
    while (i < code.length) {
        if (code[i] === "/" && code[i + 1] === "/") {
            while (i < code.length && code[i] !== "\n") i += 1;
            continue;
        }
        if (code[i] === "/" && code[i + 1] === "*") {
            i += 2;
            while (i < code.length && !(code[i] === "*" && code[i + 1] === "/")) i += 1;
            i += 2;
            out += " ";
            continue;
        }
        out += code[i];
        i += 1;
    }
    return out;
}

function loadCatalog(docsDir = DEFAULT_DOCS_DIR) {
    return JSON.parse(fs.readFileSync(path.join(docsDir, "catalog.json"), "utf-8"));
}

function loadSearchEntries(docsDir = DEFAULT_DOCS_DIR) {
    const searchIndexPath = path.join(docsDir, "api", "v1", "search-index.json");
    if (fs.existsSync(searchIndexPath)) {
        return JSON.parse(fs.readFileSync(searchIndexPath, "utf-8")).entries ?? [];
    }
    return [];
}

function buildValidImportPaths(catalog, rootPkgPath = path.join(ROOT_DIR, "package.json")) {
    const valid = new Set(["@wtasnorg/ui"]);
    for (const mod of catalog.modules ?? []) {
        if (mod.categoryImportPath) {
            valid.add(mod.categoryImportPath);
        }
        if (mod.importPath) {
            valid.add(mod.importPath);
        }
    }
    if (fs.existsSync(rootPkgPath)) {
        const pkg = JSON.parse(fs.readFileSync(rootPkgPath, "utf-8"));
        for (const exportKey of Object.keys(pkg.exports ?? {})) {
            if (exportKey !== "." && !exportKey.includes("*")) {
                valid.add(`${catalog.packageName}${exportKey.slice(1)}`);
            }
        }
    }
    return valid;
}

function walkSourceFiles(dir, out = [], extensions = SOURCE_EXTENSIONS) {
    if (!fs.existsSync(dir)) {
        return out;
    }
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        if (entry.name === "node_modules" || entry.name === "dist" || entry.name === ".git") {
            continue;
        }
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            walkSourceFiles(full, out, extensions);
        } else if (entry.isFile() && extensions.has(path.extname(entry.name))) {
            out.push(full);
        }
    }
    return out;
}

function parseMajor(range) {
    const match = /(\d+)/.exec(String(range ?? ""));
    return match ? Number.parseInt(match[1], 10) : null;
}

function compareNodeVersion(current, minimum) {
    const a = current
        .replace(/^v/, "")
        .split(".")
        .map((n) => Number.parseInt(n, 10) || 0);
    const b = minimum.split(".").map((n) => Number.parseInt(n, 10) || 0);
    for (let i = 0; i < 3; i += 1) {
        if ((a[i] ?? 0) !== (b[i] ?? 0)) {
            return (a[i] ?? 0) - (b[i] ?? 0);
        }
    }
    return 0;
}

export function runDoctor(targetDir = process.cwd(), { docsDir = DEFAULT_DOCS_DIR } = {}) {
    const resolvedDir = path.resolve(targetDir);
    const pkgPath = path.join(resolvedDir, "package.json");
    const checks = [];
    const issues = [];

    const minNode = "22.22.2";
    const nodeOk = compareNodeVersion(process.version, minNode) >= 0;
    checks.push({
        id: "node-version",
        ok: nodeOk,
        detail: `${process.version} (requires >=${minNode})`,
    });
    if (!nodeOk) {
        issues.push({
            severity: "error",
            check: "node-version",
            message: `Node ${process.version} is older than required >=${minNode}.`,
        });
    }

    if (!fs.existsSync(pkgPath)) {
        issues.push({
            severity: "error",
            check: "package-json",
            message: `No package.json found at ${resolvedDir}.`,
        });
        return { ok: false, targetDir: resolvedDir, checks, issues };
    }

    const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8"));
    const deps = {
        ...(pkg.dependencies ?? {}),
        ...(pkg.devDependencies ?? {}),
        ...(pkg.peerDependencies ?? {}),
    };

    const reactMajor = parseMajor(deps.react);
    const reactOk = reactMajor === 18 || reactMajor === 19;
    checks.push({ id: "react-peer", ok: reactOk, detail: deps.react ?? "missing" });
    if (!reactOk) {
        issues.push({
            severity: "error",
            check: "react-peer",
            message: `Expected react ^18 or ^19 (found: ${deps.react ?? "missing"}).`,
        });
    }

    const twMajor = parseMajor(deps.tailwindcss);
    const twOk = twMajor !== null && twMajor >= 4;
    checks.push({ id: "tailwindcss-peer", ok: twOk, detail: deps.tailwindcss ?? "missing" });
    if (!twOk) {
        issues.push({
            severity: "error",
            check: "tailwindcss-peer",
            message: `Expected tailwindcss >=4 (found: ${deps.tailwindcss ?? "missing"}).`,
        });
    }

    const hasZod = Boolean(deps.zod);
    checks.push({
        id: "zod-optional",
        ok: true,
        detail: hasZod ? `installed (${deps.zod})` : "not installed (optional)",
    });

    const catalog = loadCatalog(docsDir);
    const validPaths = buildValidImportPaths(catalog);
    const files = [];
    const cssFiles = [];
    for (const rootName of SCAN_ROOT_DIRS) {
        const candidate = path.join(resolvedDir, rootName);
        walkSourceFiles(candidate, files, SOURCE_EXTENSIONS);
        walkSourceFiles(candidate, cssFiles, STYLE_EXTENSIONS);
    }
    let sawStylesImport = false;
    const invalidImports = [];

    for (const cssFile of cssFiles) {
        const cssText = stripCommentsSimple(fs.readFileSync(cssFile, "utf-8"));
        if (cssText.includes("@wtasnorg/ui/styles.css")) {
            sawStylesImport = true;
        }
    }

    for (const file of files) {
        const text = stripCommentsSimple(fs.readFileSync(file, "utf-8"));
        if (text.includes("@wtasnorg/ui/styles.css")) {
            sawStylesImport = true;
        }
        const specifiers = [
            ...[...text.matchAll(/from\s+["'](@wtasnorg\/ui[^"']*)["']/g)].map((m) => m[1]),
            ...[...text.matchAll(/\bimport\s+["'](@wtasnorg\/ui[^"']*)["']/g)].map((m) => m[1]),
        ];
        for (const specifier of specifiers) {
            if (!validPaths.has(specifier)) {
                invalidImports.push({
                    file: path.relative(resolvedDir, file),
                    specifier,
                });
            }
        }
    }

    if (files.length > 0 || cssFiles.length > 0) {
        checks.push({
            id: "styles-import",
            ok: sawStylesImport,
            detail: sawStylesImport
                ? "found @wtasnorg/ui/styles.css"
                : "not found under src/app/pages/components",
        });
        if (!sawStylesImport) {
            issues.push({
                severity: "warning",
                check: "styles-import",
                message: "No `@wtasnorg/ui/styles.css` import detected.",
            });
        }
    }

    if (invalidImports.length > 0) {
        for (const item of invalidImports) {
            issues.push({
                severity: "error",
                check: "subpath-imports",
                message: `Invalid subpath "${item.specifier}" in ${item.file}.`,
            });
        }
    }
    checks.push({
        id: "subpath-imports",
        ok: invalidImports.length === 0,
        detail: `${invalidImports.length} invalid import(s)`,
    });

    const ok = !issues.some((issue) => issue.severity === "error");
    return { ok, targetDir: resolvedDir, checks, issues };
}

export function runList({ category = "", docsDir = DEFAULT_DOCS_DIR } = {}) {
    const catalog = loadCatalog(docsDir);
    const modules = catalog.modules
        .filter((mod) => !category || mod.category === category)
        .map((mod) => ({
            docName: mod.docName,
            category: mod.category,
            status: mod.status,
            importPath: mod.importPath,
        }));
    const recipes = category
        ? []
        : catalog.recipes.map((recipe) => ({
              id: recipe.id,
              title: recipe.title,
              importPath: recipe.importPath,
          }));
    return {
        category: category || null,
        moduleCount: modules.length,
        recipeCount: recipes.length,
        modules,
        recipes,
    };
}

export function runSearch(
    query,
    { category = "", status = "", limit = 25, docsDir = DEFAULT_DOCS_DIR } = {},
) {
    const entries = loadSearchEntries(docsDir);
    const results = searchDocsIndex(entries, { q: query, category, status, limit });
    return { query, count: results.length, results };
}

export function runSnippet(name, { docsDir = DEFAULT_DOCS_DIR } = {}) {
    const catalog = loadCatalog(docsDir);
    const needle = String(name ?? "")
        .trim()
        .toLowerCase();
    if (!needle) {
        return { ok: false, error: "Please provide a component or recipe name." };
    }

    const recipe = catalog.recipes.find((r) => r.id.toLowerCase() === needle);
    if (recipe) {
        return {
            ok: true,
            kind: "recipe",
            name: recipe.id,
            title: recipe.title,
            importPath: recipe.importPath,
            code: recipe.code,
        };
    }

    const mod =
        catalog.modules.find(
            (m) => m.docName.toLowerCase() === needle || m.key.toLowerCase() === needle,
        ) ??
        catalog.modules.find((m) =>
            (m.exports ?? []).some((entry) => entry.name.toLowerCase() === needle),
        );
    if (!mod) {
        return { ok: false, error: `Unknown component or recipe: "${name}".` };
    }

    return {
        ok: true,
        kind: "module",
        name: mod.docName,
        importPath: mod.importPath,
        code: mod.example ?? `import { ${mod.docName} } from "${mod.importPath}";\n`,
    };
}

export function runCodemod(name, targetPath = ".", { dryRun = false } = {}) {
    const codemod = Object.hasOwn(CODEMODS, name) ? CODEMODS[name] : null;
    if (!codemod) {
        return {
            ok: false,
            error: `Unknown codemod "${name}". Available: ${Object.keys(CODEMODS).join(", ")}`,
        };
    }

    const args = [codemod.script];
    if (dryRun) {
        args.push("--dry-run");
    }
    args.push(path.resolve(targetPath));

    const result = spawnSync(process.execPath, args, { encoding: "utf-8" });
    return {
        ok: result.status === 0,
        codemod: codemod.name,
        dryRun,
        targetPath: path.resolve(targetPath),
        exitCode: result.status ?? 1,
        stdout: (result.stdout ?? "").trim(),
        stderr: (result.stderr ?? "").trim(),
    };
}

function parseArgs(argv) {
    const flags = { json: false, dryRun: false, category: "", status: "", limit: 25 };
    const positional = [];

    for (let i = 0; i < argv.length; i += 1) {
        const token = argv[i];
        if (token === "--json") {
            flags.json = true;
        } else if (token === "--dry-run") {
            flags.dryRun = true;
        } else if (token.startsWith("--category=")) {
            flags.category = token.slice("--category=".length);
        } else if (token === "--category" && argv[i + 1] !== undefined) {
            flags.category = argv[i + 1];
            i += 1;
        } else if (token.startsWith("--status=")) {
            flags.status = token.slice("--status=".length);
        } else if (token === "--status" && argv[i + 1] !== undefined) {
            flags.status = argv[i + 1];
            i += 1;
        } else if (token.startsWith("--limit=")) {
            flags.limit = Number.parseInt(token.slice("--limit=".length), 10) || 25;
        } else if (token === "--limit" && argv[i + 1] !== undefined) {
            flags.limit = Number.parseInt(argv[i + 1], 10) || 25;
            i += 1;
        } else {
            positional.push(token);
        }
    }

    return { command: positional[0] ?? "help", args: positional.slice(1), flags };
}

function printOutput(data, jsonMode, humanFormatter) {
    if (jsonMode) {
        process.stdout.write(`${JSON.stringify(data, null, 2)}\n`);
        return;
    }
    process.stdout.write(`${humanFormatter(data)}\n`);
}

function main() {
    const { command, args, flags } = parseArgs(process.argv.slice(2));

    switch (command) {
        case "doctor": {
            const report = runDoctor(args[0] ?? process.cwd());
            printOutput(report, flags.json, (r) => {
                const lines = [`@wtasnorg/ui doctor (${r.targetDir})`];
                for (const check of r.checks) {
                    lines.push(`  ${check.ok ? "✓" : "✗"} ${check.id}: ${check.detail}`);
                }
                for (const issue of r.issues) {
                    lines.push(`  [${issue.severity}] ${issue.message}`);
                }
                return lines.join("\n");
            });
            process.exitCode = report.ok ? 0 : 1;
            return;
        }

        case "list": {
            const result = runList({ category: flags.category });
            printOutput(result, flags.json, (r) => {
                const lines = [`Modules (${r.moduleCount}):`];
                for (const mod of r.modules) {
                    lines.push(`  - ${mod.docName} (${mod.importPath})`);
                }
                if (r.recipes.length > 0) {
                    lines.push("", `Recipes (${r.recipeCount}):`);
                    for (const recipe of r.recipes) {
                        lines.push(`  - ${recipe.id}: ${recipe.title}`);
                    }
                }
                return lines.join("\n");
            });
            return;
        }

        case "search": {
            const query = args.join(" ");
            const result = runSearch(query, {
                category: flags.category,
                status: flags.status,
                limit: flags.limit,
            });
            printOutput(result, flags.json, (r) => {
                if (r.count === 0) {
                    return `No results for "${r.query}".`;
                }
                return r.results
                    .map((entry) => `- ${entry.docName} (${entry.importPath}): ${entry.summary}`)
                    .join("\n");
            });
            return;
        }

        case "snippet": {
            const result = runSnippet(args[0] ?? "");
            printOutput(result, flags.json, (r) => {
                if (!r.ok) {
                    return r.error;
                }
                return `// ${r.importPath}\n${r.code}`;
            });
            process.exitCode = result.ok ? 0 : 1;
            return;
        }

        case "codemod": {
            const result = runCodemod(args[0] ?? "", args[1] ?? ".", { dryRun: flags.dryRun });
            printOutput(result, flags.json, (r) => {
                if (!r.ok && r.error) {
                    return r.error;
                }
                return [
                    `codemod ${r.codemod} (${r.dryRun ? "dry-run" : "write"}) exit=${r.exitCode}`,
                    r.stdout,
                    r.stderr,
                ]
                    .filter(Boolean)
                    .join("\n");
            });
            process.exitCode = result.ok ? 0 : 1;
            return;
        }

        case "help":
        case "--help":
        case "-h": {
            const help = {
                usage: "npm run dx -- <command> [args] [--json]",
                commands: [
                    "doctor [dir]",
                    "list [--category <id>]",
                    "search <query> [--category <id>] [--status <status>] [--limit <n>]",
                    "snippet <component-or-recipe>",
                    "codemod button-props [path] [--dry-run]",
                ],
            };
            printOutput(help, flags.json, (h) =>
                [`Usage: ${h.usage}`, "", "Commands:", ...h.commands.map((c) => `  ${c}`)].join(
                    "\n",
                ),
            );
            return;
        }

        default: {
            printOutput(
                { ok: false, error: `Unknown command "${command}". Run with --help.` },
                flags.json,
                (err) => err.error,
            );
            process.exitCode = 1;
        }
    }
}

if (process.argv[1] && path.resolve(process.argv[1]) === ENTRY_PATH) {
    main();
}
