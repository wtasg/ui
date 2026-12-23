import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,a as n,j as r,o as i}from"./blocks-Bxw4H8Rp.js";import{t as a}from"./jsx-runtime-tLXMZmm6.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...r(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(n,{title:`Guides/Theming and tokens`}),`
`,c.jsx(t.h1,{id:`theming-direction-and-tokens`,children:`Theming, direction, and tokens`}),`
`,c.jsxs(t.p,{children:[`The design system is defined in `,c.jsx(t.code,{children:`src/packages/ui/src/styles/globals.css`}),` using Tailwind CSS v4 `,c.jsx(t.code,{children:`@theme`}),` tokens. Components use semantic tokens (`,c.jsx(t.code,{children:`background`}),`, `,c.jsx(t.code,{children:`foreground`}),`, `,c.jsx(t.code,{children:`surface`}),`, `,c.jsx(t.code,{children:`surface-muted`}),`, `,c.jsx(t.code,{children:`border`}),`, `,c.jsx(t.code,{children:`muted-foreground`}),`) that resolve differently for light, dark, high-contrast, and right-to-left contexts so applications can switch themes without rewriting component classes.`]}),`
`,c.jsx(t.h2,{id:`available-token-groups`,children:`Available token groups`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Semantic colors`}),` — CSS variables `,c.jsx(t.code,{children:`--ui-background`}),`, `,c.jsx(t.code,{children:`--ui-foreground`}),`, `,c.jsx(t.code,{children:`--ui-surface`}),`, `,c.jsx(t.code,{children:`--ui-surface-muted`}),`, `,c.jsx(t.code,{children:`--ui-border`}),`, and `,c.jsx(t.code,{children:`--ui-muted-foreground`}),`, exposed to Tailwind as `,c.jsx(t.code,{children:`bg-background`}),`, `,c.jsx(t.code,{children:`text-foreground`}),`, `,c.jsx(t.code,{children:`bg-surface`}),`, `,c.jsx(t.code,{children:`border-border`}),`, and related utilities.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Theme scopes`}),` — `,c.jsx(t.code,{children:`:root`}),` provides light defaults, `,c.jsx(t.code,{children:`[data-theme="dark"]`}),` applies dark tokens, `,c.jsx(t.code,{children:`[data-contrast="high"]`}),` increases border and text contrast, and the combined dark + high-contrast selector provides a dark high-contrast palette. The Tailwind `,c.jsx(t.code,{children:`dark:`}),` variant is bound to the `,c.jsx(t.code,{children:`data-theme="dark"`}),` scope through `,c.jsx(t.code,{children:`@custom-variant`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Primary palette`}),` — `,c.jsx(t.code,{children:`--color-primary-50`}),` through `,c.jsx(t.code,{children:`--color-primary-950`}),`, used for primary buttons, focus rings, links, and accents.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Accent palette`}),` — `,c.jsx(t.code,{children:`--color-accent-50`}),` through `,c.jsx(t.code,{children:`--color-accent-950`}),`, used for gradient accents and highlights.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Shadows`}),` — `,c.jsx(t.code,{children:`--shadow-subtle`}),`, `,c.jsx(t.code,{children:`--shadow-soft`}),`, `,c.jsx(t.code,{children:`--shadow-medium`}),`, `,c.jsx(t.code,{children:`--shadow-heavy`}),`, and `,c.jsx(t.code,{children:`--shadow-glow`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Animations`}),` — token aliases such as `,c.jsx(t.code,{children:`--animate-fade-in`}),` and `,c.jsx(t.code,{children:`--animate-accordion-down`}),`, backed by the keyframes in the stylesheet.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`themeprovider`,children:`ThemeProvider`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ThemeProvider`}),` manages theme, contrast, and text direction for a subtree. It sets `,c.jsx(t.code,{children:`data-theme`}),`, `,c.jsx(t.code,{children:`data-contrast`}),`, and `,c.jsx(t.code,{children:`dir`}),` on its wrapper and feeds Radix's `,c.jsx(t.code,{children:`DirectionProvider`}),` so overlays, menus, and navigation primitives mirror correctly in RTL. Portalled overlays render into a provider-owned portal host inside the themed wrapper, so dialogs, popovers, selects, menus, hover cards, sheets, and command palettes keep the active theme, contrast, direction, and semantic tokens.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`import { ThemeProvider, Button, Card } from "@wtasnorg/ui";

