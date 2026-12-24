import fs from "node:fs";
import path from "node:path";
import { ROOT_DIR } from "./lib/public-api.js";

const DEFAULT_CATALOG_PATH = path.join(ROOT_DIR, "docs", "catalog.json");
const PRIORITY_MODULES = [
    "Button",
    "DataGrid",
    "AppShell",
    "PanelWorkspace",
    "AuthForms",
    "ApiKeysPanel",
    "PricingPlans",
];

function parseArgs(argv) {
    let minPercent = null;
    let json = false;
    let strictPriority = false;

    for (const arg of argv) {
        if (arg === "--json") {
            json = true;
        } else if (arg === "--strict-priority") {
            strictPriority = true;
        } else if (arg.startsWith("--min=")) {
            const parsed = Number(arg.slice("--min=".length));
            if (!Number.isFinite(parsed) || parsed < 0 || parsed > 100) {
                throw new Error(`Invalid --min value: ${arg}`);
            }
            minPercent = parsed;
        }
    }

    return { minPercent, json, strictPriority };
}

function isDocumented(prop) {
    return typeof prop.description === "string" && prop.description.trim().length > 0;
}

function main() {
    const { minPercent, json, strictPriority } = parseArgs(process.argv.slice(2));
    if (!fs.existsSync(DEFAULT_CATALOG_PATH)) {
        console.error(
            `Missing ${path.relative(ROOT_DIR, DEFAULT_CATALOG_PATH)}. Run \`npm run build:docs\` first.`,
        );
        process.exit(1);
    }

    const catalog = JSON.parse(fs.readFileSync(DEFAULT_CATALOG_PATH, "utf8"));
    let totalProps = 0;
    let documentedProps = 0;
    const byCategory = new Map();
    const priorityReport = [];

    for (const mod of catalog.modules ?? []) {
        let modTotal = 0;
        let modDoc = 0;
        const missing = [];

        for (const componentTable of mod.props ?? []) {
            for (const prop of componentTable.props ?? []) {
                modTotal += 1;
                if (isDocumented(prop)) {
                    modDoc += 1;
                } else {
                    missing.push(`${componentTable.name}.${prop.name}`);
                }
            }
        }

        totalProps += modTotal;
        documentedProps += modDoc;

        const cat = byCategory.get(mod.category) ?? { total: 0, documented: 0 };
        cat.total += modTotal;
        cat.documented += modDoc;
        byCategory.set(mod.category, cat);

        if (PRIORITY_MODULES.includes(mod.docName)) {
            priorityReport.push({
                docName: mod.docName,
                category: mod.category,
                documented: modDoc,
                total: modTotal,
                percent: modTotal === 0 ? 100 : Number(((modDoc / modTotal) * 100).toFixed(1)),
                missing,
            });
        }
    }

    priorityReport.sort(
        (a, b) => PRIORITY_MODULES.indexOf(a.docName) - PRIORITY_MODULES.indexOf(b.docName),
    );
    const reportedPriority = new Set(priorityReport.map((item) => item.docName));
    const missingPriority = PRIORITY_MODULES.filter((docName) => !reportedPriority.has(docName));

    const overallPercent =
        totalProps === 0 ? 100 : Number(((documentedProps / totalProps) * 100).toFixed(1));

    const categories = [...byCategory.entries()]
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([category, stats]) => ({
            category,
            documented: stats.documented,
            total: stats.total,
            percent:
                stats.total === 0
                    ? 100
                    : Number(((stats.documented / stats.total) * 100).toFixed(1)),
        }));

    if (json) {
        console.log(
            JSON.stringify(
                {
                    overall: {
                        documented: documentedProps,
                        total: totalProps,
                        percent: overallPercent,
                    },
                    categories,
                    priority: priorityReport,
                    missingPriority,
                },
                null,
                2,
            ),
        );
    } else {
        console.log(
            `Prop JSDoc coverage: ${documentedProps}/${totalProps} (${overallPercent}%) across all public modules`,
        );
        console.log("\nBy category:");
        for (const cat of categories) {
            console.log(
                `  ${cat.category.padEnd(14)} ${String(cat.documented).padStart(4)}/${String(cat.total).padEnd(4)} (${cat.percent}%)`,
            );
        }
        console.log("\nPriority modules:");
        for (const item of priorityReport) {
            const status = item.percent === 100 ? "OK" : "MISSING";
            console.log(
                `  [${status.padEnd(7)}] ${item.docName.padEnd(16)} ${item.documented}/${item.total} (${item.percent}%)`,
            );
            if (item.missing.length > 0) {
                console.log(`           missing: ${item.missing.join(", ")}`);
            }
        }
        for (const docName of missingPriority) {
            console.log(`  [${"MISSING".padEnd(7)}] ${docName.padEnd(16)} not found in catalog`);
        }
    }

    const undocumentedPriority = priorityReport.filter((item) => item.documented < item.total);
    const failedPriority =
        strictPriority && (missingPriority.length > 0 || undocumentedPriority.length > 0);
    const failedMin = minPercent !== null && overallPercent < minPercent;

    if (failedPriority) {
        const reasons = [];
        if (missingPriority.length > 0) {
            reasons.push(`missing priority modules: ${missingPriority.join(", ")}`);
        }
        if (undocumentedPriority.length > 0) {
            reasons.push("one or more target components have undocumented props");
        }
        console.error(`\nPriority module JSDoc check failed: ${reasons.join("; ")}.`);
        process.exitCode = 1;
    } else if (failedMin) {
        console.error(
            `\nOverall JSDoc coverage ${overallPercent}% is below required minimum ${minPercent}%.`,
        );
        process.exitCode = 1;
    }
}

main();
