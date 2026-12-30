# Usage

Consumer setup guide for `@wtasnorg/ui`: installation, compatibility, Tailwind CSS v4 setup, subpath imports, framework integration, color tokens, package outputs, and security notes.

See also the [Component Catalog](./COMPONENTS.md), [Storybook](./STORYBOOK.md), and [Docs API & Agent Artifacts](./DOCS_API.md).

## Installation

Requires Node.js 22.22.2 or newer for development. See [Compatibility](#compatibility) for supported React, Tailwind, Node, and optional peer versions.

```bash
npm install @wtasnorg/ui
```

Install the peer dependencies in your application:

```bash
npm install react react-dom tailwindcss
```

`zod` is an optional peer dependency. Install it only when you use the Zod contact-form helpers (`createContactFormZodSchema` or `validateContactFormWithZod`):

```bash
npm install zod
```

## Compatibility

| Dependency          | Supported                               | Notes                                                                                                                                                          |
| ------------------- | --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| React and React DOM | 18.2+ and 19.x (`^18.2.0 \|\| ^19.0.0`) | Peer dependencies. Local development and the test suite run React 19.3.1.                                                                                      |
| Tailwind CSS        | 4.x (`^4.0.0`)                          | Uses Tailwind v4 CSS-first `@theme` tokens and `@import "@wtasnorg/ui/styles.css"`. Tailwind v3 is not supported; the repository tests against Tailwind 4.3.5. |
| Node.js             | 22.22.2 or newer                        | Required for local build, documentation, Storybook, and test tooling and declared in `engines.node`. Node 20 and earlier are unsupported.                      |
| Zod                 | 4.x (`^4.0.0`), optional                | Only needed for `createContactFormZodSchema` and `validateContactFormWithZod`; component and root imports stay Zod-free.                                       |
| npm                 | Lockfile-compatible npm                 | The repository commits `package-lock.json`; prefer `npm ci` for reproducible installs.                                                                         |
| Browsers            | Modern evergreen browsers               | Storybook, Playwright, and the Vite showcase target current Chromium/Firefox/WebKit-compatible evergreen engines.                                              |

## Quick Start

Import the package stylesheet once in your application entry:

```ts
import "@wtasnorg/ui/styles.css";
```

Then import components from the package root:

```tsx
import { Button, Card, CardContent, CardHeader, CardTitle } from "@wtasnorg/ui";

export function Example() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>UI Kit</CardTitle>
            </CardHeader>
            <CardContent>
                <Button>Click me</Button>
            </CardContent>
        </Card>
    );
}
```

### Subpath imports and tree-shaking

The package builds tree-shakeable ESM and CommonJS modules with a subpath export for every category and public component module:

```tsx
import { Button } from "@wtasnorg/ui/primitives/Button";
import { Dialog } from "@wtasnorg/ui/components/Dialog";
import { ContactForm } from "@wtasnorg/ui/forms/ContactForm";
```

Package exports cover:

- `@wtasnorg/ui` — the root ESM/CommonJS entry and every public component, hook, utility, and type.
- `@wtasnorg/ui/<category>` — category barrels at `@wtasnorg/ui/primitives`, `@wtasnorg/ui/components`, `@wtasnorg/ui/layouts`, `@wtasnorg/ui/features`, `@wtasnorg/ui/billing`, `@wtasnorg/ui/auth`, `@wtasnorg/ui/forms`, `@wtasnorg/ui/theming`, `@wtasnorg/ui/icons`, `@wtasnorg/ui/hooks`, and `@wtasnorg/ui/utils`.
- `@wtasnorg/ui/<category>/<Module>` — per-module subpaths such as `@wtasnorg/ui/primitives/Button` or `@wtasnorg/ui/forms/form.validation`.
- `@wtasnorg/ui/styles.css` — the compiled Tailwind CSS v4 stylesheet and design tokens.
- `@wtasnorg/ui/package.json` — package metadata for tooling.

Root imports remain supported and are tree-shaken by modern ESM bundlers. Choose per-component subpaths for minimal CommonJS or single-module ESM imports, or when a bundler does not tree-shake category barrels; category barrels and the root entry remain convenient for application code.

The Zod schema is created lazily when `createContactFormZodSchema()` or `validateContactFormWithZod()` is called, so nothing runs at module scope. Component subpaths and tree-shaken ESM root imports do not pull Zod or React Hook Form into consumer bundles.

## Tailwind Setup

The package ships Tailwind CSS v4 styles and design tokens through `@wtasnorg/ui/styles.css`. Use the Tailwind v4 Vite plugin or PostCSS plugin in your app, and make sure your Tailwind build scans the package output:

```css
@import "@wtasnorg/ui/styles.css";
@source "../node_modules/@wtasnorg/ui/dist/**/*.{js,cjs}";
```

To minimize your CSS bundle when using only a subset of components, scope `@source` to the categories you use (or to every module you import **including** its transitive `@wtasnorg/ui` dependencies, since Tailwind does not follow JavaScript imports):

```css
@import "@wtasnorg/ui/styles.css";
@source "../node_modules/@wtasnorg/ui/dist/primitives/**/*.{js,cjs}";
@source "../node_modules/@wtasnorg/ui/dist/components/**/*.{js,cjs}";
```

The stylesheet defines CSS-first `@theme` tokens for primary and accent palettes, shadows, animations, and keyframes. Utility classes produced by the library rely on these tokens, so keep the stylesheet import enabled.

### Framework Integration Matrix

| Framework / Environment            | Styles & Tailwind v4                                                                                  | Client Boundaries (`"use client"`)                                                                                                                                                | Optional `zod` Behavior                                                                                                 |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| **Next.js App Router (RSC)**       | Import `@wtasnorg/ui/styles.css` once in `app/layout.tsx` and add `@source` to `globals.css`.         | Interactive components & hooks include `"use client"`. Framework-agnostic utilities (`@wtasnorg/ui/utils/cn`, `form.validation`) stay unmarked and are safe in Server Components. | Lazy `await import("zod")` inside `forms/form.integrations` & `auth/auth.validation`; zero bundle cost unless called.   |
| **Vite + React + Tailwind v4**     | Use `@tailwindcss/vite`, import `@wtasnorg/ui/styles.css` in `src/index.css` with `@source` scanning. | Bundler handles client modules directly; prefer category/module subpaths for smallest CJS/ESM graphs.                                                                             | Optional peer dependency; install `zod@^4` only when calling `createContactFormZodSchema()` or `validateAuthWithZod()`. |
| **Node / SSR / Edge (no browser)** | N/A — import helpers only, skip CSS.                                                                  | Avoid calling hooks outside React render; SSR-safe utilities (`cn`, `validateContactForm`, `BillingFormatters`) have no DOM side effects.                                         | Dynamic `import("zod")` works in Node/ESM when `zod` is installed.                                                      |

> **Note on `catalog.json` packaging:** The npm tarball intentionally excludes `docs/catalog.json` (~540 KB) to keep consumer installs lean. Consume catalog metadata via the static [Docs API](./DOCS_API.md#docs-api--agent-artifacts) (`/api/v1/index.json`) or the local MCP server (`npm run mcp`).

### Color Palette & `--ui-color-*` Tokens

Library components use decoupled `--ui-color-*` CSS variables defined in `@wtasnorg/ui/styles.css` (defaulting to existing Tailwind colors so built-in scales are never overridden). An opt-in 16-family OKLCH palette (5 steps × 4 roles × 4 modes) is exported separately:

```css
@import "@wtasnorg/ui/colors.css";
```

To customize bases without editing library files, create `palette.local.json` and run the packaged generator:

```bash
node node_modules/@wtasnorg/ui/dist/tools/generate-color-palette.mjs \
  --execute \
  --local ./palette.local.json \
  --out ./src/styles/colors.css
```

See [`colors.mdx`](https://github.com/wtasg/ui/blob/main/src/packages/ui/src/guides/colors.mdx) for the full token contract, accessibility guarantees, and drift-check workflow.

## Package Outputs

- `dist/index.js` and `dist/index.cjs` - ESM and CommonJS package entries
- `dist/<category>/*.{js,cjs}` - Category barrels and per-component modules with shared chunks, mapped by the `exports` field (including `./primitives/*`, `./components/*`, and the other category patterns)
- `dist/**/*.{d.ts,d.cts}` - Type declarations for every entry and subpath
- `dist/index.css` - Tailwind CSS v4 stylesheet and design tokens, exported as `@wtasnorg/ui/styles.css`
- Outputs originating from a client-boundary source module—the package entry, interactive component subpaths, hook subpaths and barrel, and shared chunks containing client code—start with a `"use client"` directive to preserve the React client boundary. Modules without a client-boundary source, such as `utils/cn`, `forms/form.validation`, and non-client category barrels, remain unmarked so server components can import framework-agnostic helpers like `cn` and `validateContactForm` directly; hooks and interactive components must still be used from client components.

## Security and Safety

Components escape content through React by default and do not use raw HTML APIs, `eval`, scripted/server-side network
requests, cookies, or browser storage. Link-producing components (`Button`, `ButtonLink`, `Navbar`, `Footer`,
`NavigationMenuLink`) validate `href` values against relative URLs plus `http:`, `https:`, `mailto:`, `tel:`, and
`sms:`; unsafe schemes such as `javascript:` and `data:` are rejected. New-context targets are hardened with
`noopener noreferrer`, and image sources reject script-capable schemes and SVG data URLs. Images rendered from
consumer-provided `http:`/`https:` URLs can still trigger browser image requests.

Passing `dangerouslySetInnerHTML`, custom render functions, or `asChild` child props remains an explicit consumer trust
decision. Client-side form validation is not a security boundary—validate and authorize submissions on the server. Run
`npm run lint` to catch unsafe patterns such as `dangerouslySetInnerHTML`, `javascript:` URLs, `eval`, and unguarded
`innerHTML` writes. See [`SECURITY.md`](./SECURITY.md) for the trust model, OWASP Top 10 mapping, and reporting process.
