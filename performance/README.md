# Performance Tooling

This directory contains the local performance budget configuration and committed baseline for `@wtasnorg/ui`. The tooling runs entirely locally; no GitHub Actions workflows are used.

## Commands

| Command                  | What it does                                                                                                                                 |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run perf:test:node` | Builds the package, docs, and showcase, then runs bundle-size and microbenchmark checks without Playwright or a Storybook build.             |
| `npm run perf:test`      | Builds everything, runs the Node checks plus Playwright browser metrics against `storybook-static/`, and exits non-zero if any budget fails. |
| `npm run perf:report`    | Re-renders `performance-report/report.md` from the latest `performance-report/latest.json`.                                                  |
| `npm run perf:baseline`  | Runs the full browser performance suite and refreshes the committed `performance/baseline.json`.                                             |

Browser performance tests use the Chromium installed for Playwright:

```bash
npx playwright install chromium
npm run perf:test
```

## Files

- `performance/budgets.json` — committed thresholds for package/showcase bundle sizes, microbenchmarks, and browser scenes.
- `performance/baseline.json` — committed baseline measurements used for informational delta comparisons.
- `performance-report/latest.json` — generated, gitignored versioned JSON report.
- `performance-report/report.md` — generated, gitignored Markdown report.

## Budgets

### Bundles

Each entry under `bundles` accepts either a `path` or a `glob` and configurable limits:

- `maxRawBytes`
- `maxGzipBytes`
- `maxBrotliBytes`

Sizes are measured from the build output in `dist/` and `io/`.

### Microbenchmarks

Each entry under `microbenchmarks` maps to a benchmark in `scripts/perf/bench.js` and supports `maxMedianMs`. Benchmarks verify correctness before timing and report the median of multiple samples, microseconds per operation, and operations per second. Current benchmarks cover:

- `cn()` conditional class merging
- `validateContactForm()` full validation
- `buttonVariants()` cached base class generation and custom class merging
- SSR rendering of `Button` and `ContactForm`

### Browser scenes

`browser.samples` controls how many cached-disabled samples are collected per scene. Each scene under `browser.scenes` supports:

- `maxStoryMountMs`
- `maxDomContentLoadedMs`
- `maxFirstContentfulPaintMs`
- `maxLoadMs`
- `maxDomNodes`
- `maxInteractionMs`

Browser scenes measure representative Storybook stories with Playwright and take the median of each metric. Timing budgets are deliberately generous so they catch major regressions without failing on normal local variance.

## Reports and baselines

Every `perf:run` writes:

- `performance-report/latest.json` — schema version, environment/commit metadata, measurements, budget checks, summary violations, and baseline comparisons.
- `performance-report/report.md` — human-readable tables for bundle sizes, microbenchmarks, browser scenes, budget violations, and baseline deltas.

Baseline comparisons are informational: deltas beyond the configured `warningThresholdPercent` (default ±25%) are marked `regressed` or `improved`, while absolute budgets determine pass/fail. Refresh the baseline intentionally with `npm run perf:baseline` after reviewing a change, then commit the updated `performance/baseline.json`.
