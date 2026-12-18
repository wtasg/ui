import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,a as n,j as r,o as i}from"./blocks-hhBq-1fw.js";import{t as a}from"./jsx-runtime-tLXMZmm6.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...r(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Guides/SSR and RSC`}),`
`,(0,c.jsx)(t.h1,{id:`ssr-and-rsc`,children:`SSR and RSC`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`@wtasnorg/ui`}),` can be rendered during server-side rendering and imported into React Server Components. Interactive modules ship `,(0,c.jsx)(t.code,{children:`"use client"`}),` boundaries and the package entry is marked as a client entry, so server components can import and render components directly while keeping data fetching, authentication, and other server-only work on the server.`]}),`
`,(0,c.jsx)(t.h2,{id:`server-side-rendering`,children:`Server-side rendering`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Import the stylesheet in the framework's global stylesheet entry:`}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`import "@wtasnorg/ui/styles.css";
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Components do not access `,(0,c.jsx)(t.code,{children:`window`}),`, `,(0,c.jsx)(t.code,{children:`document`}),`, or other browser globals at module load time, so the initial HTML render is safe during SSR.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`cn`}),` and the variant helpers are framework-agnostic and safe to use during rendering.`]}),`
`,(0,c.jsx)(t.li,{children:`Radix UI behavior, hooks, and event handlers run after hydration in the browser.`}),`
`,(0,c.jsxs)(t.li,{children:[`Components that read media queries return a stable server value and update after hydration. Avoid rendering hydration-sensitive differences from `,(0,c.jsx)(t.code,{children:`useMediaQuery`}),` or `,(0,c.jsx)(t.code,{children:`ThemeProvider`}),` theme `,(0,c.jsx)(t.code,{children:`"system"`}),` when the server and browser color schemes can differ; render a stable placeholder or apply a controlled theme when consistency matters.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`react-server-components`,children:`React Server Components`}),`
`,(0,c.jsxs)(t.p,{children:[`All runtime source modules in `,(0,c.jsx)(t.code,{children:`primitives`}),`, `,(0,c.jsx)(t.code,{children:`components`}),`, `,(0,c.jsx)(t.code,{children:`forms`}),`, `,(0,c.jsx)(t.code,{children:`layouts`}),`, `,(0,c.jsx)(t.code,{children:`features`}),`, `,(0,c.jsx)(t.code,{children:`theming`}),`, and `,(0,c.jsx)(t.code,{children:`icons`}),` start with `,(0,c.jsx)(t.code,{children:`"use client"`}),`, and `,(0,c.jsx)(t.code,{children:`src/packages/ui/src/index.ts`}),` marks the package entry as a client boundary. This keeps client-only features such as hooks, Radix primitives, and event handlers from leaking into server bundles. In Next.js App Router or similar frameworks you can render the components from server components, but interactive behavior and callback props must be defined inside a client component:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`// app/page.tsx (Server Component)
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
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`"use client";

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
`,(0,c.jsx)(t.p,{children:`Keep server components responsible for data fetching and layout, then pass serializable props into client wrappers that own local state and event handlers.`}),`
`,(0,c.jsx)(t.h2,{id:`hooks-and-theming-in-server-rendered-apps`,children:`Hooks and theming in server-rendered apps`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`useDisclosure`}),` uses React state and callbacks and must run in a client component.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`useMediaQuery`}),` subscribes to `,(0,c.jsx)(t.code,{children:`window.matchMedia`}),` in `,(0,c.jsx)(t.code,{children:`useEffect`}),`. During SSR it returns `,(0,c.jsx)(t.code,{children:`false`}),`, so expect the first server render to use the non-matching branch and update after hydration.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`ThemeProvider`}),` accepts controlled or default `,(0,c.jsx)(t.code,{children:`theme`}),`, `,(0,c.jsx)(t.code,{children:`contrast`}),`, and `,(0,c.jsx)(t.code,{children:`direction`}),`. Its wrapper emits `,(0,c.jsx)(t.code,{children:`data-theme`}),`, `,(0,c.jsx)(t.code,{children:`data-contrast`}),`, and `,(0,c.jsx)(t.code,{children:`dir`}),`; `,(0,c.jsx)(t.code,{children:`useTheme`}),` must be called inside a client component below the provider.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`useFormAdapter`}),` and the React Hook Form / Zod adapters run inside client components because they create form state and callbacks.`]}),`
`,(0,c.jsx)(t.li,{children:`Avoid branching on viewport values during the initial render when hydration mismatch would be visible. Prefer CSS responsive utilities or render a stable placeholder until the media query resolves.`}),`
`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`"use client";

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
`,(0,c.jsx)(t.h2,{id:`styles-and-hydration`,children:`Styles and hydration`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Import `,(0,c.jsx)(t.code,{children:`@wtasnorg/ui/styles.css`}),` once; do not re-import per component.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Apply theme attributes through `,(0,c.jsx)(t.code,{children:`ThemeProvider`}),` or application markup rather than mutating `,(0,c.jsx)(t.code,{children:`document`}),` during render.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Dark mode follows `,(0,c.jsx)(t.code,{children:`[data-theme="dark"]`}),` and high contrast follows `,(0,c.jsx)(t.code,{children:`[data-contrast="high"]`}),`, so server-rendered attributes and hydrated state agree when using controlled theme values.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Verify hydration in your framework's development build, especially when mixing `,(0,c.jsx)(t.code,{children:`useMediaQuery`}),` or theme `,(0,c.jsx)(t.code,{children:`"system"`}),` with server-rendered markup.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=a(),t(),i()})))()}l();export{s as default};