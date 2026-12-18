import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import {
    evaluateBrowserBudget,
    evaluateBundleBudget,
    evaluateMicrobenchmarkBudget,
} from "./budgets.js";
import { ROOT_DIR, formatBytes, round } from "./metrics.js";

export const SCHEMA_VERSION = 1;
export const DEFAULT_OUTPUT_DIR = path.join(ROOT_DIR, "performance-report");

export function getCommit() {
    try {
        return execFileSync("git", ["rev-parse", "--short", "HEAD"], {
            cwd: ROOT_DIR,
            encoding: "utf-8",
            stdio: ["ignore", "pipe", "ignore"],
        }).trim();
    } catch {
        return null;
    }
}

export function getEnvironment() {
    return {
        node: process.version,
        platform: process.platform,
        arch: process.arch,
        cpuCount: os.cpus().length,
    };
}

function configurationCheck(section) {
    return {
        metric: "configuration",
        actual: null,
        budget: null,
        passed: false,
        reason: `No ${section} budget configured`,
    };
}

function ensureChecks(evaluation, section) {
    const checks = evaluation.checks.length > 0 ? evaluation.checks : [configurationCheck(section)];
    return {
        checks,
        passed: checks.every((check) => check.passed),
    };
}

function collectChecks(violations, section, id, label, checks) {
    for (const check of checks) {
        if (!check.passed) {
            violations.push({
                section,
                id,
                metric: check.metric,
                actual: check.actual ?? null,
                budget: check.budget ?? null,
                message:
                    check.reason ??
                    `${label} ${check.metric} (${check.actual ?? "missing"}) exceeds budget ${check.budget}`,
            });
        }
    }
}

export function flattenMetrics(report) {
    const metrics = [];

    for (const bundle of report.bundles ?? []) {
        for (const metric of ["rawBytes", "gzipBytes", "brotliBytes"]) {
            metrics.push({
                id: `bundle:${bundle.id}:${metric}`,
                label: `${bundle.label} ${metric.replace("Bytes", "")}`,
                section: "bundles",
                value: bundle[metric],
            });
        }
    }

    for (const benchmark of report.microbenchmarks ?? []) {
        metrics.push({
            id: `microbench:${benchmark.id}:medianMs`,
            label: `${benchmark.label} median`,
            section: "microbenchmarks",
            value: benchmark.medianMs,
        });
    }

    for (const scene of report.browser?.scenes ?? []) {
        for (const [metric, value] of Object.entries(scene.metrics ?? {})) {
            if (typeof value === "number" && Number.isFinite(value)) {
                metrics.push({
                    id: `browser:${scene.id}:${metric}`,
                    label: `${scene.label} ${metric}`,
                    section: "browser",
                    value,
                });
            }
        }
    }

    return metrics;
}

export function compareToBaseline(metrics, baseline, warningThresholdPercent = 10) {
    if (!baseline?.metrics || typeof baseline.metrics !== "object") {
        return {
            available: false,
            updatedAt: null,
            environment: null,
            warningThresholdPercent,
            comparisons: [],
            regressions: 0,
        };
    }

    const comparisons = [];

    for (const metric of metrics) {
        const previous = baseline.metrics[metric.id];

        if (typeof previous !== "number" || !Number.isFinite(previous)) {
            continue;
        }

        const delta = metric.value - previous;
        const deltaPercent = previous === 0 ? null : round((delta / previous) * 100, 2);
        let direction = "unchanged";

        if (deltaPercent === null) {
            if (delta > 0) {
                direction = "regressed";
            } else if (delta < 0) {
                direction = "improved";
            }
        } else if (deltaPercent > warningThresholdPercent) {
            direction = "regressed";
        } else if (deltaPercent < -warningThresholdPercent) {
            direction = "improved";
        }

        comparisons.push({
            id: metric.id,
            label: metric.label,
            section: metric.section,
            current: metric.value,
            baseline: previous,
            delta: round(delta, 4),
            deltaPercent,
            direction,
        });
    }

    return {
        available: true,
        updatedAt: baseline.updatedAt ?? null,
        environment: baseline.environment ?? null,
        warningThresholdPercent,
        comparisons,
        regressions: comparisons.filter((comparison) => comparison.direction === "regressed")
            .length,
    };
}

