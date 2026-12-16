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
- **Storybook workbench** - isolated stories with autodocs, controls, and accessibility checks for every component category.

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
  styles/       Tailwind v4 theme tokens and animations
src/apps/showcase/  Interactive Vite showcase application
docs/               Markdown component docs consumed by the showcase
scripts/            Documentation generation script
tests/unit/         Vitest unit tests
.storybook/         Storybook configuration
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
- `npm run build` - build the package, generate docs, and build the showcase into `io/`
- `npm run build:docs` - regenerate `docs/*.md` from component JSDoc
- `npm run build:showcase` - build the showcase app only
- `npm run typecheck` - run TypeScript type checking for the library and Storybook stories
- `npm run typecheck:lib` - type-check the library source only
- `npm run typecheck:storybook` - type-check Storybook configuration and stories
- `npm run test` - run the full Vitest suite
- `npm run test:unit` - run unit tests
- `npm run test:unit:watch` - run unit tests in watch mode
- `npm run test:coverage` - run unit tests with a V8 coverage report and thresholds
- `npm run deploy` - build and publish the showcase to GitHub Pages

The documentation generator currently covers `Button`, `Input`, `Tabs`, `Dialog`, and `Accordion`, writing Markdown docs into `docs/` that the showcase imports and renders alongside live component examples.

Storybook provides an isolated component workbench with autodocs, controls, and accessibility checks. Stories live next to their components as `*.stories.tsx` and cover primitives, form controls, Radix wrappers, layouts, and feature compositions. Run `npm run storybook` and open http://localhost:6006.

## License

MIT
