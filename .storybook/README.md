# Storybook

This directory contains the local Storybook workbench for `@wtasnorg/ui`.

## Commands

```bash
npm run storybook          # start the dev server on http://localhost:6006
npm run build-storybook    # build the static site into storybook-static/
npm run storybook:build    # alias for build-storybook
npm run storybook:preview  # serve the built storybook-static/ output
npm run typecheck:storybook
npm run check:stories      # verify exported components, hooks, and utilities have stories
npm run test:storybook     # run story play interactions in Chromium via Vitest browser mode
npm run test:e2e           # run Playwright behavior, a11y, and visual tests
```

Use a different dev port with `npx storybook dev -p 6007`.
Use a different preview port with `PORT=7007 npm run storybook:preview`.

## Configuration

- `main.ts` discovers stories, guides (`*.mdx`), registers `@storybook/addon-docs` with `remark-gfm` for MDX tables plus `@storybook/addon-a11y` and `@storybook/addon-vitest`, serves `imgs/` at the root, and adds the Tailwind Vite plugin plus the `@repo/ui` alias.
- `preview.ts` imports `preview.css` (which loads the shared `globals.css` tokens and Storybook-only `@source` scanning) and enables autodocs globally.
- `../vitest.storybook.config.ts` runs story `play` functions in Chromium through `@vitest/browser-playwright` and `npm run test:storybook`.
- `tsconfig.storybook.json` type-checks this directory, the Vitest Storybook config, and the co-located `*.stories.tsx` files.
- `src/packages/ui/src/component-meta.json` is the metadata source for module status (`stable`, `experimental`, `deprecated`), descriptions, and usage examples. Story metas expose the status as `parameters.status`.

## Guides

Long-form guides live in `src/packages/ui/src/guides/*.mdx` and appear under the `Guides` sidebar group. Each file declares its title with `<Meta title="Guides/..." />` from `@storybook/addon-docs/blocks`.

## Adding stories

1. Create `Component.stories.tsx` next to the component under `src/packages/ui/src/`.
2. Use `satisfies Meta<typeof Component>` and a `Category/Component` title.
3. Add `parameters.status` from `component-meta.json`.
4. Add `subcomponents` for compound component exports.
5. Add `args` and `argTypes` for controls.
6. Add `render` functions for multi-variant showcases and `play` functions for interactions.
7. Import components from `@repo/ui`; do not import the global stylesheet in a story.
8. Run `npm run typecheck:storybook`, `npm run check:stories`, and `npm run build-storybook`.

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
    args: { children: "Badge" },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
```

## Updating addons

Install the addon and add its package name to the `addons` array in `main.ts`:

```bash
npm install --save-dev @storybook/addon-<name>
```

Keep addon versions aligned with the `storybook` version in `package.json`.

## Upgrading Storybook

```bash
npx storybook@latest upgrade
npm install
npx storybook doctor
npm run typecheck
npm run build-storybook
npm test
```

Review changes to this directory, `package.json`, and story files before committing.

See [STORYBOOK.md](../STORYBOOK.md) for the full guide.

## Deployed docs

`npm run deploy` builds the package, generated docs, showcase, and Storybook, copies the static Storybook output to `io/storybook/`, and publishes `io/` to GitHub Pages. [COMPONENTS.md](../COMPONENTS.md) links and the Vite showcase point to the deployed Storybook docs pages under `/ui/storybook/`; during local development use `http://localhost:6006/` with the same `?path=/docs/<id>` paths.
