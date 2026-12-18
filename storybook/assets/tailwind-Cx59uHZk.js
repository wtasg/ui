import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,a as n,j as r,o as i}from"./blocks-hhBq-1fw.js";import{t as a}from"./jsx-runtime-tLXMZmm6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...r(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Guides/Tailwind setup`}),`
`,(0,c.jsx)(t.h1,{id:`tailwind-setup`,children:`Tailwind setup`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`@wtasnorg/ui`}),` targets Tailwind CSS v4 and uses CSS-first configuration. Consumers need Tailwind v4 and the package stylesheet so utility classes resolve against the shared design tokens.`]}),`
`,(0,c.jsx)(t.h2,{id:`install-tailwind-css-v4`,children:`Install Tailwind CSS v4`}),`
`,(0,c.jsx)(t.p,{children:`If your application does not already use Tailwind CSS v4, install it with your framework's Vite or PostCSS integration:`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-bash`,children:`npm install tailwindcss @tailwindcss/vite
`})}),`
`,(0,c.jsx)(t.h2,{id:`vite`,children:`Vite`}),`
`,(0,c.jsx)(t.p,{children:`Add the Tailwind Vite plugin and import the library stylesheet:`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`// vite.config.ts
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
    plugins: [react(), tailwindcss()],
});
`})}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-css`,children:`/* src/index.css */
@import "@wtasnorg/ui/styles.css";
`})}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`// src/main.tsx
import "./index.css";
`})}),`
`,(0,c.jsx)(t.h2,{id:`postcss`,children:`PostCSS`}),`
`,(0,c.jsxs)(t.p,{children:[`If your build uses PostCSS instead of the Vite plugin, install `,(0,c.jsx)(t.code,{children:`@tailwindcss/postcss`}),` and enable it in `,(0,c.jsx)(t.code,{children:`postcss.config.js`}),`:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-js`,children:`export default {
    plugins: {
        "@tailwindcss/postcss": {},
    },
};
`})}),`
`,(0,c.jsx)(t.h2,{id:`source-scanning`,children:`Source scanning`}),`
`,(0,c.jsx)(t.p,{children:`Tailwind must scan the built package so that classes used by the library are generated. The package stylesheet includes source directives for its own source tree; application builds should also scan the installed package output when needed:`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-css`,children:`@import "@wtasnorg/ui/styles.css";
@source "../node_modules/@wtasnorg/ui/dist/**/*.{js,cjs}";
`})}),`
`,(0,c.jsxs)(t.p,{children:[`Keep the `,(0,c.jsx)(t.code,{children:`@import`}),` at the top of your stylesheet, before any other rules.`]}),`
`,(0,c.jsxs)(t.h2,{id:`class-names-and-cn`,children:[`Class names and `,(0,c.jsx)(t.code,{children:`cn`})]}),`
`,(0,c.jsxs)(t.p,{children:[`Use the exported `,(0,c.jsx)(t.code,{children:`cn`}),` helper when extending component classes. It merges conditional class names with `,(0,c.jsx)(t.code,{children:`clsx`}),` and deduplicates conflicting Tailwind utilities with `,(0,c.jsx)(t.code,{children:`tailwind-merge`}),`:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`import { Button, cn } from "@wtasnorg/ui";

export function FullWidthSave() {
    return <Button className={cn("w-full", "mt-4")}>Save</Button>;
}
`})}),`
`,(0,c.jsxs)(t.p,{children:[`Prefer `,(0,c.jsx)(t.code,{children:`className`}),` overrides over duplicating long utility strings. The styling helpers such as `,(0,c.jsx)(t.code,{children:`buttonVariants`}),` and `,(0,c.jsx)(t.code,{children:`badgeVariants`}),` return class strings when you need the same visual language on custom markup.`]}),`
`,(0,c.jsx)(t.h2,{id:`consumer-css-checklist`,children:`Consumer CSS checklist`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Import `,(0,c.jsx)(t.code,{children:`@wtasnorg/ui/styles.css`}),` once in the application entry.`]}),`
`,(0,c.jsx)(t.li,{children:`Keep Tailwind CSS v4 configured in the same build that processes app styles.`}),`
`,(0,c.jsxs)(t.li,{children:[`Do not redeclare library tokens unless you are intentionally theming; see `,(0,c.jsx)(t.a,{href:`?path=/docs/guides-theming-and-tokens--docs`,children:`Theming and tokens`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=a(),t(),i()})))()}l();export{s as default};