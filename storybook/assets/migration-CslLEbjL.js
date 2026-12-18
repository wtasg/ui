import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,a as n,j as r,o as i}from"./blocks-hhBq-1fw.js";import{t as a}from"./jsx-runtime-tLXMZmm6.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...r(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Guides/Migration`}),`
`,(0,c.jsx)(t.h1,{id:`migration-guide`,children:`Migration guide`}),`
`,(0,c.jsxs)(t.p,{children:[`This guide covers compatibility details for applications upgrading to the current `,(0,c.jsx)(t.code,{children:`@wtasnorg/ui`}),` API and for teams adopting Storybook as the source of truth for examples.`]}),`
`,(0,c.jsx)(t.h2,{id:`button-api`,children:`Button API`}),`
`,(0,c.jsxs)(t.p,{children:[`The preferred Button props are `,(0,c.jsx)(t.code,{children:`priority`}),`, `,(0,c.jsx)(t.code,{children:`shape`}),`, and `,(0,c.jsx)(t.code,{children:`size`}),`. Legacy `,(0,c.jsx)(t.code,{children:`variant`}),` and `,(0,c.jsx)(t.code,{children:`radius`}),` values remain supported as deprecated aliases for now, but new code should use the preferred names. Both legacy props are marked `,(0,c.jsx)(t.code,{children:`@deprecated`}),` in TypeScript so editors highlight them, and they are scheduled for removal in a future major release.`]}),`
`,(0,c.jsxs)(t.p,{children:[`| Legacy prop | Legacy value       | Preferred prop | Preferred value      |
| ----------- | ------------------ | -------------- | -------------------- |
| `,(0,c.jsx)(t.code,{children:`variant`}),`   | `,(0,c.jsx)(t.code,{children:`default`}),`          | `,(0,c.jsx)(t.code,{children:`priority`}),`     | `,(0,c.jsx)(t.code,{children:`primary`}),`            |
| `,(0,c.jsx)(t.code,{children:`variant`}),`   | `,(0,c.jsx)(t.code,{children:`destructive`}),`      | `,(0,c.jsx)(t.code,{children:`priority`}),`     | `,(0,c.jsx)(t.code,{children:`danger`}),`             |
| `,(0,c.jsx)(t.code,{children:`variant`}),`   | `,(0,c.jsx)(t.code,{children:`outline`}),`          | `,(0,c.jsx)(t.code,{children:`priority`}),`     | `,(0,c.jsx)(t.code,{children:`tertiary`}),`           |
| `,(0,c.jsx)(t.code,{children:`variant`}),`   | `,(0,c.jsx)(t.code,{children:`minimal`}),`          | `,(0,c.jsx)(t.code,{children:`priority`}),`     | `,(0,c.jsx)(t.code,{children:`secondary`}),`          |
| `,(0,c.jsx)(t.code,{children:`variant`}),`   | `,(0,c.jsx)(t.code,{children:`gradient`}),`         | `,(0,c.jsx)(t.code,{children:`priority`}),`     | `,(0,c.jsx)(t.code,{children:`primary`}),`            |
| `,(0,c.jsx)(t.code,{children:`variant`}),`   | `,(0,c.jsx)(t.code,{children:`elevated`}),`         | `,(0,c.jsx)(t.code,{children:`priority`}),`     | `,(0,c.jsx)(t.code,{children:`primary`}),`            |
| `,(0,c.jsx)(t.code,{children:`variant`}),`   | `,(0,c.jsx)(t.code,{children:`glass`}),`            | `,(0,c.jsx)(t.code,{children:`priority`}),`     | `,(0,c.jsx)(t.code,{children:`secondary`}),`          |
| `,(0,c.jsx)(t.code,{children:`radius`}),`    | `,(0,c.jsx)(t.code,{children:`default`}),` or `,(0,c.jsx)(t.code,{children:`px4`}),` | `,(0,c.jsx)(t.code,{children:`shape`}),`        | `,(0,c.jsx)(t.code,{children:`rectangle`}),`          |
| `,(0,c.jsx)(t.code,{children:`radius`}),`    | `,(0,c.jsx)(t.code,{children:`percent4`}),`         | `,(0,c.jsx)(t.code,{children:`shape`}),`        | `,(0,c.jsx)(t.code,{children:`squircle`}),`           |
| `,(0,c.jsx)(t.code,{children:`radius`}),`    | `,(0,c.jsx)(t.code,{children:`full`}),`             | `,(0,c.jsx)(t.code,{children:`shape`}),`        | `,(0,c.jsx)(t.code,{children:`round`}),`              |
| `,(0,c.jsx)(t.code,{children:`size`}),`      | `,(0,c.jsx)(t.code,{children:`default`}),`          | `,(0,c.jsx)(t.code,{children:`size`}),`         | `,(0,c.jsx)(t.code,{children:`md`}),`                 |
| `,(0,c.jsx)(t.code,{children:`size`}),`      | `,(0,c.jsx)(t.code,{children:`icon`}),`             | `,(0,c.jsx)(t.code,{children:`shape`}),`        | `,(0,c.jsx)(t.code,{children:`circle`}),` or `,(0,c.jsx)(t.code,{children:`square`}),` |`]}),`
`,(0,c.jsx)(t.p,{children:`Before:`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`<Button variant="destructive" radius="full" size="default">
    Delete
