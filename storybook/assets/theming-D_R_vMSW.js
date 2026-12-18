import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,a as n,j as r,o as i}from"./blocks-hhBq-1fw.js";import{t as a}from"./jsx-runtime-tLXMZmm6.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...r(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Guides/Theming and tokens`}),`
`,(0,c.jsx)(t.h1,{id:`theming-direction-and-tokens`,children:`Theming, direction, and tokens`}),`
`,(0,c.jsxs)(t.p,{children:[`The design system is defined in `,(0,c.jsx)(t.code,{children:`src/packages/ui/src/styles/globals.css`}),` using Tailwind CSS v4 `,(0,c.jsx)(t.code,{children:`@theme`}),` tokens. Components use semantic tokens (`,(0,c.jsx)(t.code,{children:`background`}),`, `,(0,c.jsx)(t.code,{children:`foreground`}),`, `,(0,c.jsx)(t.code,{children:`surface`}),`, `,(0,c.jsx)(t.code,{children:`surface-muted`}),`, `,(0,c.jsx)(t.code,{children:`border`}),`, `,(0,c.jsx)(t.code,{children:`muted-foreground`}),`) that resolve differently for light, dark, high-contrast, and right-to-left contexts so applications can switch themes without rewriting component classes.`]}),`
`,(0,c.jsx)(t.h2,{id:`available-token-groups`,children:`Available token groups`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Semantic colors`}),` — CSS variables `,(0,c.jsx)(t.code,{children:`--ui-background`}),`, `,(0,c.jsx)(t.code,{children:`--ui-foreground`}),`, `,(0,c.jsx)(t.code,{children:`--ui-surface`}),`, `,(0,c.jsx)(t.code,{children:`--ui-surface-muted`}),`, `,(0,c.jsx)(t.code,{children:`--ui-border`}),`, and `,(0,c.jsx)(t.code,{children:`--ui-muted-foreground`}),`, exposed to Tailwind as `,(0,c.jsx)(t.code,{children:`bg-background`}),`, `,(0,c.jsx)(t.code,{children:`text-foreground`}),`, `,(0,c.jsx)(t.code,{children:`bg-surface`}),`, `,(0,c.jsx)(t.code,{children:`border-border`}),`, and related utilities.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Theme scopes`}),` — `,(0,c.jsx)(t.code,{children:`:root`}),` provides light defaults, `,(0,c.jsx)(t.code,{children:`[data-theme="dark"]`}),` applies dark tokens, `,(0,c.jsx)(t.code,{children:`[data-contrast="high"]`}),` increases border and text contrast, and the combined dark + high-contrast selector provides a dark high-contrast palette. The Tailwind `,(0,c.jsx)(t.code,{children:`dark:`}),` variant is bound to the `,(0,c.jsx)(t.code,{children:`data-theme="dark"`}),` scope through `,(0,c.jsx)(t.code,{children:`@custom-variant`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Primary palette`}),` — `,(0,c.jsx)(t.code,{children:`--color-primary-50`}),` through `,(0,c.jsx)(t.code,{children:`--color-primary-950`}),`, used for primary buttons, focus rings, links, and accents.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Accent palette`}),` — `,(0,c.jsx)(t.code,{children:`--color-accent-50`}),` through `,(0,c.jsx)(t.code,{children:`--color-accent-950`}),`, used for gradient accents and highlights.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Shadows`}),` — `,(0,c.jsx)(t.code,{children:`--shadow-subtle`}),`, `,(0,c.jsx)(t.code,{children:`--shadow-soft`}),`, `,(0,c.jsx)(t.code,{children:`--shadow-medium`}),`, `,(0,c.jsx)(t.code,{children:`--shadow-heavy`}),`, and `,(0,c.jsx)(t.code,{children:`--shadow-glow`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Animations`}),` — token aliases such as `,(0,c.jsx)(t.code,{children:`--animate-fade-in`}),` and `,(0,c.jsx)(t.code,{children:`--animate-accordion-down`}),`, backed by the keyframes in the stylesheet.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`themeprovider`,children:`ThemeProvider`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`ThemeProvider`}),` manages theme, contrast, and text direction for a subtree. It sets `,(0,c.jsx)(t.code,{children:`data-theme`}),`, `,(0,c.jsx)(t.code,{children:`data-contrast`}),`, and `,(0,c.jsx)(t.code,{children:`dir`}),` on its wrapper and feeds Radix's `,(0,c.jsx)(t.code,{children:`DirectionProvider`}),` so overlays, menus, and navigation primitives mirror correctly in RTL. Portalled overlays render into a provider-owned portal host inside the themed wrapper, so dialogs, popovers, selects, menus, hover cards, sheets, and command palettes keep the active theme, contrast, direction, and semantic tokens.`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`import { ThemeProvider, Button, Card } from "@wtasnorg/ui";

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
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`theme`}),` accepts `,(0,c.jsx)(t.code,{children:`"light"`}),`, `,(0,c.jsx)(t.code,{children:`"dark"`}),`, or `,(0,c.jsx)(t.code,{children:`"system"`}),`. `,(0,c.jsx)(t.code,{children:`"system"`}),` follows `,(0,c.jsx)(t.code,{children:`prefers-color-scheme`}),` through `,(0,c.jsx)(t.code,{children:`useMediaQuery`}),` and resolves to `,(0,c.jsx)(t.code,{children:`"light"`}),` or `,(0,c.jsx)(t.code,{children:`"dark"`}),` in the rendered `,(0,c.jsx)(t.code,{children:`data-theme`}),` attribute. Use `,(0,c.jsx)(t.code,{children:`contrast="high"`}),` (or `,(0,c.jsx)(t.code,{children:`defaultContrast="high"`}),`) for high-contrast scopes and `,(0,c.jsx)(t.code,{children:`direction="rtl"`}),` (or `,(0,c.jsx)(t.code,{children:`defaultDirection="rtl"`}),`) for right-to-left layouts.`]}),`
`,(0,c.jsx)(t.p,{children:`Every option supports controlled and uncontrolled usage:`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`import { useTheme } from "@wtasnorg/ui";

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
`,(0,c.jsxs)(t.p,{children:[`Pass `,(0,c.jsx)(t.code,{children:`theme`}),`/`,(0,c.jsx)(t.code,{children:`onThemeChange`}),`, `,(0,c.jsx)(t.code,{children:`contrast`}),`/`,(0,c.jsx)(t.code,{children:`onContrastChange`}),`, or `,(0,c.jsx)(t.code,{children:`direction`}),`/`,(0,c.jsx)(t.code,{children:`onDirectionChange`}),` to control state from outside. `,(0,c.jsx)(t.code,{children:`useTheme`}),` throws when called outside a `,(0,c.jsx)(t.code,{children:`ThemeProvider`}),`, so keep the provider near the application root.`]}),`
`,(0,c.jsx)(t.h2,{id:`right-to-left-and-logical-utilities`,children:`Right-to-left and logical utilities`}),`
`,(0,c.jsxs)(t.p,{children:[`Components use logical Tailwind utilities (`,(0,c.jsx)(t.code,{children:`ps-*`}),`, `,(0,c.jsx)(t.code,{children:`pe-*`}),`, `,(0,c.jsx)(t.code,{children:`ms-*`}),`, `,(0,c.jsx)(t.code,{children:`me-*`}),`, `,(0,c.jsx)(t.code,{children:`start-*`}),`, `,(0,c.jsx)(t.code,{children:`end-*`}),`, `,(0,c.jsx)(t.code,{children:`text-start`}),`, `,(0,c.jsx)(t.code,{children:`text-end`}),`, `,(0,c.jsx)(t.code,{children:`rounded-s-*`}),`, `,(0,c.jsx)(t.code,{children:`rounded-e-*`}),`) instead of physical left/right spacing. Directional icons and controls include `,(0,c.jsx)(t.code,{children:`rtl:`}),` adjustments where mirroring is appropriate. When adding components, prefer logical utilities and test both `,(0,c.jsx)(t.code,{children:`direction="ltr"`}),` and `,(0,c.jsx)(t.code,{children:`direction="rtl"`}),` stories.`]}),`
`,(0,c.jsx)(t.h2,{id:`override-tokens`,children:`Override tokens`}),`
`,(0,c.jsx)(t.p,{children:`Import the library stylesheet and override token values in your application stylesheet:`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-css`,children:`@import "@wtasnorg/ui/styles.css";

@theme {
    --color-primary-500: #0ea5e9;
    --color-primary-600: #0284c7;
    --color-primary-700: #0369a1;
    --color-accent-500: #8b5cf6;
    --shadow-glow: 0 0 18px rgb(14 165 233 / 0.35);
}
`})}),`
`,(0,c.jsx)(t.p,{children:`Because tokens are emitted as CSS custom properties, overrides cascade into component utilities that reference them. Keep the same token names so components continue to pick up your palette. You can also override semantic variables within your own scopes:`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-css`,children:`[data-theme="dark"] {
    --ui-background: #020617;
    --ui-surface: #0f172a;
    --ui-border: #334155;
}
`})}),`
`,(0,c.jsx)(t.h2,{id:`component-level-customization`,children:`Component-level customization`}),`
`,(0,c.jsxs)(t.p,{children:[`Every visual component accepts `,(0,c.jsx)(t.code,{children:`className`}),` and uses `,(0,c.jsx)(t.code,{children:`cn`}),` to merge overrides. Variant helpers expose the same class recipes for custom markup:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`import { buttonVariants, cn } from "@wtasnorg/ui";

export function StyledLink() {
    return (
        <a href="/docs" className={cn(buttonVariants({ priority: "secondary" }), "uppercase")}>
            Documentation
        </a>
    );
}
`})}),`
`,(0,c.jsxs)(t.p,{children:[`Prefer changing semantic tokens for broad themes and `,(0,c.jsx)(t.code,{children:`className`}),` or variant helpers for one-off changes.`]}),`
`,(0,c.jsx)(t.h2,{id:`status-metadata`,children:`Status metadata`}),`
`,(0,c.jsxs)(t.p,{children:[`Component maturity is tracked separately from visual tokens in `,(0,c.jsx)(t.code,{children:`src/packages/ui/src/component-meta.json`}),`. Each public module declares a status of `,(0,c.jsx)(t.code,{children:`stable`}),`, `,(0,c.jsx)(t.code,{children:`experimental`}),`, or `,(0,c.jsx)(t.code,{children:`deprecated`}),`, and every story exposes that value through `,(0,c.jsx)(t.code,{children:`parameters.status`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`dark-mode-high-contrast-and-rtl-stories`,children:`Dark mode, high contrast, and RTL stories`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`Theming/ThemeProvider`}),` includes dedicated `,(0,c.jsx)(t.code,{children:`Light`}),`, `,(0,c.jsx)(t.code,{children:`DarkMode`}),`, `,(0,c.jsx)(t.code,{children:`HighContrast`}),`, and `,(0,c.jsx)(t.code,{children:`RTL`}),` stories. Use them to verify semantic tokens, focus rings, borders, overlays, and mirrored layouts before shipping visual changes. New overlay and navigation components should include stories or examples that exercise both dark and RTL contexts where their layout is direction-sensitive.`]})]})}function s(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=a(),t(),i()})))()}l();export{s as default};