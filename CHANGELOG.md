# Changelog

All notable changes to `@wtasnorg/ui` are documented in this file.

The project follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and adheres to
[Semantic Versioning](https://semver.org/spec/v2.0.0.html). See [`RELEASING.md`](./RELEASING.md) for
the versioning policy and release checklist.

## [Unreleased]

### Added

- Local quality gates: Prettier formatting with `npm run format` / `npm run format:check`, an
  aggregate `npm run check` command, and package validation with `publint`,
  `@arethetypeswrong/cli`, and an `npm pack` smoke test (`npm run validate:package`).
- Repository contributor documentation, changelog, release checklist, and issue/pull request
  templates under `.github/` while keeping automation local-only.
- Committed `package-lock.json` for reproducible installs.
- Automated accessibility audits with `@axe-core/playwright` (axe-core WCAG 2 A/AA),
  Playwright visual regression snapshots for representative stories, and local Storybook
  interaction tests through `@storybook/addon-vitest` and Vitest browser mode.
- Unit and integration coverage for documentation generation, the Storybook preview server,
  the tsup library build, package exports, release provenance, and `useMediaQuery`
  SSR/hydration behavior, with per-file coverage floors and default per-file Vitest isolation.
- Local release provenance manifest (`npm run release:provenance`) recording tarball checksums,
  git commit/tag state, and tool versions for attachment to GitHub releases.
- Documented compatibility matrix for React 18.2+/19.x, Tailwind CSS v4, Node.js 22.22.2+, and
  the optional Zod peer, plus explicit documentation of root, per-component, styles, and
  `package.json` exports.

### Changed

- Package exports now expose separate ESM and CommonJS type declarations
  (`dist/index.d.ts` and `dist/index.d.cts`) so both module systems resolve types correctly.
- Hook modules (`useMediaQuery`, `useDisclosure`, and the `./hooks` barrel) now ship `"use client"`
  boundaries for direct subpath imports from React Server Components.
- Development requires Node.js 22.22.2 or newer to match the installed tooling dependencies.
- React and React DOM peer ranges now accept 18.2+ and 19.x, while local tests continue to run
  against React 19.3.1. The Tailwind CSS peer range is now `^4.0.0`, matching the documented
  v4-only support so an unsupported future major cannot install without a peer conflict.
- Unit tests that do not touch the DOM now opt into Vitest's `node` environment with
  `// @vitest-environment node`, so jsdom is only created for files that need browser globals
  while keeping default per-file isolation.

## [0.0.3] - 2026-12-16

### Added

- Initial packaged release of `@wtasnorg/ui` with primitives, Radix UI wrappers, forms and
  validation helpers, layouts, feature compositions, hooks, and Tailwind v4 design tokens.
- Storybook workbench with component stories, autodocs, accessibility addon, and MDX guides.
- Generated Markdown component documentation and a searchable Vite showcase portal.
- Playwright browser tests for interactive component stories.
- Local performance budgets, microbenchmarks, browser scenes, and JSON/Markdown reports.
- Security hardening for URL handling and local ESLint security rules.
