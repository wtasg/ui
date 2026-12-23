import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,a as n,j as r,o as i}from"./blocks-Bxw4H8Rp.js";import{t as a}from"./jsx-runtime-tLXMZmm6.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...r(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(n,{title:`Guides/SSR and RSC`}),`
`,c.jsx(t.h1,{id:`ssr-and-rsc`,children:`SSR and RSC`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@wtasnorg/ui`}),` can be rendered during server-side rendering and imported into React Server Components. Interactive modules ship `,c.jsx(t.code,{children:`"use client"`}),` boundaries and the package entry is marked as a client entry, so server components can import and render components directly while keeping data fetching, authentication, and other server-only work on the server.`]}),`
`,c.jsx(t.h2,{id:`server-side-rendering`,children:`Server-side rendering`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Import the stylesheet in the framework's global stylesheet entry:`}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import "@wtasnorg/ui/styles.css";
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Components do not access `,c.jsx(t.code,{children:`window`}),`, `,c.jsx(t.code,{children:`document`}),`, or other browser globals at module load time, so the initial HTML render is safe during SSR.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cn`}),` and the variant helpers are framework-agnostic and safe to use during rendering.`]}),`
`,c.jsx(t.li,{children:`Radix UI behavior, hooks, and event handlers run after hydration in the browser.`}),`
`,c.jsxs(t.li,{children:[`Components that read media queries return a stable server value and update after hydration. Avoid rendering hydration-sensitive differences from `,c.jsx(t.code,{children:`useMediaQuery`}),` or `,c.jsx(t.code,{children:`ThemeProvider`}),` theme `,c.jsx(t.code,{children:`"system"`}),` when the server and browser color schemes can differ; render a stable placeholder or apply a controlled theme when consistency matters.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`react-server-components`,children:`React Server Components`}),`
`,c.jsxs(t.p,{children:[`Interactive source modules across `,c.jsx(t.code,{children:`primitives`}),`, `,c.jsx(t.code,{children:`components`}),`, `,c.jsx(t.code,{children:`forms`}),`, `,c.jsx(t.code,{children:`layouts`}),`, `,c.jsx(t.code,{children:`features`}),`, `,c.jsx(t.code,{children:`theming`}),`, `,c.jsx(t.code,{children:`icons`}),`, and `,c.jsx(t.code,{children:`hooks`}),` start with `,c.jsx(t.code,{children:`"use client"`}),`; modules in those categories that only provide types, style helpers, or validation (such as button style helpers, `,c.jsx(t.code,{children:`forms/form.types`}),`, and `,c.jsx(t.code,{children:`forms/form.validation`}),`), as well as `,c.jsx(t.code,{children:`utils`}),`, do not. Every emitted module derived from a client-boundary source—the package entry, interactive component and hook subpaths, the hooks barrel, and the shared chunks that contain their code—keeps that directive as its first statement. Modules not sourced from a client-boundary module, such as `,c.jsx(t.code,{children:`utils/cn`}),`, `,c.jsx(t.code,{children:`forms/form.validation`}),`, and non-client category barrels, remain unmarked so Server Components can import framework-agnostic helpers like `,c.jsx(t.code,{children:`cn`}),` and `,c.jsx(t.code,{children:`validateContactForm`}),` directly; hooks and interactive components must still be called from client components. This keeps client-only features such as hooks, Radix primitives, and event handlers from leaking into server bundles. In Next.js App Router or similar frameworks you can render the components from server components, but interactive behavior and callback props must be defined inside a client component:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`// app/page.tsx (Server Component)
import { Card, CardContent, CardHeader, CardTitle } from "@wtasnorg/ui";

export default function Page() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Server-rendered card</CardTitle>
            </CardHeader>
            <CardContent>Static content can render from a server component.</CardContent>
        </Card>
    );
}
`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`"use client";

import { useState } from "react";
import {
    Button,
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@wtasnorg/ui";

export function ClientDialog() {
    const [open, setOpen] = useState(false);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button>Open dialog</Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Client boundary example</DialogTitle>
                </DialogHeader>
            </DialogContent>
        </Dialog>
    );
}
`})}),`
`,c.jsx(t.p,{children:`Keep server components responsible for data fetching and layout, then pass serializable props into client wrappers that own local state and event handlers.`}),`
`,c.jsx(t.h2,{id:`hooks-and-theming-in-server-rendered-apps`,children:`Hooks and theming in server-rendered apps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useDisclosure`}),` uses React state and callbacks and must run in a client component.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useMediaQuery`}),` subscribes to `,c.jsx(t.code,{children:`window.matchMedia`}),` in `,c.jsx(t.code,{children:`useEffect`}),`. During SSR it returns `,c.jsx(t.code,{children:`false`}),` without touching browser globals, so expect the first server render to use the non-matching branch and update after hydration. The hook's server rendering, hydration transition, and listener cleanup are covered by unit tests.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ThemeProvider`}),` accepts controlled or default `,c.jsx(t.code,{children:`theme`}),`, `,c.jsx(t.code,{children:`contrast`}),`, and `,c.jsx(t.code,{children:`direction`}),`. Its wrapper emits `,c.jsx(t.code,{children:`data-theme`}),`, `,c.jsx(t.code,{children:`data-contrast`}),`, and `,c.jsx(t.code,{children:`dir`}),`; `,c.jsx(t.code,{children:`useTheme`}),` must be called inside a client component below the provider.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useFormAdapter`}),` and the React Hook Form / Zod adapters run inside client components because they create form state and callbacks.`]}),`
`,c.jsx(t.li,{children:`Avoid branching on viewport values during the initial render when hydration mismatch would be visible. Prefer CSS responsive utilities or render a stable placeholder until the media query resolves.`}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`"use client";

import { useMediaQuery, useTheme } from "@wtasnorg/ui";

export function ViewportLabel() {
    const isDesktop = useMediaQuery("(min-width: 768px)");
    const { resolvedTheme, direction } = useTheme();

    return (
        <span data-theme={resolvedTheme} dir={direction}>
            {isDesktop ? "Desktop" : "Compact"}
        </span>
    );
}
`})}),`
`,c.jsx(t.h2,{id:`styles-and-hydration`,children:`Styles and hydration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Import `,c.jsx(t.code,{children:`@wtasnorg/ui/styles.css`}),` once; do not re-import per component.`]}),`
`,c.jsxs(t.li,{children:[`Apply theme attributes through `,c.jsx(t.code,{children:`ThemeProvider`}),` or application markup rather than mutating `,c.jsx(t.code,{children:`document`}),` during render.`]}),`
`,c.jsxs(t.li,{children:[`Dark mode follows `,c.jsx(t.code,{children:`[data-theme="dark"]`}),` and high contrast follows `,c.jsx(t.code,{children:`[data-contrast="high"]`}),`, so server-rendered attributes and hydrated state agree when using controlled theme values.`]}),`
`,c.jsxs(t.li,{children:[`Verify hydration in your framework's development build, especially when mixing `,c.jsx(t.code,{children:`useMediaQuery`}),` or theme `,c.jsx(t.code,{children:`"system"`}),` with server-rendered markup.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...r(),...e.components};return t?c.jsx(t,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=a(),t(),i()})))()}l();export{s as default};