export function createReport({
    bundles = [],
    microbenchmarks = [],
    browser = null,
    budgets,
    baseline = null,
    generatedAt = new Date().toISOString(),
    commit = getCommit(),
    environment = getEnvironment(),
}) {
    const violations = [];

    const bundleResults = bundles.map((bundle) => {
        const spec = budgets.bundles?.[bundle.id] ?? {};
        const { checks, passed } = ensureChecks(evaluateBundleBudget(bundle, spec), "bundle");
        collectChecks(violations, "bundles", bundle.id, bundle.label, checks);
        return { ...bundle, checks, passed };
    });

    const microbenchmarkResults = microbenchmarks.map((benchmark) => {
        const spec = budgets.microbenchmarks?.[benchmark.id] ?? {};
        const { checks, passed } = ensureChecks(
            evaluateMicrobenchmarkBudget(benchmark, spec),
            "microbenchmark",
        );
        collectChecks(violations, "microbenchmarks", benchmark.id, benchmark.label, checks);
        return {
            ...benchmark,
            budgetMs: typeof spec.maxMedianMs === "number" ? spec.maxMedianMs : null,
            checks,
            passed,
        };
    });

    let browserResult = null;
    if (browser) {
        const scenes = (browser.scenes ?? []).map((scene) => {
            const spec = budgets.browser?.scenes?.[scene.id] ?? {};
            const { checks, passed } = ensureChecks(evaluateBrowserBudget(scene, spec), "browser");
            collectChecks(violations, "browser", scene.id, scene.label, checks);
            return { ...scene, checks, passed };
        });

        browserResult = {
            samples: browser.samples ?? budgets.browser?.samples ?? null,
            scenes,
            passed: scenes.every((scene) => scene.passed),
        };
    }

    const allChecks = [
        ...bundleResults.flatMap((bundle) => bundle.checks),
        ...microbenchmarkResults.flatMap((benchmark) => benchmark.checks),
        ...(browserResult?.scenes.flatMap((scene) => scene.checks) ?? []),
    ];
    const passedChecks = allChecks.filter((check) => check.passed).length;
    const reportWithoutComparison = {
        bundles: bundleResults,
        microbenchmarks: microbenchmarkResults,
        browser: browserResult,
    };
    const metrics = flattenMetrics(reportWithoutComparison);
    const baselineComparison = compareToBaseline(
        metrics,
        baseline,
        budgets.baseline?.warningThresholdPercent ?? 10,
    );

    return {
        schemaVersion: SCHEMA_VERSION,
        generatedAt,
        commit,
        environment,
        summary: {
            status: violations.length === 0 ? "pass" : "fail",
            totalChecks: allChecks.length,
            passedChecks,
            failedChecks: violations.length,
            violations,
        },
        ...reportWithoutComparison,
        baseline: baselineComparison,
    };
}

export function createBaseline(report) {
    const metrics = Object.fromEntries(
        flattenMetrics(report)
            .filter((metric) => typeof metric.value === "number" && Number.isFinite(metric.value))
            .map((metric) => [metric.id, metric.value]),
    );

    return {
        schemaVersion: SCHEMA_VERSION,
        updatedAt: report.generatedAt ?? new Date().toISOString(),
        commit: report.commit ?? null,
        environment: report.environment ?? getEnvironment(),
        metrics,
    };
}

function statusLabel(passed) {
    return passed ? "PASS" : "FAIL";
}

