# @wtasnorg/ui

A React component library for building accessible, responsive product interfaces with TypeScript, Tailwind CSS v4, and Radix UI.

[Repository](https://github.com/wtasg/ui) · [npm](https://www.npmjs.com/package/@wtasnorg/ui) · [Showcase](https://wtasg.github.io/ui/)

![Component showcase](./imgs/sample.png)

## Overview

`@wtasnorg/ui` provides styled, composable building blocks for marketing sites and application UIs:

- **Primitives** - typography, layout, buttons, cards, inputs, labels, checkboxes, radio groups, selects, switches, sliders, progress bars, alerts, skeletons, spinners, badges, avatars, and dividers built with `class-variance-authority` and `tailwind-merge`.
- **Accessible components** - Radix UI wrappers for overlays, dialogs, sheets, popovers, hover cards, dropdown menus, navigation menus, tabs, accordions, tooltips, toasts, toggle groups, scroll areas, collapsibles, aspect ratios, command palette, calendar, date picker, and combobox.
- **Forms and validation** - a ready-to-use `ContactForm`, accessible form field primitives, submit states, client-side validation helpers, async validation, and React Hook Form + Zod adapters.
- **Theming, icons, and internationalization** - semantic design tokens with light, dark, high-contrast, and RTL scopes through `ThemeProvider`, plus an accessible `Icon` wrapper for Lucide icons.
- **React Server Components** - `"use client"` boundaries on interactive modules, hooks, and the package entry, while utilities and validation helpers stay unmarked with SSR-safe imports and hydration notes in the SSR/RSC guide.
- **Page sections and layouts** - hero, feature, card grid, testimonial, blog, CTA, navbar, sticky header, footer, and responsive preview components.
- **Feature compositions** - prebuilt product, offering comparison, beverage hero, contact, chip, and horizontal scroller patterns.
- **Hooks and utilities** - disclosure state, media queries, and a Tailwind-aware `cn` class merge helper.
- **Documentation portal and showcase** - a lightweight Vite landing page with a searchable component index, category pages, copyable examples, and TypeScript-derived prop tables; it links to Storybook instead of duplicating live component examples.
- **Storybook workbench** - the canonical source of truth for interactive component stories, guides, status metadata, and story coverage, with autodocs, controls, and accessibility checks for every component category.
- **Performance tooling** - local bundle-size budgets, microbenchmarks, browser performance scenes, and JSON/Markdown reports with baseline comparisons.
- **Local quality gates** - ESLint, Prettier, an aggregate `npm run check`, per-file coverage floors, Playwright accessibility and visual regression checks, Storybook interaction tests, and package validation with `publint`, `@arethetypeswrong/cli`, and an `npm pack` smoke test.
- **Security and safety** - React escaping by default, validated link/image URLs, new-tab `rel` hardening, local lint rules for unsafe DOM/URL patterns, and a documented [security policy](./SECURITY.md).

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

> **Note on `catalog.json` packaging:** The npm tarball intentionally excludes `docs/catalog.json` (~540 KB) to keep consumer installs lean. Consume catalog metadata via the static [Docs API](#docs-api--agent-artifacts) (`/api/v1/index.json`) or the local MCP server (`npm run mcp`).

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

## Component Catalog

All components are exported from the package root, along with their corresponding TypeScript prop types (for example `ButtonProps`, `CardProps`, `ContactFormProps`, and `NavbarProps`).

Component names in the catalog link to their canonical Storybook docs pages, which `npm run deploy` publishes under `/ui/storybook/`. When running locally, start Storybook with `npm run storybook` and use the same `?path=/docs/...` paths at `http://localhost:6006/`. Every public module also has a generated Markdown page under [`docs/`](./docs/) containing a copyable usage example and prop tables generated from the TypeScript types; `docs/catalog.json` powers the searchable showcase index.

### Primitives

| Component                                                                                           | Exports                                                                                                                  | Variants and highlights                                                                                                                                                                                                                                                                                              |
| --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Button](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-button--docs)                  | `Button`, `ButtonGroup`, `ButtonLink`, `IconButton`, `buttonVariants`                                                    | `priority`: `primary`, `secondary`, `tertiary`, `ghost`, `danger`, `success`, `warning`, `link`; `shape`: `rectangle`, `square`, `round`, `circle`, `squircle`, `link`; `size`: `xs`, `sm`, `md`, `lg`, `xl`; supports `loading`, `fullWidth`, icons, anchor mode via `href`, and legacy `variant`/`radius` aliases. |
| [Card](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-card--docs)                      | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`, `cardVariants`                        | `variant`: `default`, `outlined`, `elevated`, `ghost`; `padding`: `none`, `sm`, `default`, `lg`.                                                                                                                                                                                                                     |
| [Container](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-container--docs)            | `Container`, `containerVariants`                                                                                         | `size`: `sm`, `md`, `lg`, `xl`, `2xl`, `full`; centered responsive widths with horizontal padding.                                                                                                                                                                                                                   |
| [Section](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-section--docs)                | `Section`, `sectionVariants`                                                                                             | `spacing`: `none`, `sm`, `default`, `lg`, `xl`; `background`: `default`, `muted`, `primary`, `accent`, `dark`; `as`: `section`, `div`, `article`, `aside`.                                                                                                                                                           |
| [Grid](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-grid--docs)                      | `Grid`, `gridVariants`                                                                                                   | `cols`: `1`-`6`; `gap`: `none`, `sm`, `default`, `lg`, `xl`; responsive column classes.                                                                                                                                                                                                                              |
| [Stack](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-stack--docs)                    | `Stack`, `stackVariants`                                                                                                 | `direction`: `vertical`, `horizontal`; `align`, `justify`, `gap`: `none`-`2xl`; `wrap`.                                                                                                                                                                                                                              |
| [Heading](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-heading--docs)                | `Heading`, `headingVariants`                                                                                             | Semantic `as`: `h1`-`h6`; `size`: `xs`, `sm`, `default`, `lg`, `xl`, `2xl`; `asChild` support.                                                                                                                                                                                                                       |
| [Text](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-text--docs)                      | `Text`, `textVariants`                                                                                                   | Typography variants for `size`, `weight`, `color`, and `leading`; semantic `as` element and `asChild` support.                                                                                                                                                                                                       |
| [Input](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-input--docs)                    | `Input`, `inputVariants`                                                                                                 | `variant`: `default`, `error`; `inputSize`: `sm`, `default`, `lg`; forwards native input attributes and refs.                                                                                                                                                                                                        |
| [Textarea](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-textarea--docs)              | `Textarea`, `textareaVariants`                                                                                           | `variant`: `default`, `error`; forwards native textarea attributes and refs.                                                                                                                                                                                                                                         |
| [Badge](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-badge--docs)                    | `Badge`, `badgeVariants`                                                                                                 | `variant`: `default`, `secondary`, `outline`, `destructive`, `success`, `warning`; `size`: `sm`, `default`, `lg`.                                                                                                                                                                                                    |
| [Avatar](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-avatar--docs)                  | `Avatar`, `avatarVariants`                                                                                               | `size`: `xs`, `sm`, `default`, `lg`, `xl`, `2xl`; image with `src`/`alt` or text `fallback`.                                                                                                                                                                                                                         |
| [Divider](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-divider--docs)                | `Divider`, `dividerVariants`                                                                                             | `orientation`: `horizontal`, `vertical`; `spacing`: `none`, `sm`, `default`, `lg`; optional semantic separator role via `decorative`.                                                                                                                                                                                |
| [Label](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-inputs-and-feedback--docs)      | `Label`                                                                                                                  | Accessible Radix label with an optional `required` indicator and peer-disabled styling.                                                                                                                                                                                                                              |
| [Checkbox](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-inputs-and-feedback--docs)   | `Checkbox`                                                                                                               | Checkbox with `checked`/`indeterminate` states, optional `label` and `description`, and forwarded ref.                                                                                                                                                                                                               |
| [RadioGroup](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-inputs-and-feedback--docs) | `RadioGroup`, `RadioGroupItem`                                                                                           | Mutually exclusive radio options with optional labels and descriptions.                                                                                                                                                                                                                                              |
| [Select](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-inputs-and-feedback--docs)     | `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectGroup`, `SelectLabel`, `SelectItem`, `SelectSeparator` | Radix select with portal content, groups, labels, separators, and logical RTL-aware positioning.                                                                                                                                                                                                                     |
| [Switch](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-inputs-and-feedback--docs)     | `Switch`                                                                                                                 | On/off switch with optional label and description and RTL-aware thumb translation.                                                                                                                                                                                                                                   |
| [Slider](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-inputs-and-feedback--docs)     | `Slider`                                                                                                                 | Single-value or range slider with `showValue`, `formatValue`, and accessible thumb labels.                                                                                                                                                                                                                           |
| [Progress](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-inputs-and-feedback--docs)   | `Progress`                                                                                                               | Determinate or indeterminate progress bar with clamped values and optional `indicatorClassName`.                                                                                                                                                                                                                     |
| [Skeleton](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-inputs-and-feedback--docs)   | `Skeleton`, `skeletonVariants`                                                                                           | Animated loading placeholder with `rectangle`, `circle`, and `text` shapes.                                                                                                                                                                                                                                          |
| [Alert](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-inputs-and-feedback--docs)      | `Alert`, `AlertTitle`, `AlertDescription`, `alertVariants`                                                               | Inline status alert with `default`, `info`, `success`, `warning`, and `destructive` variants.                                                                                                                                                                                                                        |
| [Spinner](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-inputs-and-feedback--docs)    | `Spinner`, `spinnerVariants`                                                                                             | Accessible loading spinner with size variants and a screen-reader status label.                                                                                                                                                                                                                                      |
| [Table](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-table--docs)                    | `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell`, `TableCaption`, `DataTable`    | Semantic table primitives plus generic `DataTable` with typed columns, optional sorting, loading and empty states, and keyboard-accessible row actions.                                                                                                                                                              |
| [Pagination](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-pagination--docs)          | `Pagination`                                                                                                             | Accessible pagination navigation with first/previous/next/last controls, compact page ranges, ellipsis handling, and current-page semantics.                                                                                                                                                                         |
| [EmptyState](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-emptystate--docs)          | `EmptyState`                                                                                                             | Composable empty-state panel with optional icon, description, actions, and size variants for empty tables, search results, and onboarding flows.                                                                                                                                                                     |
| [Breadcrumbs](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-breadcrumbs--docs)        | `Breadcrumbs`                                                                                                            | Accessible breadcrumb navigation supporting links, button actions, current-page semantics, custom separators, and collapsing for long trails.                                                                                                                                                                        |
| [PageHeader](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-pageheader--docs)          | `PageHeader`                                                                                                             | Page-level header composition with breadcrumbs, title, badge, description, metadata, and action slots.                                                                                                                                                                                                               |
| [Stepper](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-stepper--docs)                | `Stepper`                                                                                                                | Multi-step progress indicator with automatic complete/current/upcoming states, error states, horizontal or vertical layouts, and optional step navigation.                                                                                                                                                           |
| [StatCard](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-statcard--docs)              | `StatCard`                                                                                                               | Compact metric card with label, value, optional icon, description, trend direction and sentiment, loading placeholders, and footer content.                                                                                                                                                                          |
| [FileUpload](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-fileupload--docs)          | `FileUpload`, `Dropzone`                                                                                                 | Accessible file upload and drag-and-drop dropzone with single or multiple selection, size and count validation, controlled or uncontrolled files, and a removable file list.                                                                                                                                         |
| [MultiSelect](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-multiselect--docs)        | `MultiSelect`                                                                                                            | Accessible multi-select combobox with removable tags, filtering, keyboard navigation, controlled or uncontrolled state, disabled options, and selection limits.                                                                                                                                                      |
| [CopyField](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-copyfield--docs)            | `CopyField`                                                                                                              | Read-only copyable field with clipboard feedback, optional masking and reveal controls, and accessibility labels for API keys, webhook URLs, and connection strings.                                                                                                                                                 |
| [Timeline](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-timeline--docs)              | `Timeline`                                                                                                               | Vertical activity timeline with semantic list markup, status markers, custom icons, timestamps, descriptions, and trailing actions.                                                                                                                                                                                  |
| [CodeBlock](https://wtasg.github.io/ui/storybook/?path=/docs/primitives-codeblock--docs)            | `CodeBlock`                                                                                                              | Monospaced code block with optional header label and language, line numbers, highlighted lines, wrapping, and accessible copy-to-clipboard feedback.                                                                                                                                                                 |

#### Disabled Links

Anchor-mode buttons (`<Button href="..." disabled>`) keep their `href` and `aria-disabled="true"` so they preserve link semantics and focusability. Click, auxiliary-click (`onAuxClick`), and Enter/Space key presses are guarded internally, and consumer-supplied handlers cannot replace those guards because they are destructured out of the props spread. Base button styles intentionally omit `aria-disabled:pointer-events-none` so disabled links retain the not-allowed cursor and `title` tooltips; hover and active visual feedback is neutralized with `aria-disabled` overrides instead.

### Accessible Components

These components wrap Radix UI primitives and inherit their accessibility behavior, keyboard interactions, and `asChild` composition support where provided.

| Component                                                                                                | Exports                                                                                                                                                                                                                                                                                                                                                 | Description                                                                                                                                                                                |
| -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Accordion](https://wtasg.github.io/ui/storybook/?path=/docs/components-accordion--docs)                 | `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent`                                                                                                                                                                                                                                                                                    | Collapsible content panels with animated open/close transitions and a rotating chevron indicator.                                                                                          |
| [Dialog](https://wtasg.github.io/ui/storybook/?path=/docs/components-dialog--docs)                       | `Dialog`, `DialogPortal`, `DialogOverlay`, `DialogClose`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogFooter`, `DialogTitle`, `DialogDescription`                                                                                                                                                                                          | Accessible modal dialog with overlay, portal, header/footer layout helpers, and built-in close button.                                                                                     |
| [DropdownMenu](https://wtasg.github.io/ui/storybook/?path=/docs/components-dropdown-menu--docs)          | `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuCheckboxItem`, `DropdownMenuRadioItem`, `DropdownMenuRadioGroup`, `DropdownMenuLabel`, `DropdownMenuSeparator`, `DropdownMenuShortcut`, `DropdownMenuGroup`, `DropdownMenuPortal`, `DropdownMenuSub`, `DropdownMenuSubContent`, `DropdownMenuSubTrigger` | Context and dropdown menus with checkbox/radio items, labels, separators, shortcuts, and nested submenus.                                                                                  |
| [NavigationMenu](https://wtasg.github.io/ui/storybook/?path=/docs/components-navigation-menu--docs)      | `NavigationMenu`, `NavigationMenuList`, `NavigationMenuItem`, `NavigationMenuContent`, `NavigationMenuTrigger`, `NavigationMenuLink`, `NavigationMenuIndicator`, `NavigationMenuViewport`, `navigationMenuTriggerStyle`                                                                                                                                 | Responsive site navigation with viewport-based flyout content and shared trigger styling.                                                                                                  |
| [Tabs](https://wtasg.github.io/ui/storybook/?path=/docs/components-tabs--docs)                           | `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`                                                                                                                                                                                                                                                                                                        | Accessible tabbed interfaces with keyboard navigation and animated content panels.                                                                                                         |
| [Toast](https://wtasg.github.io/ui/storybook/?path=/docs/components-toast--docs)                         | `ToastProvider`, `ToastViewport`, `Toast`, `ToastTitle`, `ToastDescription`, `ToastClose`, `ToastAction`, `toastVariants`, `ToastActionElement`                                                                                                                                                                                                         | Notification toasts with viewport positioning, swipe animations, actions, and `default`, `success`, `destructive`, `warning` variants.                                                     |
| [Tooltip](https://wtasg.github.io/ui/storybook/?path=/docs/components-tooltip--docs)                     | `TooltipProvider`, `Tooltip`, `TooltipTrigger`, `TooltipContent`                                                                                                                                                                                                                                                                                        | Accessible hover/focus tooltips with configurable side offset and entrance animation.                                                                                                      |
| [Popover](https://wtasg.github.io/ui/storybook/?path=/docs/components-overlays-and-disclosure--docs)     | `Popover`, `PopoverTrigger`, `PopoverAnchor`, `PopoverContent`, `PopoverClose`                                                                                                                                                                                                                                                                          | Anchored popover with portal content, alignment, side offset, and close helpers.                                                                                                           |
| [HoverCard](https://wtasg.github.io/ui/storybook/?path=/docs/components-overlays-and-disclosure--docs)   | `HoverCard`, `HoverCardTrigger`, `HoverCardContent`                                                                                                                                                                                                                                                                                                     | Hover and focus card with portal content and configurable alignment.                                                                                                                       |
| [Sheet](https://wtasg.github.io/ui/storybook/?path=/docs/components-overlays-and-disclosure--docs)       | `Sheet`, `SheetPortal`, `SheetOverlay`, `SheetTrigger`, `SheetClose`, `SheetContent`, `SheetHeader`, `SheetFooter`, `SheetTitle`, `SheetDescription`, `sheetVariants`                                                                                                                                                                                   | Drawer/sheet built on Radix Dialog with `top`, `bottom`, `left`, and `right` sides, logical RTL positioning, and accessible close control.                                                 |
| [ToggleGroup](https://wtasg.github.io/ui/storybook/?path=/docs/components-overlays-and-disclosure--docs) | `ToggleGroup`, `ToggleGroupItem`, `toggleGroupVariants`, `toggleGroupItemVariants`                                                                                                                                                                                                                                                                      | Single or multiple toggle group with `default`/`outline` variants and `sm`/`default`/`lg` sizes.                                                                                           |
| [ScrollArea](https://wtasg.github.io/ui/storybook/?path=/docs/components-overlays-and-disclosure--docs)  | `ScrollArea`, `ScrollBar`                                                                                                                                                                                                                                                                                                                               | Custom scroll container with `vertical`, `horizontal`, or `both` Radix scrollbars.                                                                                                         |
| [Collapsible](https://wtasg.github.io/ui/storybook/?path=/docs/components-overlays-and-disclosure--docs) | `Collapsible`, `CollapsibleTrigger`, `CollapsibleContent`                                                                                                                                                                                                                                                                                               | Accessible disclosure region with animated content helpers.                                                                                                                                |
| [AspectRatio](https://wtasg.github.io/ui/storybook/?path=/docs/components-overlays-and-disclosure--docs) | `AspectRatio`                                                                                                                                                                                                                                                                                                                                           | Constrains children to a fixed width-to-height ratio.                                                                                                                                      |
| [CommandPalette](https://wtasg.github.io/ui/storybook/?path=/docs/components-date-and-command--docs)     | `CommandPalette`                                                                                                                                                                                                                                                                                                                                        | Searchable command dialog with grouping, keyboard navigation, shortcuts, icons, and disabled items.                                                                                        |
| [Calendar](https://wtasg.github.io/ui/storybook/?path=/docs/components-date-and-command--docs)           | `Calendar`                                                                                                                                                                                                                                                                                                                                              | Month calendar for single date selection with min/max bounds, weekend disabling, disabled state, and controlled month navigation.                                                          |
| [DatePicker](https://wtasg.github.io/ui/storybook/?path=/docs/components-date-and-command--docs)         | `DatePicker`                                                                                                                                                                                                                                                                                                                                            | Popover date picker built on Calendar with label, formatting, bounds, and clear action.                                                                                                    |
| [Combobox](https://wtasg.github.io/ui/storybook/?path=/docs/components-date-and-command--docs)           | `Combobox`                                                                                                                                                                                                                                                                                                                                              | Searchable combobox with filtering, keyboard navigation, descriptions, disabled options, and optional clear action.                                                                        |
| [ConfirmDialog](https://wtasg.github.io/ui/storybook/?path=/docs/components-confirmdialog--docs)         | `ConfirmDialog`                                                                                                                                                                                                                                                                                                                                         | Accessible confirmation dialog built on Dialog with async confirmation, busy state, error handling, cancel support, and default or destructive styling.                                    |
| [PanelFrame](https://wtasg.github.io/ui/storybook/?path=/docs/components-panelframe--docs)               | `PanelFrame`, `panelFrameVariants`, `resolvePanelConfig`, `wrapWithPanelFrame`, `PanelFrameConfig`, `PanelFrameProps`                                                                                                                                                                                                                                   | Composable panel chrome wrapper adding opt-in floatable, left/right fixed, maximizable, minimizable, and closeable flags with sync/async callbacks and built-in error Toast notifications. |
| [PanelDock](https://wtasg.github.io/ui/storybook/?path=/docs/components-paneldock--docs)                 | `PanelDockProvider`, `PanelDockTray`, `usePanelDock`, `DockedPanelEntry`, `PanelDockContextValue`, `PanelDockProviderProps`, `PanelDockTrayProps`                                                                                                                                                                                                       | Shared dock provider and floating footer tray for restoring minimized or closed panels, automatically collapsing status groups of 2+ items into upward drawers.                            |

### Forms and Validation

| Component                                                                                      | Exports                                                                                                                                                                         | Description                                                                                                                                                    |
| ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [ContactForm](https://wtasg.github.io/ui/storybook/?path=/docs/forms-contact-form--docs)       | `ContactForm`, `ContactFormProps`                                                                                                                                               | Complete name, email, subject, message, and consent form with validated fields, loading state, success/failure messaging, and optional reset after submission. |
| [Form primitives](https://wtasg.github.io/ui/storybook/?path=/docs/forms-form-controls--docs)  | `FormField`, `FormLabel`, `FormInput`, `FormTextarea`, `FormSelect`, `FormCheckbox`, `FormHint`, `FormError`, `FormActions`, `FormDivider`, `FormSpinner`, `FormSuccessMessage` | Composable form layout and input components with error styling, accessible hints, checkbox labels, select labels, spinners, and status messages.               |
| [Submit button](https://wtasg.github.io/ui/storybook/?path=/docs/forms-form-controls--docs)    | `SubmitButton`                                                                                                                                                                  | Submit button with `loading` and `loadingLabel` support, built on `Button`.                                                                                    |
| [Validation](https://wtasg.github.io/ui/storybook/?path=/docs/utilities-form-validation--docs) | `validateContactForm`, `validateContactFormField`, `hasContactFormErrors`                                                                                                       | Framework-agnostic validation helpers for contact form data and individual fields.                                                                             |
| [Integrations](https://wtasg.github.io/ui/storybook/?path=/docs/forms-integrations--docs)      | `useFormAdapter`, `createZodResolver`, `validateContactFormWithZod`, `createContactFormZodSchema`                                                                               | Lazy React Hook Form and Zod adapters plus async validation for contact form data.                                                                             |
| [Types](https://wtasg.github.io/ui/storybook/?path=/docs/forms-contact-form--docs)             | `ContactFormData`, `ContactFormErrors`, `ContactFormFieldName`                                                                                                                  | Shared form data and error types.                                                                                                                              |

### Theming and Icons

| Export                                                        | Description                                                                                                                                                                             |
| ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ThemeProvider`, `useTheme`, `Theme`, `Contrast`, `Direction` | Provide and consume theme (`light`, `dark`, `system`), high-contrast, and text direction state. Sets `data-theme`, `data-contrast`, and `dir` and integrates Radix `DirectionProvider`. |
| `Icon`, `IconProps`, `LucideIcon`, `LucideProps`              | Accessible Lucide icon wrapper: decorative by default, or `role="img"` with `label` when meaningful.                                                                                    |

Example:

```tsx
import { Icon, ThemeProvider, Button } from "@wtasnorg/ui";
import { Check } from "lucide-react";

export function ThemedAction() {
    return (
        <ThemeProvider defaultTheme="system" defaultDirection="ltr">
            <Button>
                <Icon icon={Check} aria-hidden="true" />
                Save changes
            </Button>
        </ThemeProvider>
    );
}
```

Example:

```tsx
import { ContactForm, type ContactFormData } from "@wtasnorg/ui";

export function ContactPage() {
    const handleSubmit = async (data: ContactFormData) => {
        await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
    };

    return <ContactForm submitLabel="Send Message" onSubmit={handleSubmit} />;
}
```

### Layouts and Page Sections

| Component                                                                                               | Exports                                                   | Description                                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [HeroSection](https://wtasg.github.io/ui/storybook/?path=/docs/layouts-marketing-sections--docs)        | `HeroSection`, `heroVariants`                             | Hero section with heading, subtitle, actions, optional background element, `height` (`default`, `sm`, `lg`, `full`), and `align` (`left`, `center`, `right`). |
| [FeatureSection](https://wtasg.github.io/ui/storybook/?path=/docs/layouts-marketing-sections--docs)     | `FeatureSection`, `featureSectionVariants`, `FeatureItem` | Responsive feature grid with `features` items (`icon`, `title`, `description`), `columns` (`2`-`4`), and `spacing`.                                           |
| [CardGridSection](https://wtasg.github.io/ui/storybook/?path=/docs/layouts-marketing-sections--docs)    | `CardGridSection`, `cardGridSectionVariants`              | Section wrapper with heading, subtitle, and responsive 2-4 column card grid.                                                                                  |
| [TestimonialSection](https://wtasg.github.io/ui/storybook/?path=/docs/layouts-marketing-sections--docs) | `TestimonialSection`, `Testimonial`                       | Testimonial grid with quotes, authors, roles, and optional avatars.                                                                                           |
| [BlogGridSection](https://wtasg.github.io/ui/storybook/?path=/docs/layouts-marketing-sections--docs)    | `BlogGridSection`, `BlogPost`                             | Blog post grid with default card rendering or a custom `renderPost` renderer.                                                                                 |
| [CTASection](https://wtasg.github.io/ui/storybook/?path=/docs/layouts-marketing-sections--docs)         | `CTASection`, `ctaSectionVariants`                        | Call-to-action banner with `default`, `outline`, `dark`, and `gradient` variants, heading, description, and actions.                                          |
| [Navbar](https://wtasg.github.io/ui/storybook/?path=/docs/layouts-page-chrome--docs)                    | `Navbar`, `NavItem`                                       | Responsive navigation header with sticky option, desktop links, mobile menu toggle, actions, and custom navigation renderer.                                  |
| [StickyHeader](https://wtasg.github.io/ui/storybook/?path=/docs/layouts-page-chrome--docs)              | `StickyHeader`                                            | Sticky or inline header with expanded and compact `collapsed` layouts for brand, navigation, breadcrumbs, account content, and quick actions.                 |
| [Footer](https://wtasg.github.io/ui/storybook/?path=/docs/layouts-page-chrome--docs)                    | `Footer`, `FooterColumn`                                  | Multi-column footer with brand/logo, description, link columns, social links, and bottom bar content.                                                         |
| [ResponsiveWrapper](https://wtasg.github.io/ui/storybook/?path=/docs/layouts-page-chrome--docs)         | `ResponsiveWrapper`, `ResponsiveLayoutMode`               | Responsive container with desktop/tablet/mobile modes, optional interactive preview toolbar, and custom width/padding overrides.                              |

### Feature Compositions

| Component                                                                                                 | Exports                                                                                                                    | Description                                                                                                                                                                                                                                                                        |
| --------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [FeatureSectionHeader](https://wtasg.github.io/ui/storybook/?path=/docs/features-compositions--docs)      | `FeatureSectionHeader`, `featureSectionHeaderVariants`                                                                     | Reusable section heading block with `heading`, `subtitle`, `actions`, and `left`/`center` alignment.                                                                                                                                                                               |
| [FeatureChip](https://wtasg.github.io/ui/storybook/?path=/docs/features-compositions--docs)               | `FeatureChip`, `featureChipVariants`                                                                                       | Button-style chip/filter with `default` and `active` variants.                                                                                                                                                                                                                     |
| [HorizontalScroller](https://wtasg.github.io/ui/storybook/?path=/docs/features-compositions--docs)        | `HorizontalScroller`, `HorizontalScrollerTrack`, `HorizontalScrollerItem`, `horizontalScrollerTrackVariants`               | Horizontal scroll container with track and item primitives supporting snap modes (`none`, `mandatory`, `proximity`).                                                                                                                                                               |
| [BeverageHeroFeature](https://wtasg.github.io/ui/storybook/?path=/docs/features-compositions--docs)       | `BeverageHeroFeature`, `beverageHeroFeatureVariants`                                                                       | Hero composition with eyebrow, heading, description, two actions, and background variants.                                                                                                                                                                                         |
| [ProductSideScrollFeature](https://wtasg.github.io/ui/storybook/?path=/docs/features-compositions--docs)  | `ProductSideScrollFeature`, `ProductSideScrollItem`                                                                        | Product carousel feature with optional category filters, product cards, and view-details callback.                                                                                                                                                                                 |
| [ContactUsFeature](https://wtasg.github.io/ui/storybook/?path=/docs/features-compositions--docs)          | `ContactUsFeature`                                                                                                         | Contact section composition combining section heading, card, and `ContactForm` with submit callbacks.                                                                                                                                                                              |
| [OfferingComparison](https://wtasg.github.io/ui/storybook/?path=/docs/features-offering-comparison--docs) | `OfferingComparison`, `OfferingCard`, `OfferingCardMedia`, `OfferingCardBody`, `OfferingCardFooter`, `OfferingCardActions` | Composable offering/pricing comparison cards with a shared display title, group-owned `short`/`normal`/`long` minimum heights (500/700/900px) and equal-height growing cards, a recommended outline with localizable screen-reader text, and typed link, popup, and state actions. |

### Billing and Subscriptions

| Component                                                                                                       | Exports                                                                                                             | Description                                                                                                                                                      |
| --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [BillingFormatters](https://wtasg.github.io/ui/storybook/?path=/docs/billing-billingformatters--docs)           | `formatCurrency`, `formatStripeAmount`, `getStripeCurrencyMultiplier`, `formatBillingInterval`, `formatBillingDate` | Currency, Stripe minor-unit, billing interval, and billing date formatting helpers shared by billing components.                                                 |
| [PricingPlans](https://wtasg.github.io/ui/storybook/?path=/docs/billing-pricingplans--docs)                     | `PricingPlans`, `PricingPlanCard`, `planCardVariants`                                                               | Subscription plan selector with a monthly/annual toggle, savings badge, controlled or uncontrolled selection, feature lists, and recommended cards.              |
| [SubscriptionStatusCard](https://wtasg.github.io/ui/storybook/?path=/docs/billing-subscriptionstatuscard--docs) | `SubscriptionStatusCard`                                                                                            | Current subscription summary with Stripe lifecycle statuses, renewal or cancellation messaging, billing period details, seats, and manage/cancel/resume actions. |
| [UsageMeter](https://wtasg.github.io/ui/storybook/?path=/docs/billing-usagemeter--docs)                         | `UsageMeter`                                                                                                        | Usage metering panel for quotas with warning and overage thresholds, custom formatting, and accessible progress feedback.                                        |
| [InvoiceList](https://wtasg.github.io/ui/storybook/?path=/docs/billing-invoicelist--docs)                       | `InvoiceList`                                                                                                       | Invoice history table with status badges, formatted currency, loading and empty states, safe hosted/PDF links, and download/view callbacks.                      |
| [PaymentMethodCard](https://wtasg.github.io/ui/storybook/?path=/docs/billing-paymentmethodcard--docs)           | `PaymentMethodCard`                                                                                                 | Stripe payment method card with brand recognition, default state, expiry and billing metadata, and set-default, edit, and remove actions.                        |
| [StripeActions](https://wtasg.github.io/ui/storybook/?path=/docs/billing-stripeactions--docs)                   | `StripeCheckoutButton`, `StripePortalButton`                                                                        | Stripe Checkout and Customer Portal action buttons accepting server-created session URLs or async callbacks with loading, sanitized links, and error feedback.   |
| [CheckoutSummary](https://wtasg.github.io/ui/storybook/?path=/docs/billing-checkoutsummary--docs)               | `CheckoutSummary`                                                                                                   | Stripe checkout order summary with line items, computed subtotal/discount/tax/total, secure payment notice, and integrated checkout action.                      |
| [PaymentStatusAlert](https://wtasg.github.io/ui/storybook/?path=/docs/billing-paymentstatusalert--docs)         | `PaymentStatusAlert`                                                                                                | Stripe checkout and payment status alert with semantic tones, icons, optional payment reference, custom actions, and retry handling.                             |

### Auth and Account

| Component                                                                                                     | Exports                                                                                | Description                                                                                                                         |
| ------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| [AuthForms](https://wtasg.github.io/ui/storybook/?path=/docs/auth-overview--docs)                             | `SignInForm`, `SignUpForm`, `ForgotPasswordForm`, `ResetPasswordForm`, `MagicLinkForm` | Accessible auth forms with proper `autocomplete` attributes, validation, loading states, and `role="alert"` error feedback.         |
| [OtpInput](https://wtasg.github.io/ui/storybook/?path=/docs/auth-overview--verification-otp)                  | `OtpInput`                                                                             | Configurable paste-friendly, keyboard-navigable OTP input (`autoComplete="one-time-code"`).                                         |
| [OAuthButtons](https://wtasg.github.io/ui/storybook/?path=/docs/auth-overview--sign-in)                       | `OAuthButtons`, `PasskeyButton`                                                        | Accessible OAuth/SSO provider button group with loading/error states and passkey-ready action button.                               |
| [ApiKeysPanel](https://wtasg.github.io/ui/storybook/?path=/docs/auth-overview--account-and-onboarding)        | `ApiKeysPanel`                                                                         | API keys table combining `CopyField` (masked/revealable), `DataTable`, `ConfirmDialog`, async busy/error handling, and `CodeBlock`. |
| [TeamMembersTable](https://wtasg.github.io/ui/storybook/?path=/docs/auth-overview--invite-dialog)             | `TeamMembersTable`, `InviteMemberDialog`                                               | Team members and roles table using `Select`, `Avatar`, `Badge`, invite dialog, and removal `ConfirmDialog`.                         |
| [OnboardingChecklist](https://wtasg.github.io/ui/storybook/?path=/docs/auth-overview--account-and-onboarding) | `OnboardingChecklist`                                                                  | Interactive onboarding progress checklist built on `Progress` with task toggling, dismiss action, and completion banner.            |

Example:

```tsx
import {
    CheckoutSummary,
    PricingPlans,
    SubscriptionStatusCard,
    type PricingPlan,
} from "@wtasnorg/ui";

const plans: PricingPlan[] = [
    { id: "starter", name: "Starter", monthlyPrice: 0, features: ["One workspace"] },
    {
        id: "team",
        name: "Team",
        monthlyPrice: 24,
        annualPrice: 240,
        recommended: true,
        features: ["Unlimited workspaces", "Priority support"],
    },
];

export function BillingPage() {
    return (
        <>
            <SubscriptionStatusCard
                subscription={{
                    status: "active",
                    planName: "Team",
                    price: 24,
                    currentPeriodEnd: "2027-01-01",
                }}
                onManage={() => startStripePortal()}
            />
            <PricingPlans
                plans={plans}
                onPlanSelect={(plan, interval) => startCheckout(plan, interval)}
            />
            <CheckoutSummary
                planName="Team"
                interval="month"
                lineItems={[{ label: "Team seats", amount: 24, quantity: 3 }]}
                onCheckout={() => createStripeCheckoutSession()}
            />
        </>
    );
}
```

### Hooks and Utilities

| Export                                                                                                      | Description                                                                                                                                                           |
| ----------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`useDisclosure(defaultOpen?)`](https://wtasg.github.io/ui/storybook/?path=/docs/hooks-usedisclosure--docs) | Manage open/close state and return `{ isOpen, open, close, toggle, onOpenChange }`. Useful for modals, drawers, and dropdowns.                                        |
| [`useMediaQuery(query)`](https://wtasg.github.io/ui/storybook/?path=/docs/hooks-usemediaquery--docs)        | Subscribe to a CSS media query and return whether it currently matches.                                                                                               |
| [`usePanelState(options?)`](https://wtasg.github.io/ui/storybook/?path=/docs/hooks-usepanelstate--docs)     | Manage floatable, left/right fixed, maximizable, minimizable, and closeable panel state with controlled/uncontrolled support and optional `localStorage` persistence. |
| [`useTheme()`](https://wtasg.github.io/ui/storybook/?path=/docs/theming-themeprovider--docs)                | Read the active theme, resolved theme, contrast, direction, and update helpers inside a `ThemeProvider`.                                                              |
| [`cn(...inputs)`](https://wtasg.github.io/ui/storybook/?path=/docs/utilities-cn--docs)                      | Merge conditional class names with `clsx` and deduplicate Tailwind utilities with `tailwind-merge`.                                                                   |

## Package Outputs

- `dist/index.js` and `dist/index.cjs` - ESM and CommonJS package entries
- `dist/<category>/*.{js,cjs}` - Category barrels and per-component modules with shared chunks, mapped by the `exports` field (including `./primitives/*`, `./components/*`, and the other category patterns)
- `dist/**/*.{d.ts,d.cts}` - Type declarations for every entry and subpath
- `dist/index.css` - Tailwind CSS v4 stylesheet and design tokens, exported as `@wtasnorg/ui/styles.css`
- Outputs originating from a client-boundary source module—the package entry, interactive component subpaths, hook subpaths and barrel, and shared chunks containing client code—start with a `"use client"` directive to preserve the React client boundary. Modules without a client-boundary source, such as `utils/cn`, `forms/form.validation`, and non-client category barrels, remain unmarked so server components can import framework-agnostic helpers like `cn` and `validateContactForm` directly; hooks and interactive components must still be used from client components.

## Project Structure

```text
src/packages/ui/src/
  primitives/   Styled base building blocks
  components/   Radix UI component wrappers
  forms/        Form primitives, ContactForm, validation, and RHF/Zod adapters
  layouts/      Page-level sections and navigation layouts
  features/     Composed feature sections and scroller helpers
  billing/      Pricing plans, subscription status, usage meters, invoices, payment methods, and Stripe actions
  theming/      ThemeProvider, semantic theme/contrast/direction state, and useTheme
  icons/        Accessible Lucide icon wrapper
  hooks/        Reusable React hooks
  utils/        Class name and URL helpers
  guides/       Storybook MDX guides (getting started, Tailwind, theming, accessibility, SSR/RSC, migration, panels)
  styles/       Tailwind v4 theme tokens and animations
  component-meta.json  Status, descriptions, and usage examples for public modules
src/apps/showcase/  Thin documentation portal, searchable index, and interactive feature demos
docs/               Generated Markdown component docs and catalog.json for the showcase
performance/        Performance budgets (budgets.json) and committed baseline (baseline.json)
performance-report/ Generated performance reports (gitignored: latest.json, report.md)
scripts/            TypeScript-AST docs generation, story coverage, Storybook preview, and scripts/perf/ performance tooling
tests/unit/         Vitest unit tests
tests/e2e/          Playwright browser tests, page objects, and fixtures
.storybook/         Storybook configuration (main.ts, preview.ts)
```

## Development

`package-lock.json` is committed for reproducible installs. Use `npm ci` for a clean checkout and
`npm install` when adding or updating dependencies.

```bash
npm ci
npm run check
```

For a faster inner loop:

```bash
npm run format
npm run lint
npm run typecheck
npm run test
```

Available scripts:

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
- `npm run build:docs` - regenerate `docs/*.md` with usage examples and TypeScript-derived prop tables, plus `docs/catalog.json`
- `npm run check:stories` - verify story and status metadata coverage for every exported component, hook, and utility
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
- `npm run deploy` - build the package/docs/showcase and Storybook, copy Storybook to `io/storybook/`, and publish `io/` to GitHub Pages

The documentation generator uses the TypeScript compiler API to enumerate every public export, reads status descriptions and examples from `src/packages/ui/src/component-meta.json`, extracts component prop tables from the TypeScript types, and writes one Markdown file per public module into `docs/`. It also writes `docs/catalog.json`, which drives the showcase's component index, search, category landing pages, copyable examples, prop tables, and Storybook links.

`npm run test` runs each unit test file in its own Vitest isolation context so DOM and `window.matchMedia` mocks cannot leak between files. Test files that do not need DOM APIs opt into Vitest's `node` environment with `// @vitest-environment node`, so jsdom is created only for tests that render components or inspect browser globals. The unit suite includes docs-generation, preview-server, tsup build, package-export, release-provenance, and `useMediaQuery` SSR/hydration tests. `npm run test:coverage` enforces both the aggregate 95% thresholds and the per-file floors in `vitest.config.ts` so a regression in a single module cannot hide behind the total.

Storybook is the canonical interactive component browser and source of truth for examples, controls, accessibility checks, and long-form guides under `src/packages/ui/src/guides/`. The Vite showcase provides a searchable documentation portal with generated prop tables, copyable snippets, Storybook links, a lazy-loaded offering comparison playground at `#/features`, and a lazy-loaded panel playground at `#/panels`.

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

## Storybook

Storybook is the local component workbench for developing and reviewing components in isolation. It uses the same Vite, React, and Tailwind v4 setup as the showcase and loads the shared `globals.css` tokens.

### Run Storybook

```bash
npm install
npm run storybook
```

Open http://localhost:6006. Storybook watches stories, components, and styles, so changes appear immediately.

To use a different port:

```bash
npx storybook dev -p 6007
```

### Use Storybook

- Browse component categories in the sidebar: `Primitives`, `Forms`, `Components`, `Layouts`, `Features`, `Theming`, `Icons`, `Hooks`, `Utilities`, and `Guides`.
- Use **Controls** to change props without editing code.
- Open the **Docs** tab for generated prop tables and usage examples. Autodocs is enabled globally in `.storybook/preview.ts`.
- Read the seven MDX guides under `Guides`: getting started, Tailwind setup, theming and tokens (including dark, high-contrast, and RTL usage), accessibility, SSR and RSC, migration, and panels & docking.
- Use the **Accessibility** panel from `@storybook/addon-a11y` to catch contrast, labeling, and ARIA issues.
- Use the viewport toolbar to inspect responsive layouts. `ResponsiveWrapper` also has an interactive preview story.
- Stories with `play` functions exercise real interactions such as opening dialogs, switching tabs, expanding accordions, submitting forms, and hovering tooltips. Run them locally with `npm run test:storybook`.
- Story URLs can be shared directly, for example `http://localhost:6006/?path=/story/primitives-button--primary`.

### Add or update stories

Stories live next to their components as `*.stories.tsx`. `.storybook/main.ts` discovers:

```text
src/packages/ui/src/**/*.stories.@(js|jsx|mjs|ts|tsx)
src/packages/ui/src/**/*.mdx
```

When adding a component:

1. Create `Component.stories.tsx` next to the component.
2. Use a `Category/Component` title so it appears in the right sidebar group.
3. Add `parameters.status: componentMeta.status.<Module>` using the status in `component-meta.json`.
4. Attach subcomponents with `subcomponents` so autodocs and coverage include them.
5. Use `args` and `argTypes` for interactive controls.
6. Use `render` for showcases with several variants and `play` functions for meaningful interactions.
7. Keep stories focused on documented public behavior; use unit tests for edge cases.

Example:

```tsx
import type { Meta, StoryObj } from "@storybook/react-vite";
import componentMeta from "../component-meta.json";
import { Badge } from "@repo/ui";

const meta = {
    title: "Primitives/Badge",
    component: Badge,
    parameters: {
        status: componentMeta.status.Badge,
    },
    args: {
        children: "Badge",
    },
    argTypes: {
        variant: {
            control: "select",
            options: ["default", "secondary", "outline", "destructive", "success", "warning"],
        },
    },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Success: Story = {
    args: {
        variant: "success",
        children: "Success",
    },
};
```

Notes:

- Import components from `@repo/ui`; the alias is configured in `.storybook/main.ts`.
- Do not import `globals.css` in stories. `.storybook/preview.ts` imports it once.
- Static assets from `imgs/` are served at the root by `staticDirs`; use `/sample.png` in stories.
- Run `npm run typecheck:storybook`, `npm run check:stories`, and `npm run build-storybook` after changing stories.
- Dark-mode, high-contrast, and RTL examples live in `Theming/ThemeProvider`; keep new overlay and direction-sensitive components covered in those contexts.

### Build and preview

Build the static workbench:

```bash
npm run build-storybook
```

`npm run storybook:build` is an alias for the same command. The output is written to `storybook-static/` and is ignored by git.

Preview the production build locally:

```bash
npm run storybook:preview
```

Open http://localhost:6006. Use `PORT=7007 npm run storybook:preview` to choose another port. The preview command expects `storybook-static/` to exist; rebuild after changing stories or configuration.

### Interaction tests

Run every Storybook story with its `play` interactions in headless Chromium:

```bash
npm run test:storybook
```

This uses `vitest.storybook.config.ts` with `@storybook/addon-vitest`, `@vitest/browser`, and `@vitest/browser-playwright`. It is separate from the fast jsdom unit suite (`npm run test`) and the static Storybook Playwright suite (`npm run test:e2e`). Interaction failures identify the failing story and assertion; fix the component or story before merging.

### Update Storybook configuration

- `.storybook/main.ts` controls story discovery, addons, static assets, and the Vite/Tailwind setup.
- `.storybook/preview.ts` controls global parameters, decorators, and the shared stylesheet.
- Add an addon by installing it and adding its package name to the `addons` array in `.storybook/main.ts`:

```bash
npm install --save-dev @storybook/addon-<name>
```

- Keep the `@repo/ui` alias in `viteFinal` if the import path changes.
- Run `npm run typecheck` and `npm run build-storybook` after configuration changes.

### Upgrade Storybook

Storybook is pinned to the current major version in `package.json`. Upgrade all Storybook packages together:

```bash
npx storybook@latest upgrade
npm install
npx storybook doctor
npm run typecheck
npm run build-storybook
npm test
```

Review the generated changes to `.storybook/`, `package.json`, and any story files before committing. This repository does not use GitHub Actions; run the checks locally.

## Docs API & Agent Artifacts

`@wtasnorg/ui` generates a versioned, static-first JSON Docs API (`docs/api/v1/`) and agent artifacts (`llms.txt`, `llms-full.txt`, `catalog.json`, `catalog.schema.json`) directly from TypeScript source via `npm run build:docs`.

- **GitHub Pages endpoints (published via `npm run deploy`):**
    - Index: `https://wtasg.github.io/ui/api/v1/index.json`
    - Category: `https://wtasg.github.io/ui/api/v1/categories/{id}.json`
    - Module: `https://wtasg.github.io/ui/api/v1/modules/{docName}.json`
    - Tokens: `https://wtasg.github.io/ui/api/v1/tokens.json`
    - Recipes: `https://wtasg.github.io/ui/api/v1/recipes.json`
    - Search index: `https://wtasg.github.io/ui/api/v1/search-index.json`
    - OpenAPI 3.1: `https://wtasg.github.io/ui/api/v1/openapi.json`
    - Agent index: `https://wtasg.github.io/ui/llms.txt` (`llms-full.txt` for full single-file context)

```bash
# Fetch static metadata from GitHub Pages
curl https://wtasg.github.io/ui/api/v1/modules/Button.json

# Run the local CORS-enabled server with dynamic search (?q=&category=&status=&limit=)
npm run api:serve
curl "http://127.0.0.1:4174/api/v1/search?q=datagrid&category=primitives"
```

```ts
const res = await fetch("https://wtasg.github.io/ui/api/v1/index.json");
const api = await res.json();
// All `apiUrl` and `docsUrl` fields are relative to `api.baseUrl` (the site root).
const buttonUrl = new URL(api.modules[0].apiUrl, api.baseUrl);
```

If you need public dynamic `?q=` filtering, wrap `searchDocsIndex()` from `scripts/lib/docs-api.js` inside a Cloudflare Worker or Vercel Edge route backed by `search-index.json`.

For local AI editor integration (Claude Desktop, Cursor, VS Code, Gemini/Antigravity CLI), see the repo-local zero-dependency MCP server in [`src/packages/mcp/README.md`](./src/packages/mcp/README.md) (`npm run mcp`).

### DX CLI (`--json` mode, repo-local)

```bash
npm run dx -- doctor [dir] [--json]
npm run dx -- list [--category=auth] [--json]
npm run dx -- search fullWidth [--json]
npm run dx -- snippet app-shell [--json]
npm run dx -- codemod button-props ./src --dry-run [--json]
```

## Contributing and releases

> **No GitHub Actions:** Never add or run GitHub Actions / workflows in this repository. All checks, docs drift verification, bundle-size checks, and releases run locally (`npm run check`, `npm run check:docs`, `npm run check:jsdoc`, `npm run check:bundle-size`).

See
[`CONTRIBUTING.md`](./CONTRIBUTING.md) for the development workflow and quality gates,
[`RELEASING.md`](./RELEASING.md) for the versioning policy and publishing checklist,
[`CHANGELOG.md`](./CHANGELOG.md) for release history, and [`SECURITY.md`](./SECURITY.md) for the
security policy and reporting process.

## License

MIT
