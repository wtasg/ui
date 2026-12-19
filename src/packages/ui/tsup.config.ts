import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "tsup";

const uiRoot = path.dirname(fileURLToPath(import.meta.url));
const srcRoot = path.join(uiRoot, "src");
const repoRoot = path.resolve(uiRoot, "../../..");
const outDir = path.join(repoRoot, "dist");

const CATEGORIES = [
    "primitives",
    "components",
    "layouts",
    "features",
    "forms",
    "theming",
    "icons",
    "hooks",
    "utils",
];

function resolveModule(fromFile, specifier) {
    const base = path.resolve(path.dirname(fromFile), specifier);
    const candidates = [base, `${base}.ts`, `${base}.tsx`];

    for (const candidate of candidates) {
        if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
            return candidate;
        }
    }

    throw new Error(`Unable to resolve "${specifier}" from ${fromFile}`);
}

function entryName(filePath) {
    return path
        .relative(srcRoot, filePath)
        .split(path.sep)
        .join("/")
        .replace(/\.(ts|tsx)$/, "");
}

/**
 * Emit the package entry, every category barrel, and every public module
 * referenced by those barrels. Internal helpers remain shared chunks instead of
 * becoming accidentally importable entry points.
 */
function collectEntries() {
    const entries = {
        index: path.join(srcRoot, "index.ts"),
        // Public Button types are shared by Button declarations; keeping this
        // module as an entry prevents rollup-plugin-dts from emitting private
        // shared type chunks that downstream declaration emit cannot name.
        "primitives/button.types": path.join(srcRoot, "primitives", "button.types.ts"),
    };

    for (const category of CATEGORIES) {
        const indexPath = path.join(srcRoot, category, "index.ts");
        entries[`${category}/index`] = indexPath;

        const source = fs.readFileSync(indexPath, "utf8");
        for (const match of source.matchAll(/from\s+["'](\.\/[^"']+)["']/g)) {
            const modulePath = resolveModule(indexPath, match[1]);
            entries[entryName(modulePath)] = modulePath;
        }
    }

    return entries;
}

/**
 * Rollup warns about and strips module-level "use client" directives during
 * tree-shaking. Blank the directive out before Rollup runs (keeping line
 * numbers stable) and restore it after all formats are written.
 */
function stripUseClientDirective() {
    return {
        name: "strip-use-client",
        renderChunk(code, info) {
            if (info.type !== "chunk" || !/\.(cjs|js|mjs)$/.test(info.path)) {
                return;
            }

            const match = code.match(/^(["'])use client\1;?/);
            if (!match) {
                return;
            }

            return {
                code: " ".repeat(match[0].length) + code.slice(match[0].length),
            };
        },
    };
}

function collectOutputModules(directory, files = []) {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
        const filePath = path.join(directory, entry.name);

        if (entry.isDirectory()) {
            collectOutputModules(filePath, files);
        } else if (/\.(cjs|js|mjs)$/.test(entry.name)) {
            files.push(filePath);
        }
    }

    return files;
}

function collapseDuplicateSourceMapComments(source) {
    return source.replace(/(\/\/# sourceMappingURL=[^\n]+)(?:\n\1)+/g, "$1");
}

function isEmptySourceMap(map) {
    return (
        !Array.isArray(map.sources) || map.sources.length === 0 || !map.mappings.replace(/;/g, "")
    );
}

/**
 * Restore the client boundary as the first statement of every emitted JS
 * module and shift source maps by the prepended line. Empty facade maps are
 * removed along with their sourceMappingURL comment so tarballs do not ship
 * source maps with no mappings.
 */
async function restoreUseClientDirective() {
    for (const filePath of collectOutputModules(outDir)) {
        let source = collapseDuplicateSourceMapComments(fs.readFileSync(filePath, "utf8"));
        const mapPath = `${filePath}.map`;
        let map = fs.existsSync(mapPath) ? JSON.parse(fs.readFileSync(mapPath, "utf8")) : null;

        if (map && isEmptySourceMap(map)) {
            fs.rmSync(mapPath);
            map = null;
            const sourceMapCommentIndex = source.lastIndexOf("//# sourceMappingURL=");
            if (sourceMapCommentIndex !== -1) {
                source = source.slice(0, sourceMapCommentIndex).trimEnd();
            }
        }

        const hasDirective = /^(["'])use client\1;?/.test(source);
        const code = hasDirective ? source : `"use client";\n${source}`;

        fs.writeFileSync(filePath, code, "utf8");

        if (map && !hasDirective) {
            map.mappings = `;${map.mappings}`;
            fs.writeFileSync(mapPath, JSON.stringify(map), "utf8");
        }
    }
}

export default defineConfig({
    entry: collectEntries(),
    format: ["esm", "cjs"],
    dts: {
        tsconfig: path.join(uiRoot, "tsconfig.json"),
    },
    sourcemap: true,
    clean: true,
    external: ["react", "react-dom", "react-hook-form", "zod"],
    // Rollup tree-shaking plus multi-entry chunking keeps every component as an
    // importable module so consumers only pay for what they import. The plugin
    // strips directives before Rollup and onSuccess restores them afterwards.
    treeshake: true,
    splitting: true,
    minify: false,
    injectStyle: false, // Don't inject, we want a separate CSS file
    esbuildOptions(options) {
        options.jsx = "automatic";
    },
    plugins: [stripUseClientDirective()],
    onSuccess: restoreUseClientDirective,
});
