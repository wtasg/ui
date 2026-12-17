# @wtasnorg/ui

A React component library for building accessible, responsive product interfaces with TypeScript, Tailwind CSS v4, and Radix UI.

[Repository](https://github.com/wtasg/ui) · [npm](https://www.npmjs.com/package/@wtasnorg/ui) · [Showcase](https://wtasg.github.io/ui/)

![Component showcase](./imgs/sample.png)

## Overview

`@wtasnorg/ui` provides styled, composable building blocks for marketing sites and application UIs:

- **Primitives** - typography, layout, buttons, cards, inputs, badges, avatars, and dividers built with `class-variance-authority` and `tailwind-merge`.
- **Accessible components** - Radix UI wrappers for dialogs, dropdown menus, navigation menus, tabs, accordions, tooltips, and toasts.
- **Forms and validation** - a ready-to-use `ContactForm`, accessible form field primitives, submit states, and client-side validation helpers.
- **Page sections and layouts** - hero, feature, card grid, testimonial, blog, CTA, navbar, sticky header, footer, and responsive preview components.
- **Feature compositions** - prebuilt product, beverage hero, contact, chip, and horizontal scroller patterns.
- **Hooks and utilities** - disclosure state, media queries, and a Tailwind-aware `cn` class merge helper.
- **Documentation and showcase app** - generated component docs and an interactive Vite showcase deployed to GitHub Pages.
- **Storybook workbench** - the source of truth for component stories, guides, status metadata, and story coverage, with autodocs, controls, and accessibility checks for every component category.
- **Performance tooling** - local bundle-size budgets, microbenchmarks, browser performance scenes, and JSON/Markdown reports with baseline comparisons.

## Installation

Requires Node.js 20 or newer for development.

```bash
npm install @wtasnorg/ui
```

Install the peer dependencies in your application:

```bash
npm install react react-dom tailwindcss
```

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

## Tailwind Setup

The package ships Tailwind CSS v4 styles and design tokens through `@wtasnorg/ui/styles.css`. Use the Tailwind v4 Vite plugin or PostCSS plugin in your app, and make sure your Tailwind build scans the package output:

```css
@import "@wtasnorg/ui/styles.css";
@source "../node_modules/@wtasnorg/ui/dist/**/*.{js,cjs}";
```

The stylesheet defines CSS-first `@theme` tokens for primary and accent palettes, shadows, animations, and keyframes. Utility classes produced by the library rely on these tokens, so keep the stylesheet import enabled.

## Component Catalog

All components are exported from the package root, along with their corresponding TypeScript prop types (for example `ButtonProps`, `CardProps`, `ContactFormProps`, and `NavbarProps`).

### Primitives

| Component | Exports | Variants and highlights |
| --- | --- | --- |
| Button | `Button`, `ButtonGroup`, `ButtonLink`, `IconButton`, `buttonVariants` | `priority`: `primary`, `secondary`, `tertiary`, `ghost`, `danger`, `success`, `warning`, `link`; `shape`: `rectangle`, `square`, `round`, `circle`, `squircle`, `link`; `size`: `xs`, `sm`, `md`, `lg`, `xl`; supports `loading`, `fullWidth`, icons, anchor mode via `href`, and legacy `variant`/`radius` aliases. |
| Card | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`, `cardVariants` | `variant`: `default`, `outlined`, `elevated`, `ghost`; `padding`: `none`, `sm`, `default`, `lg`. |
| Container | `Container`, `containerVariants` | `size`: `sm`, `md`, `lg`, `xl`, `2xl`, `full`; centered responsive widths with horizontal padding. |
| Section | `Section`, `sectionVariants` | `spacing`: `none`, `sm`, `default`, `lg`, `xl`; `background`: `default`, `muted`, `primary`, `accent`, `dark`; `as`: `section`, `div`, `article`, `aside`. |
| Grid | `Grid`, `gridVariants` | `cols`: `1`-`6`; `gap`: `none`, `sm`, `default`, `lg`, `xl`; responsive column classes. |
| Stack | `Stack`, `stackVariants` | `direction`: `vertical`, `horizontal`; `align`, `justify`, `gap`: `none`-`2xl`; `wrap`. |
| Heading | `Heading`, `headingVariants` | Semantic `as`: `h1`-`h6`; `size`: `xs`, `sm`, `default`, `lg`, `xl`, `2xl`; `asChild` support. |
| Text | `Text`, `textVariants` | Typography variants for `size`, `weight`, `color`, and `leading`; semantic `as` element and `asChild` support. |
| Input | `Input`, `inputVariants` | `variant`: `default`, `error`; `inputSize`: `sm`, `default`, `lg`; forwards native input attributes and refs. |
| Textarea | `Textarea`, `textareaVariants` | `variant`: `default`, `error`; forwards native textarea attributes and refs. |
| Badge | `Badge`, `badgeVariants` | `variant`: `default`, `secondary`, `outline`, `destructive`, `success`, `warning`; `size`: `sm`, `default`, `lg`. |
| Avatar | `Avatar`, `avatarVariants` | `size`: `xs`, `sm`, `default`, `lg`, `xl`, `2xl`; image with `src`/`alt` or text `fallback`. |
| Divider | `Divider`, `dividerVariants` | `orientation`: `horizontal`, `vertical`; `spacing`: `none`, `sm`, `default`, `lg`; optional semantic separator role via `decorative`. |

#### Disabled Links

Anchor-mode buttons (`<Button href="..." disabled>`) keep their `href` and `aria-disabled="true"` so they preserve link semantics and focusability. Click, auxiliary-click (`onAuxClick`), and Enter/Space key presses are guarded internally, and consumer-supplied handlers cannot replace those guards because they are destructured out of the props spread. Base button styles intentionally omit `aria-disabled:pointer-events-none` so disabled links retain the not-allowed cursor and `title` tooltips; hover and active visual feedback is neutralized with `aria-disabled` overrides instead.

### Accessible Components

These components wrap Radix UI primitives and inherit their accessibility behavior, keyboard interactions, and `asChild` composition support where provided.

| Component | Exports | Description |
| --- | --- | --- |
| Accordion | `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent` | Collapsible content panels with animated open/close transitions and a rotating chevron indicator. |
| Dialog | `Dialog`, `DialogPortal`, `DialogOverlay`, `DialogClose`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogFooter`, `DialogTitle`, `DialogDescription` | Accessible modal dialog with overlay, portal, header/footer layout helpers, and built-in close button. |
| DropdownMenu | `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuCheckboxItem`, `DropdownMenuRadioItem`, `DropdownMenuRadioGroup`, `DropdownMenuLabel`, `DropdownMenuSeparator`, `DropdownMenuShortcut`, `DropdownMenuGroup`, `DropdownMenuPortal`, `DropdownMenuSub`, `DropdownMenuSubContent`, `DropdownMenuSubTrigger` | Context and dropdown menus with checkbox/radio items, labels, separators, shortcuts, and nested submenus. |
| NavigationMenu | `NavigationMenu`, `NavigationMenuList`, `NavigationMenuItem`, `NavigationMenuContent`, `NavigationMenuTrigger`, `NavigationMenuLink`, `NavigationMenuIndicator`, `NavigationMenuViewport`, `navigationMenuTriggerStyle` | Responsive site navigation with viewport-based flyout content and shared trigger styling. |
| Tabs | `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` | Accessible tabbed interfaces with keyboard navigation and animated content panels. |
| Toast | `ToastProvider`, `ToastViewport`, `Toast`, `ToastTitle`, `ToastDescription`, `ToastClose`, `ToastAction`, `toastVariants`, `ToastActionElement` | Notification toasts with viewport positioning, swipe animations, actions, and `default`, `success`, `destructive`, `warning` variants. |
| Tooltip | `TooltipProvider`, `Tooltip`, `TooltipTrigger`, `TooltipContent` | Accessible hover/focus tooltips with configurable side offset and entrance animation. |

### Forms and Validation

| Component | Exports | Description |
| --- | --- | --- |
| ContactForm | `ContactForm`, `ContactFormProps` | Complete name, email, subject, message, and consent form with validated fields, loading state, success/failure messaging, and optional reset after submission. |
| Form primitives | `FormField`, `FormLabel`, `FormInput`, `FormTextarea`, `FormSelect`, `FormCheckbox`, `FormHint`, `FormError`, `FormActions`, `FormDivider`, `FormSpinner`, `FormSuccessMessage` | Composable form layout and input components with error styling, accessible hints, checkbox labels, select labels, spinners, and status messages. |
| Submit button | `SubmitButton` | Submit button with `loading` and `loadingLabel` support, built on `Button`. |
| Validation | `validateContactForm`, `validateContactFormField`, `hasContactFormErrors` | Framework-agnostic validation helpers for contact form data and individual fields. |
| Types | `ContactFormData`, `ContactFormErrors`, `ContactFormFieldName` | Shared form data and error types. |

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

| Component | Exports | Description |
| --- | --- | --- |
| HeroSection | `HeroSection`, `heroVariants` | Hero section with heading, subtitle, actions, optional background element, `height` (`default`, `sm`, `lg`, `full`), and `align` (`left`, `center`, `right`). |
| FeatureSection | `FeatureSection`, `featureSectionVariants`, `FeatureItem` | Responsive feature grid with `features` items (`icon`, `title`, `description`), `columns` (`2`-`4`), and `spacing`. |
| CardGridSection | `CardGridSection`, `cardGridSectionVariants` | Section wrapper with heading, subtitle, and responsive 2-4 column card grid. |
| TestimonialSection | `TestimonialSection`, `Testimonial` | Testimonial grid with quotes, authors, roles, and optional avatars. |
| BlogGridSection | `BlogGridSection`, `BlogPost` | Blog post grid with default card rendering or a custom `renderPost` renderer. |
| CTASection | `CTASection`, `ctaSectionVariants` | Call-to-action banner with `default`, `outline`, `dark`, and `gradient` variants, heading, description, and actions. |
| Navbar | `Navbar`, `NavItem` | Responsive navigation header with sticky option, desktop links, mobile menu toggle, actions, and custom navigation renderer. |
| StickyHeader | `StickyHeader` | Sticky or inline header with expanded and compact `collapsed` layouts for brand, navigation, breadcrumbs, account content, and quick actions. |
| Footer | `Footer`, `FooterColumn` | Multi-column footer with brand/logo, description, link columns, social links, and bottom bar content. |
| ResponsiveWrapper | `ResponsiveWrapper`, `ResponsiveLayoutMode` | Responsive container with desktop/tablet/mobile modes, optional interactive preview toolbar, and custom width/padding overrides. |

### Feature Compositions

| Component | Exports | Description |
| --- | --- | --- |
| FeatureSectionHeader | `FeatureSectionHeader`, `featureSectionHeaderVariants` | Reusable section heading block with `heading`, `subtitle`, `actions`, and `left`/`center` alignment. |
| FeatureChip | `FeatureChip`, `featureChipVariants` | Button-style chip/filter with `default` and `active` variants. |
| HorizontalScroller | `HorizontalScroller`, `HorizontalScrollerTrack`, `HorizontalScrollerItem`, `horizontalScrollerTrackVariants` | Horizontal scroll container with track and item primitives supporting snap modes (`none`, `mandatory`, `proximity`). |
| BeverageHeroFeature | `BeverageHeroFeature`, `beverageHeroFeatureVariants` | Hero composition with eyebrow, heading, description, two actions, and background variants. |
| ProductSideScrollFeature | `ProductSideScrollFeature`, `ProductSideScrollItem` | Product carousel feature with optional category filters, product cards, and view-details callback. |
| ContactUsFeature | `ContactUsFeature` | Contact section composition combining section heading, card, and `ContactForm` with submit callbacks. |

### Hooks and Utilities

| Export | Description |
| --- | --- |
| `useDisclosure(defaultOpen?)` | Manage open/close state and return `{ isOpen, open, close, toggle, onOpenChange }`. Useful for modals, drawers, and dropdowns. |
| `useMediaQuery(query)` | Subscribe to a CSS media query and return whether it currently matches. |
| `cn(...inputs)` | Merge conditional class names with `clsx` and deduplicate Tailwind utilities with `tailwind-merge`. |

## Package Outputs

- `dist/index.js` - ESM bundle
- `dist/index.cjs` - CommonJS bundle
- `dist/index.d.ts` - Type declarations
- `dist/index.css` - Tailwind CSS v4 stylesheet and design tokens, exported as `@wtasnorg/ui/styles.css`

## Project Structure

```text
src/packages/ui/src/
  primitives/   Styled base building blocks
  components/   Radix UI component wrappers
  forms/        Form primitives, ContactForm, and validation
  layouts/      Page-level sections and navigation layouts
  features/     Composed feature sections and scroller helpers
  hooks/        Reusable React hooks
  utils/        Class name helpers
  guides/       Storybook MDX guides (getting started, Tailwind, theming, accessibility, SSR/RSC, migration)
  styles/       Tailwind v4 theme tokens and animations
  component-meta.json  Status, descriptions, and usage examples for public modules
src/apps/showcase/  Interactive Vite showcase application
docs/               Generated Markdown component docs consumed by the showcase
performance/        Performance budgets (budgets.json) and committed baseline (baseline.json)
performance-report/ Generated performance reports (gitignored: latest.json, report.md)
scripts/            TypeScript-AST docs generation, story coverage, Storybook preview, and scripts/perf/ performance tooling
tests/unit/         Vitest unit tests
tests/e2e/          Playwright browser tests, page objects, and fixtures
.storybook/         Storybook configuration (main.ts, preview.ts)
```

## Development

```bash
npm install
npm run typecheck
npm run test
npm run build
```

Available scripts:

- `npm run dev` - start the Vite showcase app
- `npm run storybook` - start Storybook on port 6006
- `npm run build-storybook` - build a static Storybook into `storybook-static/`
- `npm run storybook:build` - alias for `npm run build-storybook`
- `npm run storybook:preview` - serve the built `storybook-static/` output on port 6006
- `npm run build` - build the package, generate docs, and build the showcase into `io/`
- `npm run build:lib` - build the package ESM/CJS/types/styles output with tsup only
- `npm run build:docs` - regenerate `docs/*.md` from the TypeScript public API and component metadata
- `npm run check:stories` - verify story and status metadata coverage for every exported component, hook, and utility
- `npm run build:showcase` - build the showcase app only
- `npm run typecheck` - run TypeScript type checking for the library and Storybook stories
- `npm run typecheck:lib` - type-check the library source only
- `npm run typecheck:storybook` - type-check Storybook configuration and stories
- `npm run test` - run the full Vitest suite
- `npm run test:unit` - run unit tests
- `npm run test:unit:watch` - run unit tests in watch mode
- `npm run test:coverage` - run unit tests with a V8 coverage report and thresholds
- `npm run test:e2e` - build Storybook and run Playwright browser tests
- `npm run test:e2e:ui` - open the Playwright UI mode for browser tests
- `npm run perf:test` - build everything and run bundle, microbenchmark, and Playwright browser performance checks
- `npm run perf:test:node` - build the package/showcase and run the Node-only performance checks without Playwright or Storybook
- `npm run perf:report` - render `performance-report/report.md` from the latest JSON performance report
- `npm run perf:baseline` - refresh the committed `performance/baseline.json` baseline
- `npm run deploy` - build and publish the showcase to GitHub Pages

The documentation generator uses the TypeScript compiler API to enumerate every public export, reads status, descriptions, and examples from `src/packages/ui/src/component-meta.json`, and writes one Markdown file per public module into `docs/`. The showcase continues to import the existing `Button`, `Input`, `Tabs`, `Dialog`, and `Accordion` docs, while all public components, hooks, and utilities now have generated docs. Storybook stories and MDX guides under `src/packages/ui/src/guides/` provide the interactive source of truth for component examples and long-form documentation.

## Performance

Performance budgets, benchmarks, and reporting run locally alongside the existing test suite. The full suite builds the package, showcase, and Storybook, then verifies:

- Raw, gzip, and brotli sizes for `dist/index.js`, `dist/index.cjs`, `dist/index.css`, and the showcase JS/CSS assets against `performance/budgets.json`.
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

- Browse component categories in the sidebar: `Primitives`, `Forms`, `Components`, `Layouts`, `Features`, `Hooks`, `Utilities`, and `Guides`.
- Use **Controls** to change props without editing code.
- Open the **Docs** tab for generated prop tables and usage examples. Autodocs is enabled globally in `.storybook/preview.ts`.
- Read the six MDX guides under `Guides`: getting started, Tailwind setup, theming and tokens, accessibility, SSR and RSC, and migration.
- Use the **Accessibility** panel from `@storybook/addon-a11y` to catch contrast, labeling, and ARIA issues.
- Use the viewport toolbar to inspect responsive layouts. `ResponsiveWrapper` also has an interactive preview story.
- Stories with `play` functions exercise real interactions such as opening dialogs, switching tabs, expanding accordions, submitting forms, and hovering tooltips.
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
- Dark-mode and RTL stories are intentionally deferred until Phase 4 adds theming and direction support.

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

## License

MIT
