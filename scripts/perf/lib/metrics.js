import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

export const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");

export function round(value, digits = 2) {
    if (!Number.isFinite(value)) {
        return value;
    }

    const factor = 10 ** digits;
    return Math.round(value * factor) / factor;
}

export function median(values) {
    const sorted = values.filter((value) => Number.isFinite(value)).sort((a, b) => a - b);

    if (sorted.length === 0) {
        return null;
    }

    const middle = Math.floor(sorted.length / 2);
    if (sorted.length % 2 === 0) {
        return (sorted[middle - 1] + sorted[middle]) / 2;
    }

    return sorted[middle];
}

export function mean(values) {
    const finite = values.filter((value) => Number.isFinite(value));

    if (finite.length === 0) {
        return null;
    }

    return finite.reduce((sum, value) => sum + value, 0) / finite.length;
}

export function formatBytes(bytes) {
    if (typeof bytes !== "number" || !Number.isFinite(bytes)) {
        return "n/a";
    }

    if (bytes < 1024) {
        return `${Math.round(bytes)} B`;
    }

    if (bytes < 1024 * 1024) {
        return `${(bytes / 1024).toFixed(1)} kB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function measureFile(filePath) {
    const absolutePath = path.isAbsolute(filePath) ? filePath : path.join(ROOT_DIR, filePath);

    if (!fs.existsSync(absolutePath)) {
        throw new Error(`Missing performance input: ${filePath}. Run \`npm run build\` first.`);
    }

    const buffer = fs.readFileSync(absolutePath);

    return {
        path: path.relative(ROOT_DIR, absolutePath).split(path.sep).join("/"),
        rawBytes: buffer.length,
        gzipBytes: zlib.gzipSync(buffer, { level: 9 }).length,
        brotliBytes: zlib.brotliCompressSync(buffer).length,
    };
}

function globToRegExp(pattern) {
    let source = "^";

    for (let index = 0; index < pattern.length; index += 1) {
        const character = pattern[index];

        if (character === "*") {
            if (pattern[index + 1] === "*") {
                index += 1;
                if (pattern[index + 1] === "/") {
                    index += 1;
                    source += "(?:.*/)?";
                } else {
                    source += ".*";
                }
            } else {
                source += "[^/]*";
            }
        } else if (character === "?") {
            source += "[^/]";
        } else {
            source += character.replace(/[.+^${}()|[\]\\]/g, "\\$&");
        }
    }

    return new RegExp(`${source}$`);
}

function collectFiles(directory, files = []) {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
        const filePath = path.join(directory, entry.name);

        if (entry.isDirectory()) {
            collectFiles(filePath, files);
        } else if (entry.isFile()) {
            files.push(filePath);
        }
    }

    return files;
}

function resolveGlob(pattern) {
    const relativePattern = path.isAbsolute(pattern)
        ? path.relative(ROOT_DIR, pattern).split(path.sep).join("/")
        : pattern.split(path.sep).join("/");
    const segments = relativePattern.split("/");
    const wildcardIndex = segments.findIndex(
        (segment) => segment.includes("*") || segment.includes("?"),
    );
    const baseDirectory = path.resolve(
        ROOT_DIR,
        wildcardIndex === -1
            ? segments.slice(0, -1).join("/")
            : segments.slice(0, wildcardIndex).join("/"),
    );

    if (!fs.existsSync(baseDirectory)) {
        throw new Error(
            `Missing performance input directory: ${path.relative(ROOT_DIR, baseDirectory)}. Run \`npm run build\` first.`,
        );
    }

    const matcher = globToRegExp(relativePattern);

    return collectFiles(baseDirectory)
        .map((filePath) => ({
            absolutePath: filePath,
            relativePath: path.relative(ROOT_DIR, filePath).split(path.sep).join("/"),
        }))
        .filter((file) => matcher.test(file.relativePath))
        .sort((a, b) => a.relativePath.localeCompare(b.relativePath))
        .map((file) => file.absolutePath);
}

