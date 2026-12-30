# Changelog

All notable changes to `@wtasnorg/ui` are documented in this file.

The project follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and adheres to
[Semantic Versioning](https://semver.org/spec/v2.0.0.html). See [`RELEASING.md`](./RELEASING.md) for
the versioning policy and release checklist.

## [Unreleased]

## [0.11.0] - 2026-12-30

### Added

- **OKLCH color palette & `--ui-color-*` token namespace** (#102, #103, #104, #105, #106, #107,
  #110, #111, #112):
    - Added `src/packages/ui/src/styles/palette.json` and stdlib-only generator
      `scripts/generate-color-palette.mjs` (`npm run generate:colors`, dry-run default) emitting
      576 strict-sRGB tokens (16 OKLCH base colors × 5 steps × 4 explicit roles × 4 theme modes)
      under `--ui-color-*` with configurable neutral tint (`--ui-palette-tint-hue` /
      `--ui-palette-tint-chroma`) and `palette.local.json` override support.
    - Exported the palette opt-in as `@wtasnorg/ui/colors.css` (`dist/colors.css`) and shipped the
      generator + `palette.json` under `dist/tools/` so consumer override workflows work from the
      installed npm package without leaving `dist/index.css` bloated or overriding Tailwind defaults.
    - Added semantic `--ui-color-{primary,primary-hover,accent,ring,danger,success,warning,info}`
      tokens (including `-fill`, `-soft`, `-border`, `-text` variants) in `globals.css` and migrated
      all component status color classes in `primitives`, `components`, `forms`, `auth`, and
      `billing` to use them.
    - Added WCAG contrast matrix tests (`tests/unit/color-palette.test.ts`), the lazy-loaded
      showcase **Colors** page (`#/colors`), and `src/packages/ui/src/guides/colors.mdx`.

### Changed

- **Performance & lazy-loading improvements** (#108): Lazy-loaded `GlobalCommandPalette` in the
  showcase (`io/assets/index-*.js` −29.0% raw / −29.7% gzip), extracted `wrapWithPanelFrame` into
  `panelFrame.wrap.tsx` with SSR-safe client dynamic loading, isolated showcase `@source` scanning
  out of `globals.css`, added chunk tracking in `check-bundle-size.js`, and refreshed
  `performance/baseline.json`.
- **Follow-up bundle optimizations** (#115): Replaced `tailwind-merge` in `Button` with a local
  class merger that preserves preset deduplication and custom overrides (**39.6 → 14.7 kB raw /
  12.6 → 5.6 kB gzip** consumer bundle), enforced the restriction through forbidden-import checks,
  registered `@theme inline` `--color-ui-*` aliases and migrated arbitrary token utilities to
  `*-ui-*` classes, unified `package-chunks-esm` / `package-chunks-cjs` raw/gzip/brotli budgets
  between `check-bundle-size.js` and `performance/budgets.json`, and added isolated cold-path,
  retry, and SSR-swap tests in `tests/unit/panelFrame.wrap.test.tsx`.
- **Documentation split:** Replaced the monolithic `README.md` with a concise overview and focused
  guides (`USAGE.md`, `COMPONENTS.md`, `STORYBOOK.md`, `DOCS_API.md`), expanded `CONTRIBUTING.md`
  with project structure, development scripts, performance, and browser-test documentation, and
  aligned `RELEASING.md` with the npm-only local release policy.
- **Dependency updates:** Upgraded Storybook and `@storybook/*` addons to `^11.1.2`, `lucide-react`
  to `^1.97.0`, and `typescript-eslint` to `^8.79.0`, and added `remark-gfm` (`^4.0.1`) as a
  development dependency.

### Fixed

- **PaymentStatusAlert contrast:** Deepened light-mode `--ui-color-{danger,success,warning,info}-text`
  tokens to 800-level shades and removed `opacity-80` from the `paymentId` reference line so axe
  color-contrast passes ≥ 4.5:1 across payment status banners.
- **PanelFrame loader handling:** Cleared rejected loader promises and surfaced load failures with
  retry support in `wrapWithPanelFrame`.
- **Storybook guide tables:** Enabled `remark-gfm` for Storybook MDX so Markdown tables in the
  guides render as real tables instead of raw pipe-delimited text.
- **React peer compatibility:** Preserved the documented `react` / `react-dom` peer dependency range
  (`^18.2.0 || ^19.0.0`) and synced `package-lock.json` metadata so React 18.2+ consumers remain
  supported.

## [0.10.1] - 2026-12-28

### Fixed

- **Documentation sync:** Regenerated `docs/catalog.json` and versioned docs artifacts after
  restoring the `react` / `react-dom` peer dependency range (`^18.2.0 || ^19.0.0`), fixing the
  `docs.test.ts` sync check during `prepublishOnly`.

## [0.10.0] - 2026-12-28

### Added

- **JSDoc prop documentation & coverage gate** (#83, #91, #101): Added JSDoc prop descriptions for
  `Button`, `AuthForms`, and `ApiKeysPanel` (100% coverage across priority modules, 57.4% overall),
  added `scripts/check-jsdoc-coverage.js` (`npm run check:jsdoc`), added the Framework Integration
  Matrix and `catalog.json` packaging note to `README.md`, and regenerated `docs/`.
- **Showcase DX overhaul** (#88, #101): Split `src/apps/showcase/src/App.tsx` into lazy-loaded
  route modules and shared helpers (`HomePage`, `CatalogPage`, `ComponentDetailPage`, `catalog.ts`,
  `types.ts`, `ShowcaseUI.tsx`); added the `Cmd+K` `GlobalCommandPalette` backed by
  `api/v1/search-index.json`; added `DemoDxToolbar` with copy-import/TSX and Storybook/`.md`/`.json`
  links; added Theme Studio preset deep links; emitted `search-index.json` during Vite dev/build;
  and added `tests/unit/showcase-dx.test.tsx`.
- **Bundle-size & docs verification scripts** (#89, #101): Added `scripts/check-bundle-size.js`
  (`npm run check:bundle-size`) and wired `check:docs`, `check:jsdoc`, and `check:bundle-size`
  into `npm run check`.

### Changed

- **Dependencies updated:** Upgraded `@radix-ui/react-*` packages (19 packages including
  `accordion`, `aspect-ratio`, `checkbox`, `dialog`, `dropdown-menu`, `hover-card`, `label`,
  `navigation-menu`, `popover`, `progress`, `radio-group`, `scroll-area`, `select`, `slider`,
  `switch`, `tabs`, `toast`, `toggle-group`, and `tooltip`), plus devDependencies `storybook` and
  `@storybook/*` (`^11.1.1`), `lucide-react` (`^1.96.0`), and `vite` (`^8.4.6`).
- **Local-only verification policy:** Removed the GitHub Actions workflow and documented in
  `README.md` that GitHub Actions workflows are not used.

## [0.9.0] - 2026-12-24

### Added

- **Enriched `catalog.json` metadata & JSON Schema** (#85, #92): added `schemaVersion: "1.1.0"`,
  `docs/catalog.schema.json` (JSON Schema Draft 2020-12), dependency-free `validateCatalog()`,
  per-module `importPath`, `clientBoundary`, optional `zod` peer flags, Tailwind v4 `tokens`
  extracted from `globals.css`, 5 curated SaaS `recipes`, and verified `a11y` metadata for 21 core
  components.
- **Agent-friendly artifacts** (#84, #96): deterministic `docs/llms.txt` (~6.8k tokens),
  `docs/llms-full.txt` (~55.7k tokens), root `AGENTS.md`, consumer rules template under
  `examples/agent-rules/`, and GitHub Pages publishing via `scripts/copy-agent-docs.js`.
- **Versioned static Docs API & OpenAPI 3.1** (#87, #97): generated 138 static JSON files under
  `docs/api/v1/` (`index.json`, `categories/{id}.json`, `modules/{docName}.json`, `tokens.json`,
  `recipes.json`, `search-index.json` with `propNames`, typed `openapi.json`), plus the zero-dep
  CORS-enabled local server (`npm run api:serve`).
- **Repo-local `stdio` MCP server** (#86, #98): zero-dependency JSON-RPC 2.0 MCP server at
  `src/packages/mcp/server.js` (`npm run mcp`, **3.3 ms** import startup) with 7 read-only tools,
  4 resource types, strict `-32602` validation, and single-source Theme Studio presets
  (`src/packages/ui/src/theming/presets.json`).
- **Repo-local DX CLI** (#90, #99): `scripts/dx-cli.js` (`npm run dx`) with `doctor`, `list`,
  `search`, `snippet` (including subcomponents and recipes), `codemod button-props --dry-run`
  (with recursive directory expansion), and global `--json` mode.

### Changed

- **Showcase bundle size** (#94, #95): externalized `docs/catalog.json` to `io/catalog.json` via
  Vite plugin and lazy-loaded it only on catalog routes — entry chunk dropped from **563.62 kB**
  (`124.03 kB` gzip) to **252.02 kB** (`76.16 kB` gzip) with zero chunk warnings.

### Fixed

- **WCAG AA contrast on `Badge`** (#93, #95): updated `success` to `bg-green-700 text-white`
  (4.95:1) and `warning` to `bg-amber-700 text-white` (5.05:1), resolving `DataGrid` and
  `InvoiceList` axe violations.
- **WCAG 2.5.3 accessible names on `WorkspaceSwitcher` & `NotificationCenter`** (#93, #95): moved
  trigger labels into `<span className="sr-only">` with `aria-hidden="true"` on decorative
  avatar/badge elements and updated `app-shell.spec.ts` / `auth.spec.ts` so all **83/83**
  Playwright E2E tests pass.

## [0.8.1] - 2026-12-24

### Added

- **`DataGrid` filter slots and `getRowId` alias** (#69, #79): added `multi-select` (reusing
  `MultiSelect`), inclusive `date-range` (`start..end`), and `custom` (`renderFilter`) column
  filter slots, plus the `getRowId` alias alongside `rowKey`.
- **Lazy auth Zod validation helpers** (#74, #80): added `auth.validation` (`isValidAuthEmail`,
  `createSignInZodSchema`, `createSignUpZodSchema`) using dynamic `import("zod")` so `zod` remains
  a strictly optional peer dependency, plus expanded Storybook `play` coverage for `ApiKeysPanel`
  rotate errors.

### Fixed

- **`Button` inline icons alignment** (#81): updated the `Button` children wrapper to
  `inline-flex items-center justify-center gap-1.5 whitespace-nowrap [&>svg]:shrink-0` so icons
  passed inside `children` stay horizontally aligned to the left of the label instead of stacking
  above it.

## [0.8.0] - 2026-12-23

### Added

- **Live Theme Builder & Token Studio** (`#/theme-studio` in the Vite showcase): presets, custom
  brand/surface color pickers, border-radius and font-scale sliders, live `ThemeProvider` scopes
  (light/dark, high-contrast, LTR/RTL), real-time WCAG contrast ratio calculator (AA/AAA badges),
  tabbed live previews, and copy-ready Tailwind v4 `@theme` CSS export. Zero core library bundle
  impact.
- **Auth, account, and onboarding flows** in the new `auth` category (`@wtasnorg/ui/auth`):
  `SignInForm`, `SignUpForm`, `ForgotPasswordForm`, `ResetPasswordForm`, `MagicLinkForm`,
  `OtpInput`, `OAuthButtons`/`PasskeyButton`, `ApiKeysPanel`, `TeamMembersTable`/
  `InviteMemberDialog`, and `OnboardingChecklist`, plus generated docs, Storybook stories with
  `play` interaction tests, unit tests, and the code-split `#/auth` showcase demo.
- **App Shell & Navigation Kit** under `layouts`: `AppShell`, `Sidebar`, `WorkspaceSwitcher`,
  `NotificationCenter`, and `createAppCommandItems` with global `Cmd/Ctrl+K` wiring, sticky
  collapsible desktop rail, mobile `Sheet` drawer fallback, responsive inspector drawer, `Timeline`
  notification feed, RTL tooltip direction, and `#/app-shell` showcase demo.
- **SaaS Data Grid** (`DataGrid` primitive): debounced search, column filters, column visibility,
  RTL-safe measured pinned columns, `Shift+click` range selection, bulk actions, density modes,
  serializable `DataGridState` with `manual` server-side mode, optional row windowing, and demo in
  `#/saas`.
- **Workspace Layout Engine**: `SplitPane`/`SplitPanePanel`, `useWorkspaceLayout`, and
  `PanelWorkspace` with resizable keyboard-accessible splits, collapsible panes, drag-and-drop
  tabbed slots, presets, undo/redo, JSON import/export with migration, `CommandPalette` actions,
  and `#/workspace` showcase demo.
- **Billing and subscription UI** in the new `billing` category: `PricingPlans`/`PricingPlanCard`,
  `SubscriptionStatusCard`, `UsageMeter`, `InvoiceList`, `PaymentMethodCard`, `CheckoutSummary`,
  `PaymentStatusAlert`, and Stripe handling actions `StripeCheckoutButton`/`StripePortalButton`,
  plus currency, Stripe minor-unit, interval, and date formatters. Includes sanitized Stripe
  session/invoice links, async loading/error feedback, accessible labels and progress semantics,
  generated Markdown docs and catalog metadata, Storybook stories with `play` interaction tests,
  unit coverage, and the code-split live `#/billing` showcase demo.
- Foundational **SaaS primitives**: `Table`/`DataTable`, `Pagination`, `EmptyState`,
  `Breadcrumbs`, `PageHeader`, `Stepper`, `StatCard`, `FileUpload`/`Dropzone`, `MultiSelect`,
  `ConfirmDialog`, `CopyField`, `Timeline`, and `CodeBlock`. Includes accessible labels and
  keyboard behavior, controlled/uncontrolled states, validation and error feedback, copy-to-
  clipboard feedback with a DOM fallback, TypeScript types, generated Markdown docs and catalog
  metadata, Storybook stories with `play` interaction tests, unit coverage, and the code-split
  live `#/saas` playground in the Vite showcase.
- Composable **offering comparison cards** (`OfferingComparison`, `OfferingCard`, `OfferingCardMedia`,
  `OfferingCardBody`, `OfferingCardFooter`, `OfferingCardActions`) with a shared display title,
  group-owned `short`/`normal`/`long` minimum heights (500/700/900px), equal-height growing cards
  without internal card scrolling, a horizontally scrollable responsive track, a recommended
  outline with localizable screen-reader text, and typed link, popup, and state-change action data.
  Includes generated Markdown docs, the `Guides/Offering Comparison` Storybook guide, interactive
  stories with `play` tests, Storybook accessibility coverage, Playwright layout/interaction tests,
  unit tests, and a code-split live `#/features` playground in the Vite showcase.

## [0.2.0] - 2026-12-19

### Added

- Opt-in **panel flags** (`panel?: PanelFrameConfig | boolean`) across 21 container and block-level
  components (Tier 1 primitives: `Card`, `Section`, `Container`, `Grid`, `Stack`, `Alert`; Tier 2
  blocks: `AspectRatio`, `ScrollArea`, `Calendar`, `Accordion`, `Tabs`; Tier 3 layouts/features/forms:
  `HeroSection`, `FeatureSection`, `CardGridSection`, `BlogGridSection`, `TestimonialSection`,
  `CTASection`, `BeverageHeroFeature`, `ProductSideScrollFeature`, `ContactUsFeature`, `ContactForm`)
  with zero extra DOM overhead when omitted.
- `PanelFrame` wrapper and `usePanelState` hook supporting per-instance floatable (draggable with
  viewport clamping), left/right fixed pinning, maximizable (`Escape` to restore), minimizable
  (collapses to topbar height while keeping body mounted), and closeable (hides) modes, plus
  controlled/uncontrolled state and optional `localStorage` persistence.
- `PanelDockProvider`, `PanelDockTray`, and `usePanelDock` floating footer menu for restoring
  minimized and closed panels, automatically collapsing status groups of 2+ items into upward
  `Popover` drawers (configurable via `groupThreshold`).
- Sync and async `PanelCallbacks` (`onPanelMinimize`, `onPanelMaximize`, `onPanelRestore`,
  `onPanelClose`, `onPanelFloat`, `onPanelDockLeft`, `onPanelDockRight`, `onPanelDockInline`,
  `onPanelMove`, `onPanelError`) with automatic destructive `Toast` notifications on callback errors.
- Storybook stories, `play` interaction tests (`PanelFrame`, `PanelDock`, `usePanelState`), the
  `Guides/Panels & Docking` MDX guide, Playwright E2E and axe accessibility checks
  (`tests/e2e/panel-frame.spec.ts`), and a code-split live `#/panels` playground in the Vite showcase.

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
