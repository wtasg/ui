# Storybook

This directory contains the local Storybook workbench for `@wtasnorg/ui`.

## Commands

```bash
npm run storybook          # start the dev server on http://localhost:6006
npm run build-storybook    # build the static site into storybook-static/
npm run storybook:build    # alias for build-storybook
npm run storybook:preview  # serve the built storybook-static/ output
npm run typecheck:storybook
```

Use a different dev port with `npx storybook dev -p 6007`.
Use a different preview port with `PORT=7007 npm run storybook:preview`.

## Configuration

- `main.ts` discovers stories, registers addons, serves `imgs/` at the root, and adds the Tailwind Vite plugin plus the `@repo/ui` alias.
- `preview.ts` imports `src/packages/ui/src/styles/globals.css` and enables autodocs globally.
- `tsconfig.storybook.json` type-checks this directory and the co-located `*.stories.tsx` files.

## Adding stories

1. Create `Component.stories.tsx` next to the component under `src/packages/ui/src/`.
2. Use `satisfies Meta<typeof Component>` and a `Category/Component` title.
3. Add `args` and `argTypes` for controls.
4. Add `render` functions for multi-variant showcases.
5. Import components from `@repo/ui`; do not import the global stylesheet in a story.
6. Run `npm run typecheck:storybook` and `npm run build-storybook`.

```tsx
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "@repo/ui";

const meta = {
    title: "Primitives/Badge",
    component: Badge,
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

See the main [README](../README.md#storybook) for the full guide.
