import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,a as n,j as r,o as i}from"./blocks-hhBq-1fw.js";import{t as a}from"./jsx-runtime-tLXMZmm6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...r(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Guides/Getting started`}),`
`,(0,c.jsx)(t.h1,{id:`getting-started`,children:`Getting started`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`@wtasnorg/ui`}),` is a React component library built with TypeScript, Tailwind CSS v4, and Radix UI. It ships styled primitives, accessible components, form controls and validation, page sections, hooks, and utilities from a single package root.`]}),`
`,(0,c.jsx)(t.h2,{id:`installation`,children:`Installation`}),`
`,(0,c.jsx)(t.p,{children:`Install the package and its peer dependencies:`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-bash`,children:`npm install @wtasnorg/ui react react-dom tailwindcss
`})}),`
`,(0,c.jsx)(t.h2,{id:`import-the-stylesheet`,children:`Import the stylesheet`}),`
`,(0,c.jsx)(t.p,{children:`Import the package stylesheet once from your application entry point:`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`import "@wtasnorg/ui/styles.css";
`})}),`
`,(0,c.jsxs)(t.p,{children:[`The stylesheet provides the Tailwind CSS v4 theme tokens and animations used by the components. See `,(0,c.jsx)(t.a,{href:`?path=/docs/guides-tailwind-setup--docs`,children:`Tailwind setup`}),` and `,(0,c.jsx)(t.a,{href:`?path=/docs/guides-theming-and-tokens--docs`,children:`Theming and tokens`}),` for integration details.`]}),`
`,(0,c.jsx)(t.h2,{id:`render-a-component`,children:`Render a component`}),`
`,(0,c.jsx)(t.p,{children:`Import components from the package root:`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`import { Button, Card, CardContent, CardHeader, CardTitle } from "@wtasnorg/ui";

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
`,(0,c.jsx)(t.h2,{id:`package-entry-points`,children:`Package entry points`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`@wtasnorg/ui`}),` exports every public component, hook, utility, and TypeScript type.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`@wtasnorg/ui/styles.css`}),` exports the Tailwind CSS v4 stylesheet and design tokens.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`The build produces `,(0,c.jsx)(t.code,{children:`dist/index.js`}),` (ESM), `,(0,c.jsx)(t.code,{children:`dist/index.cjs`}),` (CommonJS), `,(0,c.jsx)(t.code,{children:`dist/index.d.ts`}),` (types), and `,(0,c.jsx)(t.code,{children:`dist/index.css`}),` (styles).`]}),`
`,(0,c.jsx)(t.h2,{id:`typescript`,children:`TypeScript`}),`
`,(0,c.jsxs)(t.p,{children:[`All props and public data types are exported from the package root, for example `,(0,c.jsx)(t.code,{children:`ButtonProps`}),`, `,(0,c.jsx)(t.code,{children:`CardProps`}),`, `,(0,c.jsx)(t.code,{children:`ContactFormData`}),`, and `,(0,c.jsx)(t.code,{children:`NavbarProps`}),`.`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`import { Button, type ButtonProps } from "@wtasnorg/ui";

const priority: ButtonProps["priority"] = "primary";

export function SaveButton() {
    return <Button priority={priority}>Save changes</Button>;
}
`})}),`
`,(0,c.jsx)(t.h2,{id:`explore-the-workbench`,children:`Explore the workbench`}),`
`,(0,c.jsx)(t.p,{children:`Run Storybook locally to browse every component, its controls, accessibility checks, and interactive examples:`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-bash`,children:`npm run storybook
`})}),`
`,(0,c.jsxs)(t.p,{children:[`Storybook is the source of truth for component examples and guides. Component statuses (`,(0,c.jsx)(t.code,{children:`stable`}),`, `,(0,c.jsx)(t.code,{children:`experimental`}),`, and `,(0,c.jsx)(t.code,{children:`deprecated`}),`) live in `,(0,c.jsx)(t.code,{children:`component-meta.json`}),` and are attached to each story as `,(0,c.jsx)(t.code,{children:`parameters.status`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`next-steps`,children:`Next steps`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Read `,(0,c.jsx)(t.a,{href:`?path=/docs/guides-tailwind-setup--docs`,children:`Tailwind setup`}),` for Vite and PostCSS configuration.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Read `,(0,c.jsx)(t.a,{href:`?path=/docs/guides-theming-and-tokens--docs`,children:`Theming and tokens`}),` to customize the primary and accent palettes.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Read `,(0,c.jsx)(t.a,{href:`?path=/docs/guides-accessibility--docs`,children:`Accessibility`}),` for keyboard, labeling, and focus guidance.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Read `,(0,c.jsx)(t.a,{href:`?path=/docs/guides-ssr-and-rsc--docs`,children:`SSR and RSC`}),` for server-rendered frameworks.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Read `,(0,c.jsx)(t.a,{href:`?path=/docs/guides-migration--docs`,children:`Migration guide`}),` if you are upgrading from legacy button props.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=a(),t(),i()})))()}l();export{s as default};