export function measureBundle(id, spec) {
    const files = spec.path ? [spec.path] : resolveGlob(spec.glob);

    if (files.length === 0) {
        throw new Error(
            `No files matched performance bundle "${id}" (${spec.glob ?? spec.path}). Run \`npm run build\` first.`,
        );
    }

    const measuredFiles = files.map((filePath) => measureFile(filePath));

    return {
        id,
        label: spec.label ?? spec.path ?? spec.glob,
        files: measuredFiles,
        rawBytes: measuredFiles.reduce((sum, file) => sum + file.rawBytes, 0),
        gzipBytes: measuredFiles.reduce((sum, file) => sum + file.gzipBytes, 0),
        brotliBytes: measuredFiles.reduce((sum, file) => sum + file.brotliBytes, 0),
    };
}

async function measureConsumerBundle(id, spec) {
    const entryPath = path.resolve(ROOT_DIR, spec.entry);

    if (!fs.existsSync(entryPath)) {
        throw new Error(`Missing consumer bundle fixture: ${spec.entry}.`);
    }

    const { build } = await import("vite");
    const outDir = fs.mkdtempSync(path.join(os.tmpdir(), "wtasg-consumer-"));
    const bundledModules = new Set();

    try {
        await build({
            configFile: false,
            root: ROOT_DIR,
            logLevel: "silent",
            publicDir: false,
            plugins: [
                {
                    name: "wtasg-perf-consumer-modules",
                    generateBundle(_options, bundle) {
                        for (const output of Object.values(bundle)) {
                            if (output.type === "chunk") {
                                for (const moduleId of Object.keys(output.modules)) {
                                    bundledModules.add(moduleId);
                                }
                            }
                        }
                    },
                },
            ],
            build: {
                outDir,
                emptyOutDir: true,
                minify: true,
                sourcemap: false,
                write: true,
                rollupOptions: {
                    input: entryPath,
                    external: [/^react($|\/)/, /^react-dom($|\/)/],
                    output: {
                        entryFileNames: "index.js",
                        chunkFileNames: "chunks/[name]-[hash].js",
                        assetFileNames: "[name][extname]",
                    },
                },
            },
        });

        const forbiddenImports = spec.forbiddenImports ?? [];
        const unexpectedPackages = forbiddenImports.filter((packageName) =>
            [...bundledModules].some((moduleId) => {
                const normalized = moduleId.split(path.sep).join("/");
                return (
                    normalized === packageName ||
                    normalized.includes(`/node_modules/${packageName}/`)
                );
            }),
        );

        if (unexpectedPackages.length > 0) {
            throw new Error(
                `Consumer bundle "${id}" unexpectedly includes: ${unexpectedPackages.join(", ")}.`,
            );
        }

        const outputFiles = collectFiles(outDir).filter((filePath) => /\.[cm]?js$/.test(filePath));
        if (outputFiles.length === 0) {
            throw new Error(`Consumer bundle "${id}" produced no JavaScript output.`);
        }

        const measuredFiles = outputFiles.map((filePath) => ({
            ...measureFile(filePath),
            path: `${spec.entry}#${path.relative(outDir, filePath).split(path.sep).join("/")}`,
        }));

        return {
            id,
            label: spec.label ?? spec.entry,
            files: measuredFiles,
            rawBytes: measuredFiles.reduce((sum, file) => sum + file.rawBytes, 0),
            gzipBytes: measuredFiles.reduce((sum, file) => sum + file.gzipBytes, 0),
            brotliBytes: measuredFiles.reduce((sum, file) => sum + file.brotliBytes, 0),
        };
    } finally {
        fs.rmSync(outDir, { recursive: true, force: true });
    }
}

export async function measureBundles(bundleConfig) {
    return Promise.all(
        Object.entries(bundleConfig ?? {}).map(([id, spec]) =>
            spec.entry ? measureConsumerBundle(id, spec) : measureBundle(id, spec),
        ),
    );
}
