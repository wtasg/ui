# Storybook

Storybook is the local component workbench for developing and reviewing components in isolation. It uses the same Vite, React, and Tailwind v4 setup as the showcase and loads the shared `globals.css` tokens.

## Run Storybook

```bash
npm install
npm run storybook
```

Open http://localhost:6006. Storybook watches stories, components, and styles, so changes appear immediately.

To use a different port:

```bash
npx storybook dev -p 6007
```

## Use Storybook

- Browse component categories in the sidebar: `Primitives`, `Forms`, `Components`, `Layouts`, `Features`, `Theming`, `Icons`, `Hooks`, `Utilities`, and `Guides`.
- Use **Controls** to change props without editing code.
- Open the **Docs** tab for generated prop tables and usage examples. Autodocs is enabled globally in `.storybook/preview.ts`.
- Read the MDX guides under `Guides`: getting started, Tailwind setup, theming and tokens (including dark, high-contrast, and RTL usage), accessibility, color palette, SSR and RSC, migration, panels & docking, and offering comparison.
- Use the **Accessibility** panel from `@storybook/addon-a11y` to catch contrast, labeling, and ARIA issues.
- Use the viewport toolbar to inspect responsive layouts. `ResponsiveWrapper` also has an interactive preview story.
- Stories with `play` functions exercise real interactions such as opening dialogs, switching tabs, expanding accordions, submitting forms, and hovering tooltips. Run them locally with `npm run test:storybook`.
- Story URLs can be shared directly, for example `http://localhost:6006/?path=/story/primitives-button--primary`.

## Add or update stories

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
- Do not import `globals.css` in stories. `.storybook/preview.css` imports it once and adds story scanning for Storybook only.
- Static assets from `imgs/` are served at the root by `staticDirs`; use `/sample.png` in stories.
- Run `npm run typecheck:storybook`, `npm run check:stories`, and `npm run build-storybook` after changing stories.
- Dark-mode, high-contrast, and RTL examples live in `Theming/ThemeProvider`; keep new overlay and direction-sensitive components covered in those contexts.

## Build and preview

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

## Interaction tests

Run every Storybook story with its `play` interactions in headless Chromium:

```bash
npm run test:storybook
```

This uses `vitest.storybook.config.ts` with `@storybook/addon-vitest`, `@vitest/browser`, and `@vitest/browser-playwright`. It is separate from the fast jsdom unit suite (`npm run test`) and the static Storybook Playwright suite (`npm run test:e2e`). Interaction failures identify the failing story and assertion; fix the component or story before merging.

## Update Storybook configuration

- `.storybook/main.ts` controls story discovery, addons, static assets, and the Vite/Tailwind setup. It configures `remark-gfm` for the MDX guides so GitHub-style Markdown tables render in Storybook.
- `.storybook/preview.ts` controls global parameters and decorators; `.storybook/preview.css` imports the shared library stylesheet and story source scanning.
- Add an addon by installing it and adding its package name to the `addons` array in `.storybook/main.ts`:

```bash
npm install --save-dev @storybook/addon-<name>
```

- Keep the `@repo/ui` alias in `viteFinal` if the import path changes.
- Run `npm run typecheck` and `npm run build-storybook` after configuration changes.

## Upgrade Storybook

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
