# AGENTS.md — `@wtasnorg/ui`

Guidance for AI coding agents working in this repository.

## Repository Layout

- `src/packages/ui/src/` — library source organized by category (`primitives`, `components`, `layouts`, `features`, `billing`, `auth`, `forms`, `theming`, `icons`, `hooks`, `utils`).
- `src/packages/ui/src/styles/globals.css` — Tailwind v4 CSS-first design tokens (`:root`, `[data-theme="dark"]`, `[data-contrast="high"]`, `@theme`).
- `src/packages/ui/src/component-meta.json` — curated metadata (status, descriptions, examples) feeding docs generation.
- `src/apps/showcase/` — Vite showcase app (builds to `io/`; serves `docs/catalog.json` as a static asset).
- `docs/` — generated single-source-of-truth artifacts: `*.md`, `catalog.json`, `catalog.schema.json`, `llms.txt`, `llms-full.txt`.
- `scripts/` — docs generator, package validator, perf tooling, codemods, and GitHub Pages copy scripts.
- `tests/unit/` — Vitest unit tests (`pool: "vmThreads"` with `performance.test.ts` and `usePanelState.test.ts` isolated in `unit-forks`).
- `tests/e2e/` — Playwright + axe-core E2E accessibility and visual tests against built Storybook.

## Common Commands

- `npm run format:check` — Prettier check across the repo.
- `npm run lint` — ESLint (includes `eslint-plugin-security` and `no-script-url`).
- `npm run typecheck` — `typecheck:lib` and `typecheck:storybook`.
- `npm run test:unit` — Vitest unit test suite.
- `npm run test:e2e` — Builds Storybook and runs all Playwright + axe specs.
- `npm run check:stories` — Verifies every component/story meets coverage rules.
- `npm run build:lib` — Builds ESM/CJS/DTS bundles via `tsup`.
- `npm run build:docs` — Regenerates `docs/*.md`, `catalog.json`, `catalog.schema.json`, `llms.txt`, `llms-full.txt`.
- `npm run build:showcase` — Builds `src/apps/showcase` into `io/`.
- `npm run validate:package` — Runs `build:lib`, `publint`, `attw`, and `scripts/validate-package.js`.
- `npm run check` — Full verification gate.

## Engineering Rules

1. **Optional `zod` peer dependency:** Never add a static `import ... from "zod"` in `src/packages/ui/src/`. Use dynamic `await import("zod")` as in `forms/form.integrations.ts` and `auth/auth.validation.ts`.
2. **Client boundaries:** Interactive components using React state/effects/Radix primitives must keep `"use client"` as the top-level directive.
3. **Deterministic generated docs:** After editing public exports, props, `component-meta.json`, or `scripts/lib/recipes.js`, run `npm run build:docs` and commit the updated `docs/` artifacts.
4. **Accessibility:** Components must meet WCAG AA color contrast (≥ 4.5:1 for normal text). Avoid `aria-label` values that conflict with visible button text (prefer `<span className="sr-only">` + `aria-hidden="true"` on decorative icons/badges).
5. **Security:** Avoid dynamic `RegExp` / ReDoS patterns (`security/detect-unsafe-regex`), never construct `javascript:` literals directly in code/tests (`no-script-url`), and sanitize user-supplied URLs via `src/packages/ui/src/utils/url.ts`.
6. **Showcase bundle hygiene:** Do not statically import `docs/catalog.json` inside `src/apps/showcase/src/`; fetch `${import.meta.env.BASE_URL}catalog.json` lazily via `useCatalog()`.

## Releases

- **npm only (local publish):** Do **not** create GitHub Releases. Follow `RELEASING.md` (`npm run validate:package`, `npm run release:provenance`, `npm publish --access public`).
- **GitHub Pages (showcase + Storybook + agent docs):** `npm run deploy` builds everything, copies `storybook-static/` and `docs/` agent artifacts into `io/`, and deploys via `gh-pages -d io`.
