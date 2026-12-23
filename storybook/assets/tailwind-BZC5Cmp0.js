import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,a as n,j as r,o as i}from"./blocks-Bxw4H8Rp.js";import{t as a}from"./jsx-runtime-tLXMZmm6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...r(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(n,{title:`Guides/Tailwind setup`}),`
`,c.jsx(t.h1,{id:`tailwind-setup`,children:`Tailwind setup`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@wtasnorg/ui`}),` targets Tailwind CSS v4 and uses CSS-first configuration. Consumers need Tailwind v4 and the package stylesheet so utility classes resolve against the shared design tokens.`]}),`
`,c.jsx(t.h2,{id:`install-tailwind-css-v4`,children:`Install Tailwind CSS v4`}),`
`,c.jsx(t.p,{children:`If your application does not already use Tailwind CSS v4, install it with your framework's Vite or PostCSS integration:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm install tailwindcss @tailwindcss/vite
`})}),`
`,c.jsx(t.h2,{id:`vite`,children:`Vite`}),`
`,c.jsx(t.p,{children:`Add the Tailwind Vite plugin and import the library stylesheet:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`// vite.config.ts
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
    plugins: [react(), tailwindcss()],
});
`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-css`,children:`/* src/index.css */
@import "@wtasnorg/ui/styles.css";
`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`// src/main.tsx
import "./index.css";
`})}),`
`,c.jsx(t.h2,{id:`postcss`,children:`PostCSS`}),`
`,c.jsxs(t.p,{children:[`If your build uses PostCSS instead of the Vite plugin, install `,c.jsx(t.code,{children:`@tailwindcss/postcss`}),` and enable it in `,c.jsx(t.code,{children:`postcss.config.js`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-js`,children:`export default {
    plugins: {
        "@tailwindcss/postcss": {},
    },
};
`})}),`
`,c.jsx(t.h2,{id:`source-scanning`,children:`Source scanning`}),`
`,c.jsx(t.p,{children:`Tailwind must scan the built package so that classes used by the library are generated. The package stylesheet includes source directives for its own source tree; application builds should also scan the installed package output when needed:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-css`,children:`@import "@wtasnorg/ui/styles.css";
@source "../node_modules/@wtasnorg/ui/dist/**/*.{js,cjs}";
`})}),`
`,c.jsxs(t.p,{children:[`Keep the `,c.jsx(t.code,{children:`@import`}),` at the top of your stylesheet, before any other rules.`]}),`
`,c.jsxs(t.h2,{id:`class-names-and-cn`,children:[`Class names and `,c.jsx(t.code,{children:`cn`})]}),`
`,c.jsxs(t.p,{children:[`Use the exported `,c.jsx(t.code,{children:`cn`}),` helper when extending component classes. It merges conditional class names with `,c.jsx(t.code,{children:`clsx`}),` and deduplicates conflicting Tailwind utilities with `,c.jsx(t.code,{children:`tailwind-merge`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`import { Button, cn } from "@wtasnorg/ui";

export function FullWidthSave() {
    return <Button className={cn("w-full", "mt-4")}>Save</Button>;
}
`})}),`
`,c.jsxs(t.p,{children:[`Prefer `,c.jsx(t.code,{children:`className`}),` overrides over duplicating long utility strings. The styling helpers such as `,c.jsx(t.code,{children:`buttonVariants`}),` and `,c.jsx(t.code,{children:`badgeVariants`}),` return class strings when you need the same visual language on custom markup.`]}),`
`,c.jsx(t.h2,{id:`consumer-css-checklist`,children:`Consumer CSS checklist`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Import `,c.jsx(t.code,{children:`@wtasnorg/ui/styles.css`}),` once in the application entry.`]}),`
`,c.jsx(t.li,{children:`Keep Tailwind CSS v4 configured in the same build that processes app styles.`}),`
`,c.jsxs(t.li,{children:[`Do not redeclare library tokens unless you are intentionally theming; see `,c.jsx(t.a,{href:`?path=/docs/guides-theming-and-tokens--docs`,children:`Theming and tokens`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...r(),...e.components};return t?c.jsx(t,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=a(),t(),i()})))()}l();export{s as default};