function formatBundleBudgets(checks) {
    if (!checks || checks.length === 0) {
        return "no budget configured";
    }

    const labels = { rawBytes: "raw", gzipBytes: "gzip", brotliBytes: "brotli" };
    return checks
        .map((check) => {
            if (check.metric === "configuration") {
                return "no budget configured";
            }
            return `${labels[check.metric] ?? check.metric} ≤ ${formatBytes(check.budget)}`;
        })
        .join("; ");
}

function formatMilliseconds(value) {
    if (typeof value !== "number" || !Number.isFinite(value)) {
        return "—";
    }

    return `${value.toFixed(2)} ms`;
}

function formatMetricValue(id, value) {
    if (typeof value !== "number" || !Number.isFinite(value)) {
        return "—";
    }

    if (id.endsWith("Bytes")) {
        return formatBytes(value);
    }

    if (id.endsWith("Ms")) {
        return formatMilliseconds(value);
    }

    if (id.endsWith("opsPerSec")) {
        return `${Math.round(value)} ops/s`;
    }

    return String(round(value, 3));
}

function formatBrowserBudgets(checks) {
    if (!checks || checks.length === 0) {
        return "no budget configured";
    }

    const labels = {
        storyMountMs: "mount",
        domContentLoadedMs: "DCL",
        firstContentfulPaintMs: "FCP",
        firstPaintMs: "first paint",
        loadMs: "load",
        domNodes: "DOM nodes",
        interactionMs: "interaction",
    };

    return checks
        .map((check) => {
            if (check.metric === "configuration") {
                return "no budget configured";
            }
            return `${labels[check.metric] ?? check.metric} ≤ ${formatMetricValue(check.metric, check.budget)}`;
        })
        .join("; ");
}

