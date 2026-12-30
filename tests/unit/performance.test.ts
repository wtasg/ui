// @vitest-environment node
import { mkdtempSync, writeFileSync, readFileSync, rmSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
// @ts-expect-error - performance tooling is plain ESM JavaScript
import {
    formatBytes,
    measureBundles,
    measureFile,
    median,
} from "../../scripts/perf/lib/metrics.js";
// @ts-expect-error - performance tooling is plain ESM JavaScript
import {
    evaluateBrowserBudget,
    evaluateBundleBudget,
    evaluateMicrobenchmarkBudget,
    loadBudgets,
    validateBudgetCoverage,
} from "../../scripts/perf/lib/budgets.js";
// @ts-expect-error - performance tooling is plain ESM JavaScript
import {
    compareToBaseline,
    createBaseline,
    createReport,
    flattenMetrics,
    renderMarkdownReport,
    writeReports,
} from "../../scripts/perf/lib/report.js";

const environment = { node: "v20.0.0", platform: "linux", arch: "x64", cpuCount: 4 };

function makeBudgets(overrides: Record<string, unknown> = {}) {
    return {
        bundles: {
            "package-esm": { maxRawBytes: 1000, maxGzipBytes: 400, maxBrotliBytes: 300 },
        },
        microbenchmarks: {
            "cn-merge": { maxMedianMs: 5 },
        },
        browser: {
            samples: 3,
            scenes: {
                "button-primary": { maxStoryMountMs: 200, maxDomNodes: 100 },
            },
        },
        baseline: { warningThresholdPercent: 10 },
        ...overrides,
    };
}

function makeBundle(overrides: Record<string, number> = {}) {
    return {
        id: "package-esm",
        label: "dist/index.js (ESM)",
        files: [],
        rawBytes: 1000,
        gzipBytes: 400,
        brotliBytes: 300,
        ...overrides,
    };
}

function makeMicrobenchmark(overrides: Record<string, number> = {}) {
    return {
        id: "cn-merge",
        label: "cn() conditional merge",
        iterations: 100,
        samples: 3,
        medianMs: 2,
        meanMs: 2,
        minMs: 1.8,
        maxMs: 2.2,
        msPerOp: 0.02,
        opsPerSec: 50000,
        ...overrides,
    };
}

function makeBrowserScene(overrides: Record<string, unknown> = {}) {
    return {
        id: "button-primary",
        label: "Button / Primary",
        storyId: "primitives-button--primary",
        samples: 3,
        metrics: {
            storyMountMs: 100,
            domContentLoadedMs: 50,
            loadMs: 60,
            firstContentfulPaintMs: 80,
            domNodes: 50,
            resourceCount: 10,
            transferBytes: 10000,
        },
        runs: [],
        ...overrides,
    };
}

describe("performance tooling", () => {
    it("computes medians and formats byte counts", () => {
        expect(median([3, 1, 2])).toBe(2);
        expect(median([4, 1, 3, 2])).toBe(2.5);
        expect(median([])).toBeNull();
        expect(formatBytes(512)).toBe("512 B");
        expect(formatBytes(2048)).toBe("2.0 kB");
        expect(formatBytes(2 * 1024 * 1024)).toBe("2.00 MB");
    });

    it("measures raw, gzip, and brotli sizes for a file", () => {
        const directory = mkdtempSync(path.join(tmpdir(), "wtasg-perf-"));
        const filePath = path.join(directory, "sample.txt");
        writeFileSync(filePath, "a".repeat(1024));

        try {
            const measured = measureFile(filePath);
            expect(measured.rawBytes).toBe(1024);
            expect(measured.gzipBytes).toBeLessThan(measured.rawBytes);
            expect(measured.brotliBytes).toBeGreaterThan(0);
            expect(measured.brotliBytes).toBeLessThan(measured.rawBytes);
        } finally {
            rmSync(directory, { recursive: true, force: true });
        }
    });

    it("rejects consumer bundles that leak forbidden packages", async () => {
        await expect(
            measureBundles({
                "contact-form-with-leak": {
                    entry: "scripts/perf/fixtures/consumer-contact-form-root.js",
                    forbiddenImports: ["clsx"],
                },
            }),
        ).rejects.toThrow(/unexpectedly includes: clsx/);
    });

    it("loads budgets and evaluates bundle, microbenchmark, and browser budgets", () => {
        const budgets = loadBudgets();
        expect(budgets.bundles["package-esm"].glob).toBe("dist/**/*.js");
        expect(budgets.bundles["package-esm"].maxGzipBytes).toBeGreaterThan(0);
        expect(budgets.bundles["package-chunks-esm"]).toMatchObject({
            glob: "dist/chunk-*.js",
        });
        expect(budgets.bundles["package-chunks-esm"].maxRawBytes).toBeGreaterThan(0);
        expect(budgets.bundles["package-chunks-esm"].maxBrotliBytes).toBeGreaterThan(0);
        expect(budgets.bundles["package-chunks-cjs"]).toMatchObject({
            glob: "dist/chunk-*.cjs",
        });
        expect(budgets.bundles["consumer-button-root"]).toMatchObject({
            entry: "scripts/perf/fixtures/consumer-button-root.js",
            forbiddenImports: ["zod", "react-hook-form", "tailwind-merge"],
        });
        expect(budgets.microbenchmarks["cn-merge"].maxMedianMs).toBeGreaterThan(0);

        const testBudgets = makeBudgets();
        const bundle = makeBundle();
        const bundleCheck = evaluateBundleBudget(bundle, testBudgets.bundles["package-esm"]);
        expect(bundleCheck.passed).toBe(true);
        expect(bundleCheck.checks).toHaveLength(3);

        const failingBundle = evaluateBundleBudget(
            makeBundle({ rawBytes: 1001 }),
            testBudgets.bundles["package-esm"],
        );
        expect(failingBundle.passed).toBe(false);
        expect(
            failingBundle.checks.find((check: { metric: string }) => check.metric === "rawBytes")
                ?.passed,
        ).toBe(false);

        const microCheck = evaluateMicrobenchmarkBudget(
            makeMicrobenchmark(),
            testBudgets.microbenchmarks["cn-merge"],
        );
        expect(microCheck.passed).toBe(true);
        expect(
            evaluateMicrobenchmarkBudget(makeMicrobenchmark({ medianMs: 6 }), { maxMedianMs: 5 })
                .passed,
        ).toBe(false);

        const browserCheck = evaluateBrowserBudget(
            { metrics: { storyMountMs: 100, domNodes: 50 } },
            testBudgets.browser.scenes["button-primary"],
        );
        expect(browserCheck.passed).toBe(true);
        expect(
            evaluateBrowserBudget(
                { metrics: { storyMountMs: 100, domNodes: 150 } },
                { maxDomNodes: 100 },
            ).passed,
        ).toBe(false);
        expect(evaluateBrowserBudget({ metrics: {} }, { maxStoryMountMs: 100 }).passed).toBe(false);
    });

    it("rejects empty budget specs and missing measurement coverage", () => {
        expect(evaluateBundleBudget(makeBundle(), {}).passed).toBe(false);
        expect(evaluateMicrobenchmarkBudget(makeMicrobenchmark(), {}).passed).toBe(false);
        expect(evaluateBrowserBudget({ metrics: { storyMountMs: 100 } }, {}).passed).toBe(false);
        expect(() =>
            validateBudgetCoverage(makeBudgets(), {
                microbenchmarkIds: ["missing-benchmark"],
                browserSceneIds: ["missing-scene"],
            }),
        ).toThrow(/microbenchmarks\.missing-benchmark.*browser\.scenes\.missing-scene/);

        const directory = mkdtempSync(path.join(tmpdir(), "wtasg-perf-budgets-"));
        const budgetsPath = path.join(directory, "budgets.json");
        try {
            writeFileSync(
                budgetsPath,
                JSON.stringify({
                    bundles: { "package-esm": {} },
                    microbenchmarks: { "cn-merge": { maxMedianMs: 5 } },
                }),
            );
            expect(() => loadBudgets(budgetsPath)).toThrow(/bundles\.package-esm.*at least one/);

            writeFileSync(
                budgetsPath,
                JSON.stringify({
                    bundles: {
                        "consumer-button-root": {
                            maxRawBytes: 1000,
                            forbiddenImports: "zod",
                        },
                    },
                    microbenchmarks: { "cn-merge": { maxMedianMs: 5 } },
                }),
            );
            expect(() => loadBudgets(budgetsPath)).toThrow(
                /bundles\.consumer-button-root\.forbiddenImports.*array/,
            );

            writeFileSync(
                budgetsPath,
                JSON.stringify({
                    bundles: { "package-esm": { maxRawBytes: 1000 } },
                    microbenchmarks: { "cn-merge": {} },
                }),
            );
            expect(() => loadBudgets(budgetsPath)).toThrow(
                /microbenchmarks\.cn-merge.*at least one/,
            );

            writeFileSync(
                budgetsPath,
                JSON.stringify({
                    bundles: { "package-esm": { maxRawBytes: 1000 } },
                    microbenchmarks: { "cn-merge": { maxMedianMs: 5 } },
                    browser: { samples: 1, scenes: { "button-primary": {} } },
                }),
            );
            expect(() => loadBudgets(budgetsPath)).toThrow(
                /browser\.scenes\.button-primary.*at least one/,
            );
        } finally {
            rmSync(directory, { recursive: true, force: true });
        }
    });

    it("creates a failing report, renders markdown, and writes JSON/Markdown artifacts", () => {
        const report = createReport({
            bundles: [makeBundle({ rawBytes: 1200 })],
            microbenchmarks: [makeMicrobenchmark()],
            browser: { samples: 3, scenes: [makeBrowserScene()] },
            budgets: makeBudgets(),
            generatedAt: "2026-01-02T03:04:05.000Z",
            commit: "abc1234",
            environment,
        });

        expect(report.schemaVersion).toBe(1);
        expect(report.summary.status).toBe("fail");
        expect(report.summary.failedChecks).toBe(1);
        expect(report.summary.violations[0]).toMatchObject({
            section: "bundles",
            id: "package-esm",
            metric: "rawBytes",
            actual: 1200,
            budget: 1000,
        });
        expect(report.bundles[0].passed).toBe(false);
        expect(report.microbenchmarks[0].passed).toBe(true);
        expect(report.browser.scenes[0].passed).toBe(true);

        const markdown = renderMarkdownReport(report);
        expect(markdown).toContain("# Performance Report");
        expect(markdown).toContain("**Status:** FAIL");
        expect(markdown).toContain("## Budget Violations");
        expect(markdown).toContain("## Bundle Sizes");
        expect(markdown).toContain("## Microbenchmarks");
        expect(markdown).toContain("Samples");
        expect(markdown).toContain("Mean");
        expect(markdown).toContain("Min");
        expect(markdown).toContain("Max");
        expect(markdown).toContain("## Browser Scenes");
        expect(markdown).toContain("First paint");
        expect(markdown).toContain("Resources");
        expect(markdown).toContain("Transfer");
        expect(markdown).toContain("Budgets");
        expect(markdown).toContain("mount ≤ 200.00 ms");
        expect(markdown).toContain("No baseline file was found");

        const directory = mkdtempSync(path.join(tmpdir(), "wtasg-perf-report-"));
        try {
            const { jsonPath, markdownPath } = writeReports(report, directory);
            expect(existsSync(jsonPath)).toBe(true);
            expect(existsSync(markdownPath)).toBe(true);
            const written = JSON.parse(readFileSync(jsonPath, "utf-8"));
            expect(written.summary.status).toBe("fail");
            expect(readFileSync(markdownPath, "utf-8")).toBe(markdown);
        } finally {
            rmSync(directory, { recursive: true, force: true });
        }
    });

    it("turns missing budget specs into visible configuration failures", () => {
        const report = createReport({
            bundles: [makeBundle()],
            microbenchmarks: [makeMicrobenchmark()],
            budgets: {
                bundles: {},
                microbenchmarks: {},
                baseline: { warningThresholdPercent: 10 },
            },
            generatedAt: "2026-01-02T03:04:05.000Z",
            commit: "abc1234",
            environment,
        });

        expect(report.summary.status).toBe("fail");
        expect(report.summary.failedChecks).toBe(2);
        expect(report.summary.violations).toEqual(
            expect.arrayContaining([
                expect.objectContaining({ section: "bundles", metric: "configuration" }),
                expect.objectContaining({ section: "microbenchmarks", metric: "configuration" }),
            ]),
        );
        expect(report.bundles[0].checks).toEqual([
            expect.objectContaining({ metric: "configuration", passed: false }),
        ]);

        const markdown = renderMarkdownReport(report);
        expect(markdown).toContain("no budget configured");
        expect(markdown).toContain("No bundle budget configured");
        expect(markdown).toContain("No microbenchmark budget configured");
    });

    it("creates baselines and compares regressions and improvements", () => {
        const baselineReport = createReport({
            bundles: [makeBundle()],
            microbenchmarks: [makeMicrobenchmark()],
            budgets: makeBudgets(),
            generatedAt: "2026-01-02T03:04:05.000Z",
            commit: "abc1234",
            environment,
        });
        const baseline = createBaseline(baselineReport);
        expect(baseline.metrics["bundle:package-esm:rawBytes"]).toBe(1000);
        expect(baseline.metrics["microbench:cn-merge:medianMs"]).toBe(2);

        const metrics = flattenMetrics(baselineReport);
        expect(
            metrics.find((metric: { id: string }) => metric.id === "bundle:package-esm:rawBytes")
                ?.value,
        ).toBe(1000);

        const unchanged = compareToBaseline(metrics, baseline, 10);
        expect(unchanged.available).toBe(true);
        expect(unchanged.regressions).toBe(0);
        expect(
            unchanged.comparisons.every(
                (comparison: { direction: string }) => comparison.direction === "unchanged",
            ),
        ).toBe(true);

        const regressedReport = createReport({
            bundles: [makeBundle({ rawBytes: 1200 })],
            microbenchmarks: [makeMicrobenchmark({ medianMs: 1 })],
            budgets: makeBudgets({ bundles: { "package-esm": { maxRawBytes: 2000 } } }),
            baseline,
            generatedAt: "2026-01-02T04:04:05.000Z",
            commit: "def5678",
            environment,
        });
        expect(regressedReport.summary.status).toBe("pass");
        expect(regressedReport.baseline.available).toBe(true);
        expect(regressedReport.baseline.regressions).toBe(1);
        expect(
            regressedReport.baseline.comparisons.find(
                (comparison: { id: string }) => comparison.id === "bundle:package-esm:rawBytes",
            ),
        ).toMatchObject({
            current: 1200,
            baseline: 1000,
            deltaPercent: 20,
            direction: "regressed",
        });
        expect(
            regressedReport.baseline.comparisons.find(
                (comparison: { id: string }) => comparison.id === "microbench:cn-merge:medianMs",
            ),
        ).toMatchObject({ current: 1, baseline: 2, deltaPercent: -50, direction: "improved" });

        const markdown = renderMarkdownReport(regressedReport);
        expect(markdown).toContain("## Baseline Comparison");
        expect(markdown).toContain("Compared with baseline from");
        expect(markdown).toContain("**Baseline regressions:** 1");
    });
});
