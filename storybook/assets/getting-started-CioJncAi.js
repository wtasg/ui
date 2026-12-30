import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,a,j as r,o}from"./blocks-DPnGXXjX.js";import{t as e}from"./jsx-runtime-CKGfaFLx.js";function i(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...r(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`Guides/Getting started`}),`
`,c.jsx(t.h1,{id:`getting-started`,children:`Getting started`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@wtasnorg/ui`}),` is a React component library built with TypeScript, Tailwind CSS v4, and Radix UI. It ships styled primitives, accessible components, form controls and validation, page sections, hooks, and utilities from a single package root.`]}),`
`,c.jsx(t.h2,{id:`installation`,children:`Installation`}),`
`,c.jsx(t.p,{children:`Install the package and its peer dependencies:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm install @wtasnorg/ui react react-dom tailwindcss
`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`zod`}),` is an optional peer dependency and is only required when calling `,c.jsx(t.code,{children:`createContactFormZodSchema`}),` or `,c.jsx(t.code,{children:`validateContactFormWithZod`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm install zod
`})}),`
`,c.jsx(t.h2,{id:`compatibility`,children:`Compatibility`}),`
`,c.jsxs(t.table,{children:[c.jsx(t.thead,{children:c.jsxs(t.tr,{children:[c.jsx(t.th,{children:`Dependency`}),c.jsx(t.th,{children:`Supported`}),c.jsx(t.th,{children:`Notes`})]})}),c.jsxs(t.tbody,{children:[c.jsxs(t.tr,{children:[c.jsx(t.td,{children:`React and React DOM`}),c.jsxs(t.td,{children:[`18.2+ and 19.x (`,c.jsx(t.code,{children:`^18.2.0 || ^19.0.0`}),`)`]}),c.jsx(t.td,{children:`Peer dependencies; local development and tests use React 19.3.1.`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:`Tailwind CSS`}),c.jsxs(t.td,{children:[`4.x (`,c.jsx(t.code,{children:`^4.0.0`}),`)`]}),c.jsx(t.td,{children:`Tailwind v4 CSS-first tokens; Tailwind v3 is not supported.`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:`Node.js`}),c.jsx(t.td,{children:`22.22.2 or newer`}),c.jsx(t.td,{children:`Required for local build, documentation, Storybook, and test tooling.`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:`Zod`}),c.jsxs(t.td,{children:[`4.x (`,c.jsx(t.code,{children:`^4.0.0`}),`), optional`]}),c.jsx(t.td,{children:`Only needed for schema creation and async validation helpers.`})]})]})]}),`
`,c.jsx(t.h2,{id:`import-the-stylesheet`,children:`Import the stylesheet`}),`
`,c.jsx(t.p,{children:`Import the package stylesheet once from your application entry point:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import "@wtasnorg/ui/styles.css";
`})}),`
`,c.jsxs(t.p,{children:[`The stylesheet provides the Tailwind CSS v4 theme tokens and animations used by the components. See `,c.jsx(t.a,{href:`?path=/docs/guides-tailwind-setup--docs`,children:`Tailwind setup`}),` and `,c.jsx(t.a,{href:`?path=/docs/guides-theming-and-tokens--docs`,children:`Theming and tokens`}),` for integration details.`]}),`
`,c.jsx(t.h2,{id:`render-a-component`,children:`Render a component`}),`
`,c.jsx(t.p,{children:`Import components from the package root:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`import { Button, Card, CardContent, CardHeader, CardTitle } from "@wtasnorg/ui";

export function Example() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>UI Kit</CardTitle>
            </CardHeader>
            <CardContent>
                <Button priority="primary">Click me</Button>
            </CardContent>
        </Card>
    );
}
`})}),`
`,c.jsx(t.h2,{id:`package-entry-points`,children:`Package entry points`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`@wtasnorg/ui`}),` exports every public component, hook, utility, and TypeScript type and is tree-shakeable in modern ESM bundlers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`@wtasnorg/ui/<category>`}),` exports a category barrel such as `,c.jsx(t.code,{children:`@wtasnorg/ui/primitives`}),` or `,c.jsx(t.code,{children:`@wtasnorg/ui/forms`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`@wtasnorg/ui/<category>/<Module>`}),` exports one public module for minimal ESM and CommonJS imports, for example `,c.jsx(t.code,{children:`@wtasnorg/ui/primitives/Button`}),` or `,c.jsx(t.code,{children:`@wtasnorg/ui/forms/ContactForm`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`@wtasnorg/ui/styles.css`}),` exports the Tailwind CSS v4 stylesheet and design tokens.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`@wtasnorg/ui/package.json`}),` exports package metadata for tooling.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`import { Button } from "@wtasnorg/ui/primitives/Button";
import { ContactForm } from "@wtasnorg/ui/forms/ContactForm";
`})}),`
`,c.jsx(t.p,{children:`Root imports remain supported and are tree-shaken by modern ESM bundlers. Prefer per-component subpaths for minimal CommonJS or single-module ESM imports, or when a bundler does not tree-shake category barrels.`}),`
`,c.jsxs(t.p,{children:[`The build emits ESM (`,c.jsx(t.code,{children:`.js`}),`), CommonJS (`,c.jsx(t.code,{children:`.cjs`}),`), ESM types (`,c.jsx(t.code,{children:`.d.ts`}),`), CommonJS types (`,c.jsx(t.code,{children:`.d.cts`}),`), source maps, shared chunks, and `,c.jsx(t.code,{children:`dist/index.css`}),`. Emitted modules derived from a client-boundary source—the package entry, interactive component subpaths, hook subpaths and barrel, and shared chunks containing client code—start with a `,c.jsx(t.code,{children:`"use client"`}),` directive. Modules without a client-boundary source, such as `,c.jsx(t.code,{children:`utils/cn`}),`, `,c.jsx(t.code,{children:`forms/form.validation`}),`, and non-client category barrels, remain unmarked so server components can import framework-agnostic helpers like `,c.jsx(t.code,{children:`cn`}),` and `,c.jsx(t.code,{children:`validateContactForm`}),` directly; hooks and interactive components must still be used from client components. The Zod schema is created lazily when an integration helper is called, so component imports do not initialize or bundle Zod.`]}),`
`,c.jsx(t.h2,{id:`typescript`,children:`TypeScript`}),`
`,c.jsxs(t.p,{children:[`All props and public data types are exported from the package root, for example `,c.jsx(t.code,{children:`ButtonProps`}),`, `,c.jsx(t.code,{children:`CardProps`}),`, `,c.jsx(t.code,{children:`ContactFormData`}),`, and `,c.jsx(t.code,{children:`NavbarProps`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`import { Button, type ButtonProps } from "@wtasnorg/ui";

const priority: ButtonProps["priority"] = "primary";

export function SaveButton() {
    return <Button priority={priority}>Save changes</Button>;
}
`})}),`
`,c.jsx(t.h2,{id:`explore-the-workbench`,children:`Explore the workbench`}),`
`,c.jsx(t.p,{children:`Run Storybook locally to browse every component, its controls, accessibility checks, and interactive examples:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm run storybook
`})}),`
`,c.jsxs(t.p,{children:[`Storybook is the source of truth for component examples and guides. Component statuses (`,c.jsx(t.code,{children:`stable`}),`, `,c.jsx(t.code,{children:`experimental`}),`, and `,c.jsx(t.code,{children:`deprecated`}),`) live in `,c.jsx(t.code,{children:`component-meta.json`}),` and are attached to each story as `,c.jsx(t.code,{children:`parameters.status`}),`.`]}),`
`,c.jsx(t.h2,{id:`next-steps`,children:`Next steps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Read `,c.jsx(t.a,{href:`?path=/docs/guides-tailwind-setup--docs`,children:`Tailwind setup`}),` for Vite and PostCSS configuration.`]}),`
`,c.jsxs(t.li,{children:[`Read `,c.jsx(t.a,{href:`?path=/docs/guides-theming-and-tokens--docs`,children:`Theming and tokens`}),` to customize the primary and accent palettes.`]}),`
`,c.jsxs(t.li,{children:[`Read `,c.jsx(t.a,{href:`?path=/docs/guides-accessibility--docs`,children:`Accessibility`}),` for keyboard, labeling, and focus guidance.`]}),`
`,c.jsxs(t.li,{children:[`Read `,c.jsx(t.a,{href:`?path=/docs/guides-ssr-and-rsc--docs`,children:`SSR and RSC`}),` for server-rendered frameworks.`]}),`
`,c.jsxs(t.li,{children:[`Read `,c.jsx(t.a,{href:`?path=/docs/guides-migration--docs`,children:`Migration guide`}),` if you are upgrading from legacy button props.`]}),`
`]})]})}function s(n={}){let{wrapper:t}={...r(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(i,{...n})}):i(n)}var c;function l(){return(l=n((()=>{c=e(),t(),o()})))()}l();export{s as default};