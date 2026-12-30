import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { ROOT_DIR } from "./lib/public-api.js";

const DIST_DIR = path.join(ROOT_DIR, "dist");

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

// Conservative gzip byte budgets per entrypoint to catch accidental bloat without flapping.
const DEFAULT_GZIP_BUDGETS = {
    "index.js": 80 * 1024,
    "index.cjs": 85 * 1024,
    "index.css": 30 * 1024,
    "category.js": 50 * 1024,
    "category.cjs": 55 * 1024,
};

function formatKB(bytes) {
    return `${(bytes / 1024).toFixed(2)} KB`;
}

function measureFile(relativePath) {
    const fullPath = path.join(DIST_DIR, relativePath);
    if (!fs.existsSync(fullPath)) {
        return null;
    }
    const content = fs.readFileSync(fullPath);
    return {
        file: `dist/${relativePath}`,
        raw: content.byteLength,
        gzip: zlib.gzipSync(content, { level: 9 }).byteLength,
    };
}

function budgetFor(relativePath) {
    if (relativePath in DEFAULT_GZIP_BUDGETS) {
        return DEFAULT_GZIP_BUDGETS[relativePath];
    }
    return relativePath.endsWith(".cjs")
        ? DEFAULT_GZIP_BUDGETS["category.cjs"]
        : DEFAULT_GZIP_BUDGETS["category.js"];
}

function sumChunks(extension) {
    const chunkFiles = fs
        .readdirSync(DIST_DIR)
        .filter((name) => name.startsWith("chunk-") && name.endsWith(extension));
    let raw = 0;
    let gzip = 0;
    for (const name of chunkFiles) {
        const content = fs.readFileSync(path.join(DIST_DIR, name));
        raw += content.byteLength;
        gzip += zlib.gzipSync(content, { level: 9 }).byteLength;
    }
    return {
        file: `dist/chunk-*${extension} (${chunkFiles.length})`,
        raw,
        gzip,
        budget: extension === ".cjs" ? 240 * 1024 : 200 * 1024,
    };
}

function main() {
    if (!fs.existsSync(DIST_DIR)) {
        console.error("Missing dist/. Run `npm run build:lib` first.");
        process.exit(1);
    }

    const targets = ["index.js", "index.cjs", "index.css"];
    for (const category of CATEGORIES) {
        targets.push(`${category}/index.js`, `${category}/index.cjs`);
    }

    const json = process.argv.includes("--json");
    const rows = [];
    const failures = [];

    for (const rel of targets) {
        const stats = measureFile(rel);
        if (!stats) {
            failures.push(`dist/${rel}: missing expected entrypoint`);
            continue;
        }
        const budget = budgetFor(rel);
        const over = stats.gzip > budget;
        rows.push({ ...stats, budget, ok: !over });
        if (over) {
            failures.push(
                `${stats.file}: gzip ${formatKB(stats.gzip)} exceeds budget ${formatKB(budget)}`,
            );
        }
    }

    for (const ext of [".js", ".cjs"]) {
        const chunkStats = sumChunks(ext);
        const over = chunkStats.gzip > chunkStats.budget;
        rows.push({ ...chunkStats, ok: !over });
        if (over) {
            failures.push(
                `${chunkStats.file}: gzip ${formatKB(chunkStats.gzip)} exceeds budget ${formatKB(chunkStats.budget)}`,
            );
        }
    }

    if (json) {
        console.log(JSON.stringify({ rows, failures }, null, 2));
    } else {
        console.log("Entrypoint bundle sizes (raw / gzip / budget):");
        for (const row of rows) {
            const status = row.ok ? "OK" : "OVER";
            console.log(
                `  [${status.padEnd(4)}] ${row.file.padEnd(28)} ${formatKB(row.raw).padStart(9)} / ${formatKB(row.gzip).padStart(8)} (budget ${formatKB(row.budget)})`,
            );
        }
    }

    if (failures.length > 0) {
        console.error("\nBundle size check failed:");
        for (const failure of failures) {
            console.error(`- ${failure}`);
        }
        process.exitCode = 1;
    }
}

main();
