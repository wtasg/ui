import fs from "node:fs";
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

function resolveGlob(pattern) {
    const absolutePattern = path.isAbsolute(pattern) ? pattern : path.join(ROOT_DIR, pattern);
    const directory = path.dirname(absolutePattern);
    const filePattern = path.basename(absolutePattern);

    if (!fs.existsSync(directory)) {
        throw new Error(
            `Missing performance input directory: ${path.relative(ROOT_DIR, directory)}. Run \`npm run build\` first.`,
        );
    }

    const escapedPattern = filePattern.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
    const matcher = new RegExp(`^${escapedPattern}$`);

    return fs
        .readdirSync(directory, { withFileTypes: true })
        .filter((entry) => entry.isFile() && matcher.test(entry.name))
        .map((entry) => path.join(directory, entry.name))
        .sort();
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

export function measureBundles(bundleConfig) {
    return Object.entries(bundleConfig ?? {}).map(([id, spec]) => measureBundle(id, spec));
}
