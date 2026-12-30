# Contributing to @wtasnorg/ui

Thanks for improving `@wtasnorg/ui`. The project is developed and verified locally; GitHub Actions
workflows are intentionally not used.

## Requirements

- Node.js 22.22.2 or newer (see the compatibility matrix in [USAGE.md](./USAGE.md#compatibility))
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

## Project structure

```text
src/packages/ui/src/
  primitives/   Styled base building blocks
  components/   Radix UI component wrappers
  forms/        Form primitives, ContactForm, validation, and RHF/Zod adapters
  layouts/      Page-level sections and navigation layouts
  features/     Composed feature sections and scroller helpers
  billing/      Pricing plans, subscription status, usage meters, invoices, payment methods, and Stripe actions
  auth/         Authentication and account components
  theming/      ThemeProvider, semantic theme/contrast/direction state, and useTheme
  icons/        Accessible Lucide icon wrapper
  hooks/        Reusable React hooks
  utils/        Class name and URL helpers
  guides/       Storybook MDX guides (getting started, Tailwind, theming, accessibility, color palette, SSR/RSC, migration, panels, offering comparison)
  styles/       Tailwind v4 theme tokens and animations
  component-meta.json  Status, descriptions, and usage examples for public modules
src/apps/showcase/  Thin documentation portal, searchable index, and interactive feature demos
src/packages/mcp/   Repo-local zero-dependency MCP server
docs/               Generated Markdown component docs, catalog.json, llms artifacts, and Docs API
performance/        Performance budgets (budgets.json) and committed baseline (baseline.json)
performance-report/ Generated performance reports (gitignored: latest.json, report.md)
scripts/            TypeScript-AST docs generation, story coverage, Storybook preview, release tooling, and scripts/perf/ performance tooling
tests/unit/         Vitest unit tests
tests/e2e/          Playwright + axe-core E2E accessibility and visual tests, page objects, and fixtures
.storybook/         Storybook configuration (main.ts, preview.ts, preview.css)
```

See [STORYBOOK.md](./STORYBOOK.md) for Storybook development, story authoring, and interaction tests.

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
| `npm run check:bundle-size`  | Verify built ESM/CJS/CSS entrypoints stay within raw, gzip, and brotli size budgets (run after `build`)                            |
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

## Development scripts

- `npm run dev` - start the Vite showcase app
- `npm run format` - format the repository with Prettier
- `npm run format:check` - verify formatting without modifying files
- `npm run lint` - run ESLint security and unsafe-pattern rules across source, scripts, stories, and tests
- `npm run check` - run format check, lint, typecheck, tests, coverage, story coverage, package/docs/showcase build, Storybook build, and package validation
- `npm run validate:package` - build the library, validate package output with `publint` and `@arethetypeswrong/cli`, and run the `npm pack` smoke test
- `npm run validate:package:built` - run package validation against the existing `dist/` output
- `npm run release:provenance` - pack the validated package and write a local provenance manifest with tarball checksums, git commit/tag, and tool versions to `release/provenance.json`
- `npm run storybook` - start Storybook on port 6006
- `npm run build-storybook` - build a static Storybook into `storybook-static/`
- `npm run storybook:build` - alias for `npm run build-storybook`
- `npm run storybook:preview` - serve the built `storybook-static/` output on port 6006
- `npm run build` - build the package, generate docs and the catalog, and build the showcase into `io/`
- `npm run build:lib` - build the package ESM/CJS/types/styles output with tsup only
- `npm run build:docs` - regenerate `docs/*.md` with usage examples and TypeScript-derived prop tables, plus `docs/catalog.json`, Docs API files, and `llms.txt` artifacts
- `npm run check:docs` - verify generated docs and artifacts are up to date without writing
- `npm run check:stories` - verify story and status metadata coverage for every exported component, hook, and utility
- `npm run check:jsdoc` - report prop JSDoc coverage across public modules and priority modules
- `npm run generate:colors` - regenerate the opt-in OKLCH `colors.css` palette (dry-run by default; pass `--execute` to write)
- `npm run codemod:button -- <files...>` - rewrite deprecated Button `variant`/`radius` props to `priority`/`shape`
- `npm run build:showcase` - build the showcase app only
- `npm run typecheck` - run TypeScript type checking for the library and Storybook stories
- `npm run typecheck:lib` - type-check the library source only
- `npm run typecheck:storybook` - type-check Storybook configuration and stories
- `npm run test` - run the full Vitest suite
- `npm run test:unit` - run unit tests
- `npm run test:unit:watch` - run unit tests in watch mode
- `npm run test:coverage` - run unit tests with V8 coverage, aggregate thresholds, and per-file floors
- `npm run test:e2e` - build Storybook and run Playwright interaction, accessibility, and visual regression tests
- `npm run test:e2e:ui` - open the Playwright UI mode for browser tests
- `npm run test:storybook` - run Storybook `play` interaction tests in Chromium through Vitest browser mode
- `npm run perf:test` - build everything and run bundle, microbenchmark, and Playwright browser performance checks
- `npm run perf:test:node` - build the package/showcase and run the Node-only performance checks without Playwright or Storybook
- `npm run perf:report` - render `performance-report/report.md` from the latest JSON performance report
- `npm run perf:baseline` - refresh the committed `performance/baseline.json` baseline
- `npm run api:serve` - run the local CORS-enabled Docs API server on port 4174
- `npm run mcp` - run the repo-local zero-dependency MCP server
- `npm run dx -- <command>` - run the repo-local DX CLI (`doctor`, `list`, `search`, `snippet`, `codemod`)
- `npm run deploy` - build the package/docs/showcase and Storybook, copy Storybook to `io/storybook/`, and publish `io/` to GitHub Pages

The documentation generator uses the TypeScript compiler API to enumerate every public export, reads status descriptions and examples from `src/packages/ui/src/component-meta.json`, extracts component prop tables from the TypeScript types, and writes one Markdown file per public module into `docs/`. It also writes `docs/catalog.json`, which drives the showcase's component index, search, category landing pages, copyable examples, prop tables, and Storybook links.

`npm run test` runs each unit test file in its own Vitest isolation context so DOM and `window.matchMedia` mocks cannot leak between files. Test files that do not need DOM APIs opt into Vitest's `node` environment with `// @vitest-environment node`, so jsdom is created only for tests that render components or inspect browser globals. The unit suite includes docs-generation, preview-server, tsup build, package-export, release-provenance, and `useMediaQuery` SSR/hydration tests. `npm run test:coverage` enforces both the aggregate 95% thresholds and the per-file floors in `vitest.config.ts` so a regression in a single module cannot hide behind the total.

Storybook is the canonical interactive component browser and source of truth for examples, controls, accessibility checks, and long-form guides under `src/packages/ui/src/guides/`. The Vite showcase provides a searchable documentation portal with generated prop tables, copyable snippets, Storybook links, a lazy-loaded offering comparison playground at `#/features`, and a lazy-loaded panel playground at `#/panels`.

## Performance

Performance budgets, benchmarks, and reporting run locally alongside the existing test suite. The full suite builds the package, showcase, and Storybook, then verifies:

- Raw, gzip, and brotli sizes for all `dist/**/*.js` ESM and `dist/**/*.cjs` CJS modules, `dist/index.css`, and the showcase JS/CSS assets against `performance/budgets.json`.
- Consumer bundle budgets built with Vite from representative fixtures: `Button` from the package root, `Button` from `@wtasnorg/ui/primitives/Button`, and `ContactForm` from the package root. These builds fail if they include `zod` or `react-hook-form`.
- Microbenchmarks for `cn`, contact-form validation, button class generation, and SSR rendering of representative components.
- Playwright browser metrics for representative Storybook stories (Button, ContactForm, marketing hero, and an interactive Dialog), including story mount time, paint/navigation timings, DOM node counts, and interaction latency.

```bash
npm run perf:test:node   # fast Node-only checks
npm run perf:test        # full suite including Chromium browser scenes
npm run perf:report      # regenerate Markdown from the latest JSON report
npm run perf:baseline    # intentionally refresh performance/baseline.json
```

Every run writes `performance-report/latest.json` and `performance-report/report.md` (gitignored). Budget failures make the command exit non-zero; baseline deltas are informational and shown in the report. Browser performance tests require the Playwright Chromium install (`npx playwright install chromium`). See [`performance/README.md`](./performance/README.md) for the budget schema, report fields, and baseline workflow.

## Browser tests (Playwright)

Playwright tests exercise real browser behavior for interactive components (Radix dialogs, menus, tabs, tooltips, toasts, accordions, and forms) against the built Storybook.

```bash
npx playwright install chromium
npm run test:e2e
npm run test:e2e:ui
```

`npm run test:e2e` builds `storybook-static/` and serves it on port 6106 (override with `PLAYWRIGHT_PORT`) for the test run. Artifacts go to `test-results/` and `playwright-report/`, which are gitignored.

The Playwright suite also guards accessibility and visual regressions:

- `tests/e2e/accessibility.spec.ts` runs axe-core WCAG 2 A/AA checks across representative interactive stories (dialog, dropdown menu, tabs, accordion, tooltip, toast, contact form) and layout/theming stories (hero, navbar, footer, dark, high-contrast, RTL). One rule is explicitly disabled for the open Radix dropdown menu because Radix marks the background `aria-hidden` while focus is trapped in the portalled menu.
- `tests/e2e/visual.spec.ts` compares screenshots for key button, card, dialog, tabs, contact form, hero, navbar, and dark-theme stories. Baselines live under `tests/e2e/visual.spec.ts-snapshots/`; refresh them intentionally after approved visual changes and review the PNG diff before committing:

```bash
npx playwright test tests/e2e/visual.spec.ts --update-snapshots
```

Tests stay short by using a small page-object hierarchy:

- `tests/e2e/pages/StoryPage.ts` centralizes Storybook story navigation.
- Each component page object owns its story IDs, accessible-role selectors, actions, and assertions.
- `tests/e2e/fixtures.ts` exposes ready-to-use component fixtures and per-component story options.
- Specs in `tests/e2e/*.spec.ts` describe behavior only.

To test a non-default story, override its option in a `describe` block:

```ts
test.describe("Contact form / Submit failure", () => {
    test.use({ contactFormStory: "SubmitFailure" });

    test("shows the failure message", async ({ contactForm }) => {
        await contactForm.fill({
            name: "Ada Lovelace",
            email: "ada@example.com",
            message: "I would like to learn more about the component library.",
            consent: true,
        });
        await contactForm.submitForm();
        await contactForm.expectFailure("We could not send your message.");
    });
});
```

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
