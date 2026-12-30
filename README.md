# @wtasnorg/ui

A React component library for building accessible, responsive product interfaces with TypeScript, Tailwind CSS v4, and Radix UI.

[Repository](https://github.com/wtasg/ui) · [npm](https://www.npmjs.com/package/@wtasnorg/ui) · [Showcase](https://wtasg.github.io/ui/)

![Component showcase](./imgs/sample.png)

## Overview

`@wtasnorg/ui` provides styled, composable building blocks for marketing sites and application UIs:

- **Primitives and accessible components** — typography, layout, buttons, cards, form controls, overlays, dialogs, navigation, tabs, accordions, menus, tables, pagination, panels, and more, built with `class-variance-authority` and Radix UI.
- **Forms and validation** — a ready-to-use `ContactForm`, accessible form field primitives, submit states, client-side and async validation helpers, and React Hook Form + Zod adapters.
- **Theming, icons, and internationalization** — semantic `--ui-color-*` tokens with light, dark, high-contrast, and RTL scopes through `ThemeProvider`, an opt-in OKLCH palette at `@wtasnorg/ui/colors.css`, and an accessible `Icon` wrapper for Lucide icons.
- **Layouts, features, billing, and auth** — hero, feature, card grid, testimonial, blog, CTA, navbar, footer, pricing, subscription, invoice, payment, auth, and account compositions.
- **React Server Components** — `"use client"` boundaries on interactive modules, hooks, and the package entry, while utilities and validation helpers stay unmarked with SSR-safe imports.
- **Documentation and tooling** — a searchable Vite showcase, Storybook workbench with MDX guides, generated per-module Markdown docs and JSON Docs API, an MCP server, local performance budgets, and package validation.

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

## Documentation

- [Usage](./USAGE.md) — installation, compatibility, Quick Start, subpath imports, Tailwind CSS v4 setup, framework integration, color tokens, package outputs, and security guidance.
- [Component Catalog](./COMPONENTS.md) — every public component, hook, utility, export, and Storybook link.
- [Storybook](./STORYBOOK.md) — running, using, extending, testing, and upgrading the local component workbench.
- [Docs API & Agent Artifacts](./DOCS_API.md) — static JSON API endpoints, `llms.txt` and catalog artifacts, local API server, and DX CLI.
- [Contributing](./CONTRIBUTING.md) — local development workflow, project structure, scripts, performance tooling, browser tests, and quality gates.
- [Releasing](./RELEASING.md) — versioning policy, local provenance, and the npm release checklist.
- [Changelog](./CHANGELOG.md) — release history and migration notes.
- [Security](./SECURITY.md) — trust model, OWASP mapping, and vulnerability reporting.
- [Performance](./performance/README.md) — local budgets, baselines, and report tooling.

## Contributing and releases

> **No GitHub Actions:** Never add or run GitHub Actions / workflows in this repository. All checks, docs drift verification, bundle-size checks, and releases run locally (`npm run check`, `npm run check:docs`, `npm run check:jsdoc`, `npm run check:bundle-size`).

See [`CONTRIBUTING.md`](./CONTRIBUTING.md) for the development workflow and quality gates and [`RELEASING.md`](./RELEASING.md) for the npm-only release process.

## License

MIT
