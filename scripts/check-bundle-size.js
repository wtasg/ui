import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { evaluateBundleBudget, loadBudgets } from "./perf/lib/budgets.js";
import { measureBundle } from "./perf/lib/metrics.js";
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

function checkChunks(extension, budgets, rows, failures) {
    const budgetId = extension === ".cjs" ? "package-chunks-cjs" : "package-chunks-esm";
    const spec = budgets.bundles?.[budgetId];
    if (!spec) {
        failures.push(`performance/budgets.json: missing bundles.${budgetId}`);
        return;
    }

    const measured = measureBundle(budgetId, spec);
    const evaluation = evaluateBundleBudget(measured, spec);
    const label = spec.label ?? measured.label;
    rows.push({
        file: `${label} (${measured.files.length})`,
        raw: measured.rawBytes,
        gzip: measured.gzipBytes,
        brotli: measured.brotliBytes,
        checks: evaluation.checks,
        ok: evaluation.passed,
    });

    for (const check of evaluation.checks) {
        if (!check.passed) {
            failures.push(
                `${label} (${measured.files.length}): ${check.metric} ${formatKB(check.actual)} exceeds budget ${formatKB(check.budget)}`,
            );
        }
    }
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

    const budgets = loadBudgets();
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
        checkChunks(ext, budgets, rows, failures);
    }

    if (json) {
        console.log(JSON.stringify({ rows, failures }, null, 2));
    } else {
        console.log("Entrypoint bundle sizes (raw / gzip / budget):");
        for (const row of rows) {
            const status = row.ok ? "OK" : "OVER";
            if (row.checks) {
                const budgetsSummary = row.checks
                    .map(
                        (check) =>
                            `${check.metric.replace("Bytes", "")} ≤ ${formatKB(check.budget)}`,
                    )
                    .join("; ");
                console.log(
                    `  [${status.padEnd(4)}] ${row.file.padEnd(28)} ${formatKB(row.raw).padStart(9)} / ${formatKB(row.gzip).padStart(8)} / ${formatKB(row.brotli).padStart(8)} (${budgetsSummary})`,
                );
            } else {
                console.log(
                    `  [${status.padEnd(4)}] ${row.file.padEnd(28)} ${formatKB(row.raw).padStart(9)} / ${formatKB(row.gzip).padStart(8)} (budget ${formatKB(row.budget)})`,
                );
            }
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
