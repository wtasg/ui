import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,a,j as r,o}from"./blocks-DPnGXXjX.js";import{t as e}from"./jsx-runtime-CKGfaFLx.js";function i(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...r(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`Guides/Migration`}),`
`,c.jsx(t.h1,{id:`migration-guide`,children:`Migration guide`}),`
`,c.jsxs(t.p,{children:[`This guide covers compatibility details for applications upgrading to the current `,c.jsx(t.code,{children:`@wtasnorg/ui`}),` API and for teams adopting Storybook as the source of truth for examples.`]}),`
`,c.jsx(t.h2,{id:`button-api`,children:`Button API`}),`
`,c.jsxs(t.p,{children:[`The preferred Button props are `,c.jsx(t.code,{children:`priority`}),`, `,c.jsx(t.code,{children:`shape`}),`, and `,c.jsx(t.code,{children:`size`}),`. Legacy `,c.jsx(t.code,{children:`variant`}),` and `,c.jsx(t.code,{children:`radius`}),` values remain supported as deprecated aliases for now, but new code should use the preferred names. Both legacy props are marked `,c.jsx(t.code,{children:`@deprecated`}),` in TypeScript so editors highlight them, and they are scheduled for removal in a future major release.`]}),`
`,c.jsxs(t.table,{children:[c.jsx(t.thead,{children:c.jsxs(t.tr,{children:[c.jsx(t.th,{children:`Legacy prop`}),c.jsx(t.th,{children:`Legacy value`}),c.jsx(t.th,{children:`Preferred prop`}),c.jsx(t.th,{children:`Preferred value`})]})}),c.jsxs(t.tbody,{children:[c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`variant`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`default`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`priority`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`primary`})})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`variant`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`destructive`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`priority`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`danger`})})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`variant`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`outline`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`priority`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`tertiary`})})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`variant`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`minimal`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`priority`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`secondary`})})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`variant`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`gradient`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`priority`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`primary`})})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`variant`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`elevated`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`priority`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`primary`})})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`variant`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`glass`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`priority`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`secondary`})})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`radius`})}),c.jsxs(t.td,{children:[c.jsx(t.code,{children:`default`}),` or `,c.jsx(t.code,{children:`px4`})]}),c.jsx(t.td,{children:c.jsx(t.code,{children:`shape`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`rectangle`})})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`radius`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`percent4`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`shape`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`squircle`})})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`radius`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`full`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`shape`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`round`})})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`size`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`default`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`size`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`md`})})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`size`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`icon`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`shape`})}),c.jsxs(t.td,{children:[c.jsx(t.code,{children:`circle`}),` or `,c.jsx(t.code,{children:`square`})]})]})]})]}),`
`,c.jsx(t.p,{children:`Before:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`<Button variant="destructive" radius="full" size="default">
    Delete
</Button>
`})}),`
`,c.jsx(t.p,{children:`After:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`<Button priority="danger" shape="round" size="md">
    Delete
</Button>
`})}),`
`,c.jsx(t.h3,{id:`automated-codemod`,children:`Automated codemod`}),`
`,c.jsxs(t.p,{children:[`Use the bundled codemod to rewrite JSX `,c.jsx(t.code,{children:`variant`}),` and `,c.jsx(t.code,{children:`radius`}),` attributes on `,c.jsx(t.code,{children:`Button`}),`, `,c.jsx(t.code,{children:`ButtonLink`}),`, and `,c.jsx(t.code,{children:`IconButton`}),` elements:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm run codemod:button -- path/to/Component.tsx path/to/Other.tsx
`})}),`
`,c.jsxs(t.p,{children:[`The codemod maps legacy values to `,c.jsx(t.code,{children:`priority`}),`/`,c.jsx(t.code,{children:`shape`}),`, preserves existing `,c.jsx(t.code,{children:`priority`}),`/`,c.jsx(t.code,{children:`shape`}),` props when both are present, and leaves dynamic expressions or non-button elements untouched. Review the diff and run `,c.jsx(t.code,{children:`npm run typecheck`}),` and tests after applying it.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ButtonLink`}),` is a convenience wrapper that requires `,c.jsx(t.code,{children:`href`}),`, while `,c.jsx(t.code,{children:`IconButton`}),` defaults to a circular shape and expects `,c.jsx(t.code,{children:`ariaLabel`}),` for icon-only controls. `,c.jsx(t.code,{children:`ButtonGroup`}),` renders a grouped row with consistent rounding and divider overlap.`]}),`
`,c.jsx(t.h2,{id:`disabled-anchor-buttons`,children:`Disabled anchor buttons`}),`
`,c.jsxs(t.p,{children:[`Anchor-mode buttons (`,c.jsx(t.code,{children:`<Button href="...">`}),`) now preserve their `,c.jsx(t.code,{children:`href`}),` and expose `,c.jsx(t.code,{children:`aria-disabled="true"`}),` when disabled while blocking click, auxiliary click, and Enter/Space activation. If you previously relied on removing `,c.jsx(t.code,{children:`href`}),`, update tests or styles to target `,c.jsx(t.code,{children:`aria-disabled`}),`.`]}),`
`,c.jsx(t.h2,{id:`contactform-and-form-integrations`,children:`ContactForm and form integrations`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ContactForm`}),` now generates unique field IDs per form instance (or uses the new `,c.jsx(t.code,{children:`idPrefix`}),` prop) so multiple forms can render on one page without duplicate IDs. `,c.jsx(t.code,{children:`aria-describedby`}),` relationships point to the generated hint and error IDs. If your tests asserted hard-coded `,c.jsx(t.code,{children:`contact-*`}),` IDs, query by label or pass `,c.jsx(t.code,{children:`idPrefix="contact"`}),` to keep the old prefix.`]}),`
`,c.jsxs(t.p,{children:[`Form errors in `,c.jsx(t.code,{children:`FormError`}),` render with `,c.jsx(t.code,{children:`role="alert"`}),` and `,c.jsx(t.code,{children:`aria-live="polite"`}),`. `,c.jsx(t.code,{children:`ContactForm`}),` also accepts an async `,c.jsx(t.code,{children:`validate`}),` callback that runs after built-in validation and can return field-level errors before submission.`]}),`
`,c.jsx(t.p,{children:`React Hook Form and Zod adapters are available from the package root:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`"use client";

import { useEffect, useState } from "react";
import {
    createContactFormZodSchema,
    useFormAdapter,
    type ContactFormData,
    type SchemaLike,
} from "@wtasnorg/ui";

export function Form() {
    const [schema, setSchema] = useState<SchemaLike<ContactFormData> | null>(null);

    useEffect(() => {
        let active = true;
        void createContactFormZodSchema().then((createdSchema) => {
            if (active) {
                setSchema(createdSchema);
            }
        });
        return () => {
            active = false;
        };
    }, []);

    const form = useFormAdapter<ContactFormData>({ schema: schema ?? undefined });
    return <form onSubmit={form.handleSubmit(console.log)} />;
}
`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`createContactFormZodSchema`}),` loads Zod lazily so schema creation does not run at module scope, `,c.jsx(t.code,{children:`validateContactFormWithZod`}),` provides an async validation helper, `,c.jsx(t.code,{children:`createZodResolver`}),` builds a resolver for any Zod-compatible schema, and `,c.jsx(t.code,{children:`useFormAdapter`}),` wires an optional schema into `,c.jsx(t.code,{children:`useForm`}),`. `,c.jsx(t.code,{children:`zod`}),` is an optional peer dependency; install it when using the schema creation or async validation helpers. Component imports can use the root barrel or per-component subpaths such as `,c.jsx(t.code,{children:`@wtasnorg/ui/forms/form.integrations`}),`.`]}),`
`,c.jsx(t.h2,{id:`theming-and-direction`,children:`Theming and direction`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ThemeProvider`}),`, `,c.jsx(t.code,{children:`useTheme`}),`, semantic color tokens, high-contrast scopes, and RTL logical utilities are now stable. Wrap application roots in `,c.jsx(t.code,{children:`ThemeProvider`}),` to enable `,c.jsx(t.code,{children:`data-theme`}),`, `,c.jsx(t.code,{children:`data-contrast`}),`, and `,c.jsx(t.code,{children:`dir`}),` switching. Components now use logical spacing and alignment utilities (`,c.jsx(t.code,{children:`ps-*`}),`, `,c.jsx(t.code,{children:`pe-*`}),`, `,c.jsx(t.code,{children:`ms-*`}),`, `,c.jsx(t.code,{children:`me-*`}),`, `,c.jsx(t.code,{children:`start-*`}),`, `,c.jsx(t.code,{children:`end-*`}),`, `,c.jsx(t.code,{children:`text-start`}),`, `,c.jsx(t.code,{children:`text-end`}),`), so custom snapshots or tests that asserted physical classes such as `,c.jsx(t.code,{children:`pl-8`}),` may need updates.`]}),`
`,c.jsx(t.h2,{id:`icon-strategy`,children:`Icon strategy`}),`
`,c.jsxs(t.p,{children:[`Use the `,c.jsx(t.code,{children:`Icon`}),` wrapper with `,c.jsx(t.code,{children:`lucide-react`}),` icons:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`import { Icon } from "@wtasnorg/ui";
import { Check } from "lucide-react";

export function SavedBadge() {
    return <Icon icon={Check} label="Saved" />;
}
`})}),`
`,c.jsxs(t.p,{children:[`Icons are decorative (`,c.jsx(t.code,{children:`aria-hidden="true"`}),`) by default. Pass `,c.jsx(t.code,{children:`label`}),` when the icon conveys meaning without adjacent text; the wrapper renders `,c.jsx(t.code,{children:`role="img"`}),` with the accessible label.`]}),`
`,c.jsx(t.h2,{id:`storybook-and-documentation-pipeline`,children:`Storybook and documentation pipeline`}),`
`,c.jsxs(t.p,{children:[`The documentation pipeline uses the TypeScript compiler API to enumerate public exports and reads status, descriptions, and examples from `,c.jsx(t.code,{children:`src/packages/ui/src/component-meta.json`}),`. The generated Markdown files in `,c.jsx(t.code,{children:`docs/`}),` cover every public module while keeping the existing filenames consumed by the showcase.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Component examples and long-form guides live in Storybook under `,c.jsx(t.code,{children:`src/packages/ui/src/**/*.stories.tsx`}),` and `,c.jsx(t.code,{children:`src/packages/ui/src/guides/*.mdx`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Add `,c.jsx(t.code,{children:`parameters.status`}),` to every story using `,c.jsx(t.code,{children:`componentMeta.status.<Module>`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Run `,c.jsx(t.code,{children:`npm run check:stories`}),` to verify that every exported component, hook, and utility is covered by a story file.`]}),`
`,c.jsxs(t.li,{children:[`Run `,c.jsx(t.code,{children:`npm run build:docs`}),` to regenerate `,c.jsx(t.code,{children:`docs/*.md`}),` and `,c.jsx(t.code,{children:`docs/catalog.json`}),` after changing public exports or component metadata.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Dark-mode, high-contrast, and RTL stories are part of the theming story coverage, and interactive components include `,c.jsx(t.code,{children:`"use client"`}),` boundaries for React Server Components. See the SSR and RSC guide for details.`]})]})}function s(n={}){let{wrapper:t}={...r(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(i,{...n})}):i(n)}var c;function l(){return(l=n((()=>{c=e(),t(),o()})))()}l();export{s as default};