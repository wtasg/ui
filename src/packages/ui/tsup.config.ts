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
    "billing",
    "auth",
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

function hasUseClientDirective(source) {
    return /^\s*(["'])use client\1;?/.test(source);
}

function sourceHasUseClientDirective(filePath) {
    if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
        return false;
    }

    return hasUseClientDirective(fs.readFileSync(filePath, "utf8"));
}

/**
 * Rollup warns about and strips module-level "use client" directives during
 * tree-shaking. Blank the directive out before Rollup runs (keeping line
 * numbers stable); client-boundary outputs are marked again after all formats
 * are written.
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

const clientBoundaryOutputs = new Map();

/**
 * Track which emitted files originate from a source module that declares the
 * client boundary. Facades expose their entryPoint in the esbuild metafile;
 * shared chunks list their contributing inputs. Only outputs that depend on a
 * source module with `"use client"` should receive the directive.
 */
function collectClientBoundaryOutputs() {
    return {
        name: "collect-client-boundary-outputs",
        setup(build) {
            build.onEnd((result) => {
                if (!result.metafile) {
                    return;
                }

                for (const [outputPath, output] of Object.entries(result.metafile.outputs)) {
                    if (!/\.(cjs|js|mjs)$/.test(outputPath)) {
                        continue;
                    }

                    const sourceInputs = [
                        ...Object.keys(output.inputs),
                        ...(output.entryPoint ? [output.entryPoint] : []),
                    ];
                    const isClientBoundary = sourceInputs.some((sourcePath) => {
                        const absoluteSource = path.resolve(sourcePath);
                        if (!absoluteSource.startsWith(`${srcRoot}${path.sep}`)) {
                            return false;
                        }

                        return sourceHasUseClientDirective(absoluteSource);
                    });

                    clientBoundaryOutputs.set(path.resolve(outputPath), isClientBoundary);
                }
            });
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

function stripLeadingDirectives(source) {
    let body = source;
    for (;;) {
        const next = body.replace(/^\s*(["'])(?:use client|use strict)\1;?/, "");
        if (next === body) {
            return body;
        }
        body = next;
    }
}

function hasSubstantiveCode(source) {
    const withoutDirectives = stripLeadingDirectives(source)
        .replace(/\/\/# sourceMappingURL=.*$/gm, "")
        .trim();

    return withoutDirectives.length > 0;
}

/**
 * Restore the client boundary only on non-empty emitted modules that originate
 * from a source module declaring `"use client"`. Non-client outputs (utilities,
 * validation helpers, and non-client barrels) stay importable from server
 * components, and directive-only shared stubs are left unmarked. Shift source
 * maps by the prepended line. Empty facade maps are removed along with their
 * sourceMappingURL comment so tarballs do not ship source maps with no mappings.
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

        const shouldMarkClient =
            clientBoundaryOutputs.get(path.resolve(filePath)) === true &&
            hasSubstantiveCode(source);
        const hasDirective = hasUseClientDirective(source);
        if (!shouldMarkClient && hasDirective) {
            throw new Error(`${filePath} unexpectedly retained a client boundary directive.`);
        }

        const code = shouldMarkClient && !hasDirective ? `"use client";\n${source}` : source;

        fs.writeFileSync(filePath, code, "utf8");

        if (map && shouldMarkClient && !hasDirective) {
            map.mappings = `;${map.mappings}`;
            fs.writeFileSync(mapPath, JSON.stringify(map), "utf8");
        }
    }
}

async function copyRawColorsCss() {
    const src = path.join(srcRoot, "styles", "colors.generated.css");
    const dest = path.join(outDir, "colors.css");
    fs.copyFileSync(src, dest);
}

async function copyColorPaletteTools() {
    const toolsDir = path.join(outDir, "tools");
    fs.mkdirSync(toolsDir, { recursive: true });
    fs.copyFileSync(
        path.join(repoRoot, "scripts", "generate-color-palette.mjs"),
        path.join(toolsDir, "generate-color-palette.mjs"),
    );
    fs.copyFileSync(
        path.join(srcRoot, "styles", "palette.json"),
        path.join(toolsDir, "palette.json"),
    );
}

async function onBuildSuccess() {
    await restoreUseClientDirective();
    await copyRawColorsCss();
    await copyColorPaletteTools();
}

export default defineConfig({
    entry: collectEntries(),
    format: ["esm", "cjs"],
    dts: {
        tsconfig: path.join(uiRoot, "tsconfig.json"),
    },
    sourcemap: true,
    clean: true,
    external: ["lucide-react", "react", "react-dom", "react-hook-form", "zod"],
    esbuildPlugins: [collectClientBoundaryOutputs()],
    // Rollup tree-shaking plus multi-entry chunking keeps every component as an
    // importable module so consumers only pay for what they import. The plugins
    // strip directives before Rollup and restore client-boundary ones afterwards.
    treeshake: true,
    splitting: true,
    minify: false,
    injectStyle: false, // Don't inject, we want a separate CSS file
    esbuildOptions(options) {
        options.jsx = "automatic";
    },
    plugins: [stripUseClientDirective()],
    onSuccess: onBuildSuccess,
});