export function App() {
    return (
        <ThemeProvider defaultTheme="system" defaultContrast="normal" defaultDirection="ltr">
            <Card>
                <Button>Save changes</Button>
            </Card>
        </ThemeProvider>
    );
}
`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`theme`}),` accepts `,c.jsx(t.code,{children:`"light"`}),`, `,c.jsx(t.code,{children:`"dark"`}),`, or `,c.jsx(t.code,{children:`"system"`}),`. `,c.jsx(t.code,{children:`"system"`}),` follows `,c.jsx(t.code,{children:`prefers-color-scheme`}),` through `,c.jsx(t.code,{children:`useMediaQuery`}),` and resolves to `,c.jsx(t.code,{children:`"light"`}),` or `,c.jsx(t.code,{children:`"dark"`}),` in the rendered `,c.jsx(t.code,{children:`data-theme`}),` attribute. Use `,c.jsx(t.code,{children:`contrast="high"`}),` (or `,c.jsx(t.code,{children:`defaultContrast="high"`}),`) for high-contrast scopes and `,c.jsx(t.code,{children:`direction="rtl"`}),` (or `,c.jsx(t.code,{children:`defaultDirection="rtl"`}),`) for right-to-left layouts.`]}),`
`,c.jsx(t.p,{children:`Every option supports controlled and uncontrolled usage:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`import { useTheme } from "@wtasnorg/ui";

function ThemeToggle() {
    const { resolvedTheme, contrast, direction, toggleTheme, setContrast, setDirection } =
        useTheme();

    return (
        <div dir={direction}>
            <button type="button" onClick={toggleTheme}>
                Switch to {resolvedTheme === "dark" ? "light" : "dark"}
            </button>
            <button
                type="button"
                onClick={() => setContrast(contrast === "high" ? "normal" : "high")}
            >
                Toggle high contrast
            </button>
            <button type="button" onClick={() => setDirection(direction === "rtl" ? "ltr" : "rtl")}>
                Toggle direction
            </button>
        </div>
    );
}
`})}),`
`,c.jsxs(t.p,{children:[`Pass `,c.jsx(t.code,{children:`theme`}),`/`,c.jsx(t.code,{children:`onThemeChange`}),`, `,c.jsx(t.code,{children:`contrast`}),`/`,c.jsx(t.code,{children:`onContrastChange`}),`, or `,c.jsx(t.code,{children:`direction`}),`/`,c.jsx(t.code,{children:`onDirectionChange`}),` to control state from outside. `,c.jsx(t.code,{children:`useTheme`}),` throws when called outside a `,c.jsx(t.code,{children:`ThemeProvider`}),`, so keep the provider near the application root.`]}),`
`,c.jsx(t.h2,{id:`right-to-left-and-logical-utilities`,children:`Right-to-left and logical utilities`}),`
`,c.jsxs(t.p,{children:[`Components use logical Tailwind utilities (`,c.jsx(t.code,{children:`ps-*`}),`, `,c.jsx(t.code,{children:`pe-*`}),`, `,c.jsx(t.code,{children:`ms-*`}),`, `,c.jsx(t.code,{children:`me-*`}),`, `,c.jsx(t.code,{children:`start-*`}),`, `,c.jsx(t.code,{children:`end-*`}),`, `,c.jsx(t.code,{children:`text-start`}),`, `,c.jsx(t.code,{children:`text-end`}),`, `,c.jsx(t.code,{children:`rounded-s-*`}),`, `,c.jsx(t.code,{children:`rounded-e-*`}),`) instead of physical left/right spacing. Directional icons and controls include `,c.jsx(t.code,{children:`rtl:`}),` adjustments where mirroring is appropriate. When adding components, prefer logical utilities and test both `,c.jsx(t.code,{children:`direction="ltr"`}),` and `,c.jsx(t.code,{children:`direction="rtl"`}),` stories.`]}),`
`,c.jsx(t.h2,{id:`override-tokens`,children:`Override tokens`}),`
`,c.jsx(t.p,{children:`Import the library stylesheet and override token values in your application stylesheet:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-css`,children:`@import "@wtasnorg/ui/styles.css";

@theme {
    --color-primary-500: #0ea5e9;
    --color-primary-600: #0284c7;
    --color-primary-700: #0369a1;
    --color-accent-500: #8b5cf6;
    --shadow-glow: 0 0 18px rgb(14 165 233 / 0.35);
}
`})}),`
`,c.jsx(t.p,{children:`Because tokens are emitted as CSS custom properties, overrides cascade into component utilities that reference them. Keep the same token names so components continue to pick up your palette. You can also override semantic variables within your own scopes:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-css`,children:`[data-theme="dark"] {
    --ui-background: #020617;
    --ui-surface: #0f172a;
    --ui-border: #334155;
}
`})}),`
`,c.jsx(t.h2,{id:`component-level-customization`,children:`Component-level customization`}),`
`,c.jsxs(t.p,{children:[`Every visual component accepts `,c.jsx(t.code,{children:`className`}),` and uses `,c.jsx(t.code,{children:`cn`}),` to merge overrides. Variant helpers expose the same class recipes for custom markup:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`import { buttonVariants, cn } from "@wtasnorg/ui";

export function StyledLink() {
    return (
        <a href="/docs" className={cn(buttonVariants({ priority: "secondary" }), "uppercase")}>
            Documentation
        </a>
    );
}
`})}),`
`,c.jsxs(t.p,{children:[`Prefer changing semantic tokens for broad themes and `,c.jsx(t.code,{children:`className`}),` or variant helpers for one-off changes.`]}),`
`,c.jsx(t.h2,{id:`status-metadata`,children:`Status metadata`}),`
`,c.jsxs(t.p,{children:[`Component maturity is tracked separately from visual tokens in `,c.jsx(t.code,{children:`src/packages/ui/src/component-meta.json`}),`. Each public module declares a status of `,c.jsx(t.code,{children:`stable`}),`, `,c.jsx(t.code,{children:`experimental`}),`, or `,c.jsx(t.code,{children:`deprecated`}),`, and every story exposes that value through `,c.jsx(t.code,{children:`parameters.status`}),`.`]}),`
`,c.jsx(t.h2,{id:`dark-mode-high-contrast-and-rtl-stories`,children:`Dark mode, high contrast, and RTL stories`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`Theming/ThemeProvider`}),` includes dedicated `,c.jsx(t.code,{children:`Light`}),`, `,c.jsx(t.code,{children:`DarkMode`}),`, `,c.jsx(t.code,{children:`HighContrast`}),`, and `,c.jsx(t.code,{children:`RTL`}),` stories. Use them to verify semantic tokens, focus rings, borders, overlays, and mirrored layouts before shipping visual changes. New overlay and navigation components should include stories or examples that exercise both dark and RTL contexts where their layout is direction-sensitive.`]})]})}function s(e={}){let{wrapper:t}={...r(),...e.components};return t?c.jsx(t,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=a(),t(),i()})))()}l();export{s as default};