export function renderMarkdownReport(report) {
    const lines = [];
    const { summary } = report;

    lines.push("# Performance Report");
    lines.push("");
    lines.push(`**Status:** ${summary.status === "pass" ? "PASS" : "FAIL"}`);
    lines.push(`**Generated:** ${report.generatedAt}`);
    if (report.commit) {
        lines.push(`**Commit:** \`${report.commit}\``);
    }
    lines.push(
        `**Environment:** Node ${report.environment.node}, ${report.environment.platform}/${report.environment.arch}, ${report.environment.cpuCount} CPUs`,
    );
    lines.push(
        `**Checks:** ${summary.passedChecks} passed, ${summary.failedChecks} failed, ${summary.totalChecks} total`,
    );
    lines.push("");

    if (summary.violations.length > 0) {
        lines.push("## Budget Violations");
        lines.push("");
        lines.push("| Section | Measurement | Metric | Actual | Budget | Message |");
        lines.push("| --- | --- | --- | --- | --- | --- |");
        for (const violation of summary.violations) {
            lines.push(
                `| ${violation.section} | ${violation.id} | ${violation.metric} | ${violation.actual ?? "missing"} | ${violation.budget ?? "none"} | ${violation.message} |`,
            );
        }
        lines.push("");
    }

    lines.push("## Bundle Sizes");
    lines.push("");
    lines.push("| Bundle | Raw | Gzip | Brotli | Budgets | Status |");
    lines.push("| --- | ---: | ---: | ---: | --- | --- |");
    for (const bundle of report.bundles ?? []) {
        lines.push(
            `| ${bundle.label} | ${formatBytes(bundle.rawBytes)} | ${formatBytes(bundle.gzipBytes)} | ${formatBytes(bundle.brotliBytes)} | ${formatBundleBudgets(bundle.checks)} | ${statusLabel(bundle.passed)} |`,
        );
    }
    lines.push("");

    lines.push("## Microbenchmarks");
    lines.push("");
    lines.push(
        "| Benchmark | Iterations | Samples | Median | Mean | Min | Max | µs/op | ops/sec | Budget | Status |",
    );
    lines.push("| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |");
    for (const benchmark of report.microbenchmarks ?? []) {
        const budget =
            benchmark.budgetMs === null
                ? "no budget configured"
                : `median ≤ ${benchmark.budgetMs} ms`;
        lines.push(
            `| ${benchmark.label} | ${benchmark.iterations} | ${benchmark.samples} | ${formatMilliseconds(benchmark.medianMs)} | ${formatMilliseconds(benchmark.meanMs)} | ${formatMilliseconds(benchmark.minMs)} | ${formatMilliseconds(benchmark.maxMs)} | ${(benchmark.msPerOp * 1000).toFixed(2)} | ${Math.round(benchmark.opsPerSec)} | ${budget} | ${statusLabel(benchmark.passed)} |`,
        );
    }
    lines.push("");

    if (report.browser) {
        lines.push("## Browser Scenes");
        lines.push("");
        lines.push(
            `Median of ${report.browser.samples} sample${report.browser.samples === 1 ? "" : "s"} per scene.`,
        );
        lines.push("");
        lines.push(
            "| Scene | Story | Story mount | DCL | FCP | First paint | Load | DOM nodes | Resources | Transfer | Interaction | Budgets | Status |",
        );
        lines.push(
            "| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- | --- |",
        );
        for (const scene of report.browser.scenes) {
            lines.push(
                `| ${scene.label} | \`${scene.storyId}\` | ${formatMilliseconds(scene.metrics.storyMountMs)} | ${formatMilliseconds(scene.metrics.domContentLoadedMs)} | ${formatMilliseconds(scene.metrics.firstContentfulPaintMs)} | ${formatMilliseconds(scene.metrics.firstPaintMs)} | ${formatMilliseconds(scene.metrics.loadMs)} | ${scene.metrics.domNodes ?? "—"} | ${scene.metrics.resourceCount ?? "—"} | ${formatMetricValue("transferBytes", scene.metrics.transferBytes)} | ${formatMilliseconds(scene.metrics.interactionMs)} | ${formatBrowserBudgets(scene.checks)} | ${statusLabel(scene.passed)} |`,
            );
        }
        lines.push("");
    }

    lines.push("## Baseline Comparison");
    lines.push("");
    if (!report.baseline?.available) {
        lines.push("No baseline file was found. Run `npm run perf:baseline` to create one.");
    } else {
        lines.push(
            `Compared with baseline from ${report.baseline.updatedAt ?? "unknown time"}; deltas beyond ±${report.baseline.warningThresholdPercent}% are marked regressed/improved. Baseline comparisons are informational and do not fail the run.`,
        );
        if (report.baseline.regressions > 0) {
            lines.push("");
            lines.push(`**Baseline regressions:** ${report.baseline.regressions}`);
        }
        lines.push("");
        lines.push("| Metric | Current | Baseline | Delta | Direction |");
        lines.push("| --- | ---: | ---: | ---: | --- |");
        for (const comparison of report.baseline.comparisons) {
            const delta =
                comparison.deltaPercent === null
                    ? "—"
                    : `${comparison.deltaPercent > 0 ? "+" : ""}${comparison.deltaPercent.toFixed(2)}%`;
            lines.push(
                `| ${comparison.label} | ${formatMetricValue(comparison.id, comparison.current)} | ${formatMetricValue(comparison.id, comparison.baseline)} | ${delta} | ${comparison.direction} |`,
            );
        }
    }
    lines.push("");

    return `${lines.join("\n")}`;
}

export function writeReports(report, outputDir = DEFAULT_OUTPUT_DIR) {
    fs.mkdirSync(outputDir, { recursive: true });
    const jsonPath = path.join(outputDir, "latest.json");
    const markdownPath = path.join(outputDir, "report.md");
    fs.writeFileSync(jsonPath, `${JSON.stringify(report, null, 2)}\n`, "utf-8");
    fs.writeFileSync(markdownPath, renderMarkdownReport(report), "utf-8");
    return { jsonPath, markdownPath };
}
