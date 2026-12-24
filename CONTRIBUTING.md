# Contributing to @wtasnorg/ui

Thanks for improving `@wtasnorg/ui`. The project is developed and verified locally; GitHub Actions
workflows are intentionally not used.

## Requirements

- Node.js 22.22.2 or newer (see the compatibility matrix in [README.md](./README.md#compatibility))
- npm (the repository commits `package-lock.json`, so prefer `npm ci` for a clean install)
- Chromium via `npx playwright install chromium` for browser tests and browser performance checks

## Setup

```bash
npm ci
npm run typecheck
npm run test
```

Use `npm install` instead of `npm ci` when adding or updating dependencies, and include the resulting
`package-lock.json` changes with your code.

## Local quality gates

| Command                      | Purpose                                                                                                                            |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `npm run format`             | Format the repository with Prettier                                                                                                |
| `npm run format:check`       | Verify formatting without changing files                                                                                           |
| `npm run lint`               | Run ESLint across source, scripts, stories, and tests                                                                              |
| `npm run typecheck`          | Type-check the library, Storybook stories, and Storybook config                                                                    |
| `npm run test`               | Run the Vitest suite                                                                                                               |
| `npm run test:coverage`      | Run Vitest with aggregate coverage thresholds and per-file floors                                                                  |
| `npm run check:stories`      | Verify every public component, hook, and utility has a story and status metadata                                                   |
| `npm run check:docs`         | Verify generated docs, catalog, and Docs API artifacts are up to date                                                              |
| `npm run check:jsdoc`        | Report prop JSDoc coverage across public modules and priority modules                                                              |
| `npm run check:bundle-size`  | Verify built ESM/CJS/CSS entrypoints stay within gzip size budgets (run after `build`)                                             |
| `npm run build`              | Build the package, generate docs, and build the showcase                                                                           |
| `npm run build-storybook`    | Build the static Storybook workbench                                                                                               |
| `npm run validate:package`   | Build the library, run `publint` and `attw`, and smoke-test the `npm pack` tarball                                                 |
| `npm run release:provenance` | Write the local release provenance manifest with tarball checksums and git metadata                                                |
| `npm run perf:test:node`     | Verify bundle/CSS size budgets and microbenchmarks without a browser                                                               |
| `npm run perf:test`          | Verify all performance budgets including Playwright browser scenes                                                                 |
| `npm run test:e2e`           | Run Playwright interaction, accessibility, and visual regression tests against the built Storybook                                 |
| `npm run test:storybook`     | Run Storybook interaction (`play`) tests in Chromium through Vitest browser mode                                                   |
| `npm run check`              | Run the aggregate local gate: format, lint, typecheck, tests, coverage, docs/JSDoc, builds, bundle budgets, and package validation |

Before opening a pull request, run:

```bash
npm run check
npm run test:e2e
npm run test:storybook
```

Run `npm run perf:test:node` when touching component source, styles, build configuration, docs, or
the showcase. Run `npm run perf:test` when changing browser-facing behavior or performance tooling.

## Making changes

- Keep components accessible, typed, and styled with the existing Tailwind v4 tokens and
  `class-variance-authority` patterns.
- Add or update a co-located `*.stories.tsx` file for every new or changed public component, hook, or
  utility, including `parameters.status` from `src/packages/ui/src/component-meta.json`.
- Update `component-meta.json` when adding a public module, changing its status, or changing usage
  examples.
- Regenerate docs with `npm run build:docs` (or `npm run build`) instead of editing `docs/` by hand.
- Add unit tests under `tests/unit/` for behavior and edge cases. Browser interaction tests live in
  `tests/e2e/`; accessibility and visual regression checks are in `tests/e2e/accessibility.spec.ts`
  and `tests/e2e/visual.spec.ts`. Refresh visual baselines only for intentional UI changes and review
  the PNG diff. Stories with `play` functions are verified by `npm run test:storybook`.
- Do not use raw HTML injection APIs, unsafe URL schemes, or unguarded dynamic code. The ESLint
  configuration enforces the project's baseline security rules.
- Do not add GitHub Actions workflows or other CI automation.

## Issues and pull requests

Use the issue templates under `.github/ISSUE_TEMPLATE/` for bug reports and feature requests. Report
security vulnerabilities privately as described in [`SECURITY.md`](./SECURITY.md). Use the pull
request template and include the verification commands you ran.

## Releases

Versioning and publishing steps are documented in [`RELEASING.md`](./RELEASING.md). User-visible
changes should be recorded under `Unreleased` in [`CHANGELOG.md`](./CHANGELOG.md).
