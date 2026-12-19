import fs from "node:fs";
import path from "node:path";
import { ROOT_DIR } from "./metrics.js";

export const DEFAULT_BUDGETS_PATH = path.join(ROOT_DIR, "performance/budgets.json");
export const DEFAULT_BASELINE_PATH = path.join(ROOT_DIR, "performance/baseline.json");

const BUNDLE_LIMITS = ["maxRawBytes", "maxGzipBytes", "maxBrotliBytes"];
const MICROBENCHMARK_LIMITS = ["maxMedianMs"];
const BROWSER_BUDGET_METRICS = [
    ["maxStoryMountMs", "storyMountMs"],
    ["maxDomContentLoadedMs", "domContentLoadedMs"],
    ["maxFirstContentfulPaintMs", "firstContentfulPaintMs"],
    ["maxLoadMs", "loadMs"],
    ["maxDomNodes", "domNodes"],
    ["maxInteractionMs", "interactionMs"],
];
const BROWSER_LIMITS = BROWSER_BUDGET_METRICS.map(([budgetKey]) => budgetKey);

function assertObject(value, name) {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
        throw new Error(`performance/budgets.json ${name} must be an object`);
    }
}

function configuredLimits(spec, keys) {
    return keys.filter(
        (key) => typeof spec?.[key] === "number" && Number.isFinite(spec[key]) && spec[key] >= 0,
    );
}

function assertBudgetSpec(section, id, spec, keys) {
    assertObject(spec, `${section}.${id}`);

    if (configuredLimits(spec, keys).length === 0) {
        throw new Error(
            `performance/budgets.json ${section}.${id} must define at least one of: ${keys.join(", ")}`,
        );
    }
}

export function loadBudgets(budgetsPath = DEFAULT_BUDGETS_PATH) {
    const budgets = JSON.parse(fs.readFileSync(budgetsPath, "utf-8"));

    assertObject(budgets.bundles, "bundles");
    assertObject(budgets.microbenchmarks, "microbenchmarks");

    for (const [id, spec] of Object.entries(budgets.bundles)) {
        assertBudgetSpec("bundles", id, spec, BUNDLE_LIMITS);

        if (spec.entry !== undefined && (typeof spec.entry !== "string" || !spec.entry.trim())) {
            throw new Error(
                `performance/budgets.json bundles.${id}.entry must be a non-empty string`,
            );
        }

        if (
            spec.forbiddenImports !== undefined &&
            (!Array.isArray(spec.forbiddenImports) ||
                spec.forbiddenImports.some((name) => typeof name !== "string" || !name.trim()))
        ) {
            throw new Error(
                `performance/budgets.json bundles.${id}.forbiddenImports must be an array of package names`,
            );
        }
    }

    for (const [id, spec] of Object.entries(budgets.microbenchmarks)) {
        assertBudgetSpec("microbenchmarks", id, spec, MICROBENCHMARK_LIMITS);
    }

    if (budgets.browser !== undefined) {
        assertObject(budgets.browser, "browser");
        assertObject(budgets.browser.scenes, "browser.scenes");

        for (const [id, spec] of Object.entries(budgets.browser.scenes)) {
            assertBudgetSpec("browser.scenes", id, spec, BROWSER_LIMITS);
        }
    }

    return budgets;
}

export function validateBudgetCoverage(
    budgets,
    { microbenchmarkIds = [], browserSceneIds = [] } = {},
) {
    const missing = [];

    for (const id of microbenchmarkIds) {
        if (!budgets.microbenchmarks?.[id]) {
            missing.push(`microbenchmarks.${id}`);
        }
    }

    for (const id of browserSceneIds) {
        if (!budgets.browser?.scenes?.[id]) {
            missing.push(`browser.scenes.${id}`);
        }
    }

    if (missing.length > 0) {
        throw new Error(`performance/budgets.json is missing entries for: ${missing.join(", ")}`);
    }
}

function evaluateCheck(metric, actual, budget) {
    return {
        metric,
        actual,
        budget,
        passed: typeof actual === "number" && Number.isFinite(actual) && actual <= budget,
    };
}

function finalizeChecks(checks) {
    return {
        checks,
        passed: checks.length > 0 && checks.every((check) => check.passed),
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

    return finalizeChecks(checks);
}

export function evaluateMicrobenchmarkBudget(measurement, spec = {}) {
    const checks = [];

    if (typeof spec.maxMedianMs === "number") {
        checks.push(evaluateCheck("medianMs", measurement.medianMs, spec.maxMedianMs));
    }

    return finalizeChecks(checks);
}

export function evaluateBrowserBudget(scene, spec = {}) {
    const checks = [];

    for (const [budgetKey, metric] of BROWSER_BUDGET_METRICS) {
        if (typeof spec[budgetKey] === "number") {
            checks.push(evaluateCheck(metric, scene.metrics?.[metric], spec[budgetKey]));
        }
    }

    return finalizeChecks(checks);
}
