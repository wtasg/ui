import fs from "node:fs";
import path from "node:path";
import { ROOT_DIR } from "./metrics.js";

export const DEFAULT_BUDGETS_PATH = path.join(ROOT_DIR, "performance/budgets.json");
export const DEFAULT_BASELINE_PATH = path.join(ROOT_DIR, "performance/baseline.json");

export function loadBudgets(budgetsPath = DEFAULT_BUDGETS_PATH) {
    const budgets = JSON.parse(fs.readFileSync(budgetsPath, "utf-8"));

    if (!budgets.bundles || typeof budgets.bundles !== "object") {
        throw new Error("performance/budgets.json must define a bundles map");
    }

    if (!budgets.microbenchmarks || typeof budgets.microbenchmarks !== "object") {
        throw new Error("performance/budgets.json must define a microbenchmarks map");
    }

    return budgets;
}

function evaluateCheck(metric, actual, budget) {
    return {
        metric,
        actual,
        budget,
        passed: typeof actual === "number" && Number.isFinite(actual) && actual <= budget,
    };
}

export function evaluateBundleBudget(bundle, spec = {}) {
    const checks = [];

    if (typeof spec.maxRawBytes === "number") {
        checks.push(evaluateCheck("rawBytes", bundle.rawBytes, spec.maxRawBytes));
    }
    if (typeof spec.maxGzipBytes === "number") {
        checks.push(evaluateCheck("gzipBytes", bundle.gzipBytes, spec.maxGzipBytes));
    }
    if (typeof spec.maxBrotliBytes === "number") {
        checks.push(evaluateCheck("brotliBytes", bundle.brotliBytes, spec.maxBrotliBytes));
    }

    return { checks, passed: checks.every((check) => check.passed) };
}

export function evaluateMicrobenchmarkBudget(measurement, spec = {}) {
    const checks = [];

    if (typeof spec.maxMedianMs === "number") {
        checks.push(evaluateCheck("medianMs", measurement.medianMs, spec.maxMedianMs));
    }

    return { checks, passed: checks.every((check) => check.passed) };
}

const BROWSER_BUDGET_METRICS = [
    ["maxStoryMountMs", "storyMountMs"],
    ["maxDomContentLoadedMs", "domContentLoadedMs"],
    ["maxFirstContentfulPaintMs", "firstContentfulPaintMs"],
    ["maxLoadMs", "loadMs"],
    ["maxDomNodes", "domNodes"],
    ["maxInteractionMs", "interactionMs"],
];

export function evaluateBrowserBudget(scene, spec = {}) {
    const checks = [];

    for (const [budgetKey, metric] of BROWSER_BUDGET_METRICS) {
        if (typeof spec[budgetKey] === "number") {
            checks.push(evaluateCheck(metric, scene.metrics?.[metric], spec[budgetKey]));
        }
    }

    return { checks, passed: checks.every((check) => check.passed) };
}