</Button>
`})}),`
`,(0,c.jsx)(t.p,{children:`After:`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`<Button priority="danger" shape="round" size="md">
    Delete
</Button>
`})}),`
`,(0,c.jsx)(t.h3,{id:`automated-codemod`,children:`Automated codemod`}),`
`,(0,c.jsxs)(t.p,{children:[`Use the bundled codemod to rewrite JSX `,(0,c.jsx)(t.code,{children:`variant`}),` and `,(0,c.jsx)(t.code,{children:`radius`}),` attributes on `,(0,c.jsx)(t.code,{children:`Button`}),`, `,(0,c.jsx)(t.code,{children:`ButtonLink`}),`, and `,(0,c.jsx)(t.code,{children:`IconButton`}),` elements:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-bash`,children:`npm run codemod:button -- path/to/Component.tsx path/to/Other.tsx
`})}),`
`,(0,c.jsxs)(t.p,{children:[`The codemod maps legacy values to `,(0,c.jsx)(t.code,{children:`priority`}),`/`,(0,c.jsx)(t.code,{children:`shape`}),`, preserves existing `,(0,c.jsx)(t.code,{children:`priority`}),`/`,(0,c.jsx)(t.code,{children:`shape`}),` props when both are present, and leaves dynamic expressions or non-button elements untouched. Review the diff and run `,(0,c.jsx)(t.code,{children:`npm run typecheck`}),` and tests after applying it.`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`ButtonLink`}),` is a convenience wrapper that requires `,(0,c.jsx)(t.code,{children:`href`}),`, while `,(0,c.jsx)(t.code,{children:`IconButton`}),` defaults to a circular shape and expects `,(0,c.jsx)(t.code,{children:`ariaLabel`}),` for icon-only controls. `,(0,c.jsx)(t.code,{children:`ButtonGroup`}),` renders a grouped row with consistent rounding and divider overlap.`]}),`
`,(0,c.jsx)(t.h2,{id:`disabled-anchor-buttons`,children:`Disabled anchor buttons`}),`
`,(0,c.jsxs)(t.p,{children:[`Anchor-mode buttons (`,(0,c.jsx)(t.code,{children:`<Button href="...">`}),`) now preserve their `,(0,c.jsx)(t.code,{children:`href`}),` and expose `,(0,c.jsx)(t.code,{children:`aria-disabled="true"`}),` when disabled while blocking click, auxiliary click, and Enter/Space activation. If you previously relied on removing `,(0,c.jsx)(t.code,{children:`href`}),`, update tests or styles to target `,(0,c.jsx)(t.code,{children:`aria-disabled`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`contactform-and-form-integrations`,children:`ContactForm and form integrations`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`ContactForm`}),` now generates unique field IDs per form instance (or uses the new `,(0,c.jsx)(t.code,{children:`idPrefix`}),` prop) so multiple forms can render on one page without duplicate IDs. `,(0,c.jsx)(t.code,{children:`aria-describedby`}),` relationships point to the generated hint and error IDs. If your tests asserted hard-coded `,(0,c.jsx)(t.code,{children:`contact-*`}),` IDs, query by label or pass `,(0,c.jsx)(t.code,{children:`idPrefix="contact"`}),` to keep the old prefix.`]}),`
`,(0,c.jsxs)(t.p,{children:[`Form errors in `,(0,c.jsx)(t.code,{children:`FormError`}),` render with `,(0,c.jsx)(t.code,{children:`role="alert"`}),` and `,(0,c.jsx)(t.code,{children:`aria-live="polite"`}),`. `,(0,c.jsx)(t.code,{children:`ContactForm`}),` also accepts an async `,(0,c.jsx)(t.code,{children:`validate`}),` callback that runs after built-in validation and can return field-level errors before submission.`]}),`
`,(0,c.jsx)(t.p,{children:`React Hook Form and Zod adapters are available from the package root:`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`import { contactFormZodSchema, useFormAdapter } from "@wtasnorg/ui";

