import fs from "node:fs";
import path from "node:path";
import {
    DEFAULT_BASELINE_PATH,
    loadBudgets,
    validateBudgetCoverage,
} from "./lib/budgets.js";
import { ROOT_DIR, measureBundles } from "./lib/metrics.js";
import {
    DEFAULT_OUTPUT_DIR,
    createBaseline,
    createReport,
    writeReports,
} from "./lib/report.js";
import { MICROBENCHMARKS, runMicrobenchmarks } from "./bench.js";

function parseArgs(argv) {
    const options = {
        browser: false,
        updateBaseline: false,
        noFail: false,
        outputDir: DEFAULT_OUTPUT_DIR,
        baselinePath: DEFAULT_BASELINE_PATH,
        help: false,
    };

    for (let index = 0; index < argv.length; index += 1) {
        const arg = argv[index];
        if (arg === "--browser") {
            options.browser = true;
        } else if (arg === "--update-baseline") {
            options.updateBaseline = true;
        } else if (arg === "--no-fail") {
            options.noFail = true;
        } else if (arg === "--output-dir") {
            const value = argv[index + 1];
            if (!value) {
                throw new Error("--output-dir requires a directory path");
            }
            options.outputDir = path.resolve(ROOT_DIR, value);
            index += 1;
        } else if (arg === "--baseline") {
            const value = argv[index + 1];
            if (!value) {
                throw new Error("--baseline requires a file path");
            }
            options.baselinePath = path.resolve(ROOT_DIR, value);
            index += 1;
        } else if (arg === "--help" || arg === "-h") {
            options.help = true;
        } else {
            throw new Error(`Unknown option: ${arg}`);
        }
    }

    return options;
}

function printHelp() {
    console.log(`Usage: node scripts/perf/run.js [options]

Options:
  --browser            Include Playwright browser performance scenes (requires storybook-static/)
  --update-baseline    Write the measured metrics to performance/baseline.json
  --no-fail            Always exit 0 even when budgets fail
  --output-dir <dir>   Directory for latest.json and report.md (default: performance-report)
  --baseline <file>    Baseline JSON path (default: performance/baseline.json)
  --help               Show this help
`);
}

function loadBaseline(baselinePath) {
    if (!fs.existsSync(baselinePath)) {
        return null;
    }

    return JSON.parse(fs.readFileSync(baselinePath, "utf-8"));
}

async function main() {
    const options = parseArgs(process.argv.slice(2));

    if (options.help) {
        printHelp();
        return;
    }

    const budgets = loadBudgets();
    validateBudgetCoverage(budgets, {
        microbenchmarkIds: MICROBENCHMARKS.map((benchmark) => benchmark.id),
    });

    const bundles = measureBundles(budgets.bundles);
    const microbenchmarks = await runMicrobenchmarks();

    let browser = null;
    if (options.browser) {
        const { BROWSER_SCENES, collectBrowserMetrics } = await import("./browser.js");
        validateBudgetCoverage(budgets, {
            browserSceneIds: BROWSER_SCENES.map((scene) => scene.id),
        });
        browser = await collectBrowserMetrics({ samples: budgets.browser?.samples ?? 3 });
    }

    let baseline = loadBaseline(options.baselinePath);
    let report = createReport({
        bundles,
        microbenchmarks,
        browser,
        budgets,
        baseline,
    });

    if (options.updateBaseline) {
        baseline = createBaseline(report);
        fs.mkdirSync(path.dirname(options.baselinePath), { recursive: true });
        fs.writeFileSync(
            options.baselinePath,
            `${JSON.stringify(baseline, null, 2)}\n`,
            "utf-8",
        );
        report = createReport({
            bundles,
            microbenchmarks,
            browser,
            budgets,
            baseline,
            generatedAt: report.generatedAt,
            commit: report.commit,
            environment: report.environment,
        });
    }

    const { jsonPath, markdownPath } = writeReports(report, options.outputDir);

    const relativeJson = path.relative(ROOT_DIR, jsonPath);
    const relativeMarkdown = path.relative(ROOT_DIR, markdownPath);
    console.log(`Performance status: ${report.summary.status.toUpperCase()}`);
    console.log(
        `Checks: ${report.summary.passedChecks} passed, ${report.summary.failedChecks} failed, ${report.summary.totalChecks} total`,
    );
    if (report.baseline.available) {
        console.log(
            `Baseline: ${report.baseline.comparisons.length} compared, ${report.baseline.regressions} regression${report.baseline.regressions === 1 ? "" : "s"} beyond ±${report.baseline.warningThresholdPercent}%`,
        );
    } else {
        console.log("Baseline: none found (run with --update-baseline to create performance/baseline.json)");
    }
    console.log(`JSON report: ${relativeJson}`);
    console.log(`Markdown report: ${relativeMarkdown}`);

    if (options.updateBaseline) {
        console.log(`Baseline updated: ${path.relative(ROOT_DIR, options.baselinePath)}`);
    }

    if (report.summary.violations.length > 0) {
        console.log("Budget violations:");
        for (const violation of report.summary.violations) {
            console.log(`  - ${violation.message}`);
        }
    }

    if (report.summary.status === "fail" && !options.noFail) {
        process.exitCode = 1;
    }
}

main().catch((error) => {
    console.error(`Performance run failed: ${error.message}`);
    process.exitCode = 1;
});