export function Form() {
    const form = useFormAdapter({ schema: contactFormZodSchema });
    return <form onSubmit={form.handleSubmit(console.log)} />;
}
`})}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`validateContactFormWithZod`}),` provides an async validation helper, `,(0,c.jsx)(t.code,{children:`createZodResolver`}),` builds a resolver for any Zod schema, and `,(0,c.jsx)(t.code,{children:`useFormAdapter`}),` wires an optional schema into `,(0,c.jsx)(t.code,{children:`useForm`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`theming-and-direction`,children:`Theming and direction`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`ThemeProvider`}),`, `,(0,c.jsx)(t.code,{children:`useTheme`}),`, semantic color tokens, high-contrast scopes, and RTL logical utilities are now stable. Wrap application roots in `,(0,c.jsx)(t.code,{children:`ThemeProvider`}),` to enable `,(0,c.jsx)(t.code,{children:`data-theme`}),`, `,(0,c.jsx)(t.code,{children:`data-contrast`}),`, and `,(0,c.jsx)(t.code,{children:`dir`}),` switching. Components now use logical spacing and alignment utilities (`,(0,c.jsx)(t.code,{children:`ps-*`}),`, `,(0,c.jsx)(t.code,{children:`pe-*`}),`, `,(0,c.jsx)(t.code,{children:`ms-*`}),`, `,(0,c.jsx)(t.code,{children:`me-*`}),`, `,(0,c.jsx)(t.code,{children:`start-*`}),`, `,(0,c.jsx)(t.code,{children:`end-*`}),`, `,(0,c.jsx)(t.code,{children:`text-start`}),`, `,(0,c.jsx)(t.code,{children:`text-end`}),`), so custom snapshots or tests that asserted physical classes such as `,(0,c.jsx)(t.code,{children:`pl-8`}),` may need updates.`]}),`
`,(0,c.jsx)(t.h2,{id:`icon-strategy`,children:`Icon strategy`}),`
`,(0,c.jsxs)(t.p,{children:[`Use the `,(0,c.jsx)(t.code,{children:`Icon`}),` wrapper with `,(0,c.jsx)(t.code,{children:`lucide-react`}),` icons:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`import { Icon } from "@wtasnorg/ui";
import { Check } from "lucide-react";

export function SavedBadge() {
    return <Icon icon={Check} label="Saved" />;
}
`})}),`
`,(0,c.jsxs)(t.p,{children:[`Icons are decorative (`,(0,c.jsx)(t.code,{children:`aria-hidden="true"`}),`) by default. Pass `,(0,c.jsx)(t.code,{children:`label`}),` when the icon conveys meaning without adjacent text; the wrapper renders `,(0,c.jsx)(t.code,{children:`role="img"`}),` with the accessible label.`]}),`
`,(0,c.jsx)(t.h2,{id:`storybook-and-documentation-pipeline`,children:`Storybook and documentation pipeline`}),`
`,(0,c.jsxs)(t.p,{children:[`The documentation pipeline uses the TypeScript compiler API to enumerate public exports and reads status, descriptions, and examples from `,(0,c.jsx)(t.code,{children:`src/packages/ui/src/component-meta.json`}),`. The generated Markdown files in `,(0,c.jsx)(t.code,{children:`docs/`}),` cover every public module while keeping the existing filenames consumed by the showcase.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Component examples and long-form guides live in Storybook under `,(0,c.jsx)(t.code,{children:`src/packages/ui/src/**/*.stories.tsx`}),` and `,(0,c.jsx)(t.code,{children:`src/packages/ui/src/guides/*.mdx`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Add `,(0,c.jsx)(t.code,{children:`parameters.status`}),` to every story using `,(0,c.jsx)(t.code,{children:`componentMeta.status.<Module>`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Run `,(0,c.jsx)(t.code,{children:`npm run check:stories`}),` to verify that every exported component, hook, and utility is covered by a story file.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Run `,(0,c.jsx)(t.code,{children:`npm run build:docs`}),` to regenerate `,(0,c.jsx)(t.code,{children:`docs/*.md`}),` and `,(0,c.jsx)(t.code,{children:`docs/catalog.json`}),` after changing public exports or component metadata.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Dark-mode, high-contrast, and RTL stories are part of the theming story coverage, and interactive components include `,(0,c.jsx)(t.code,{children:`"use client"`}),` boundaries for React Server Components. See the SSR and RSC guide for details.`]})]})}function s(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=a(),t(),i()})))()}l();export{s as default};