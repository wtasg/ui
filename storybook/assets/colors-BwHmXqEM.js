import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,a,j as r,o}from"./blocks-DPnGXXjX.js";import{t as e}from"./jsx-runtime-CKGfaFLx.js";function i(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...r(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`Guides/Color palette and tokens`}),`
`,c.jsxs(t.h1,{id:`color-palette----ui-color--tokens`,children:[`Color Palette & `,c.jsx(t.code,{children:`--ui-color-*`}),` Tokens`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@wtasnorg/ui`}),` separates its component color interface from Tailwind CSS defaults using the
`,c.jsx(t.code,{children:`--ui-color-*`}),` CSS variable namespace:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Default semantic tokens`}),` live in `,c.jsx(t.code,{children:`@wtasnorg/ui/styles.css`}),` (`,c.jsx(t.code,{children:`src/packages/ui/src/styles/globals.css`}),`),
keeping the main stylesheet lean (~5.4 KB raw / ~1.4 KB gzip) and leaving Tailwind's built-in
color scales untouched.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Opt-in OKLCH palette`}),` lives in `,c.jsx(t.code,{children:`@wtasnorg/ui/colors.css`}),` (`,c.jsx(t.code,{children:`src/packages/ui/src/styles/colors.generated.css`}),`),
providing `,c.jsx(t.strong,{children:`16 base colors × 5 lightness steps × 4 explicit roles × 4 theme modes`}),` (576 tokens)
under `,c.jsx(t.code,{children:`--ui-color-<name>-<step|role>`}),` with neutral tint controls `,c.jsx(t.code,{children:`--ui-palette-tint-hue`}),` and
`,c.jsx(t.code,{children:`--ui-palette-tint-chroma`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`semantic-tokens-always-available`,children:`Semantic Tokens (Always Available)`}),`
`,c.jsxs(t.p,{children:[`Defined in `,c.jsx(t.code,{children:`@wtasnorg/ui/styles.css`}),` with automatic `,c.jsx(t.code,{children:`[data-theme="dark"]`}),` overrides:`]}),`
`,c.jsxs(t.table,{children:[c.jsx(t.thead,{children:c.jsxs(t.tr,{children:[c.jsx(t.th,{children:`Group`}),c.jsx(t.th,{children:`Tokens`})]})}),c.jsxs(t.tbody,{children:[c.jsxs(t.tr,{children:[c.jsx(t.td,{children:`Brand`}),c.jsxs(t.td,{children:[c.jsx(t.code,{children:`--ui-color-primary`}),`, `,c.jsx(t.code,{children:`--ui-color-primary-hover`}),`, `,c.jsx(t.code,{children:`--ui-color-accent`}),`, `,c.jsx(t.code,{children:`--ui-color-ring`})]})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:`Danger`}),c.jsxs(t.td,{children:[c.jsx(t.code,{children:`--ui-color-danger`}),`, `,c.jsx(t.code,{children:`--ui-color-danger-fill`}),`, `,c.jsx(t.code,{children:`--ui-color-danger-soft`}),`, `,c.jsx(t.code,{children:`--ui-color-danger-border`}),`, `,c.jsx(t.code,{children:`--ui-color-danger-text`})]})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:`Success`}),c.jsxs(t.td,{children:[c.jsx(t.code,{children:`--ui-color-success`}),`, `,c.jsx(t.code,{children:`--ui-color-success-fill`}),`, `,c.jsx(t.code,{children:`--ui-color-success-soft`}),`, `,c.jsx(t.code,{children:`--ui-color-success-border`}),`, `,c.jsx(t.code,{children:`--ui-color-success-text`})]})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:`Warning`}),c.jsxs(t.td,{children:[c.jsx(t.code,{children:`--ui-color-warning`}),`, `,c.jsx(t.code,{children:`--ui-color-warning-fill`}),`, `,c.jsx(t.code,{children:`--ui-color-warning-soft`}),`, `,c.jsx(t.code,{children:`--ui-color-warning-border`}),`, `,c.jsx(t.code,{children:`--ui-color-warning-text`})]})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:`Info`}),c.jsxs(t.td,{children:[c.jsx(t.code,{children:`--ui-color-info`}),`, `,c.jsx(t.code,{children:`--ui-color-info-soft`}),`, `,c.jsx(t.code,{children:`--ui-color-info-border`}),`, `,c.jsx(t.code,{children:`--ui-color-info-text`})]})]})]})]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`-fill`}),` tokens are reserved for solid backgrounds paired with white text so WCAG AA contrast holds
in both light and dark modes.`]}),`
`,c.jsxs(t.p,{children:[`These tokens are registered in `,c.jsx(t.code,{children:`@theme inline`}),` as `,c.jsx(t.code,{children:`--color-ui-*`}),`, so they are available as Tailwind
utilities such as `,c.jsx(t.code,{children:`bg-ui-danger-soft`}),`, `,c.jsx(t.code,{children:`text-ui-danger-text`}),`, `,c.jsx(t.code,{children:`border-ui-success-border`}),`, and
`,c.jsx(t.code,{children:`bg-ui-neutral-900/95`}),` without arbitrary `,c.jsx(t.code,{children:`[var(--ui-color-*)]`}),` class names.`]}),`
`,c.jsx(t.h2,{id:`opt-in-oklch-palette`,children:`Opt-in OKLCH Palette`}),`
`,c.jsx(t.p,{children:`Import the generated stylesheet only where you need the full 16-family palette:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-css`,children:`@import "@wtasnorg/ui/colors.css";
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`16 base colors:`}),` `,c.jsx(t.code,{children:`black`}),`, `,c.jsx(t.code,{children:`white`}),`, `,c.jsx(t.code,{children:`grey`}),`, `,c.jsx(t.code,{children:`silver`}),`, `,c.jsx(t.code,{children:`slate`}),` (tinted neutrals), `,c.jsx(t.code,{children:`gold`}),`,
`,c.jsx(t.code,{children:`yellow`}),`, `,c.jsx(t.code,{children:`orange`}),`, `,c.jsx(t.code,{children:`red`}),`, `,c.jsx(t.code,{children:`pink`}),`, `,c.jsx(t.code,{children:`purple`}),`, `,c.jsx(t.code,{children:`indigo`}),`, `,c.jsx(t.code,{children:`blue`}),`, `,c.jsx(t.code,{children:`teal`}),`, `,c.jsx(t.code,{children:`green`}),`, `,c.jsx(t.code,{children:`brown`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`5 lightness steps:`}),` `,c.jsx(t.code,{children:`100`}),`, `,c.jsx(t.code,{children:`300`}),`, `,c.jsx(t.code,{children:`500`}),` (anchor), `,c.jsx(t.code,{children:`700`}),`, `,c.jsx(t.code,{children:`900`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`4 explicit roles:`}),` `,c.jsx(t.code,{children:`soft`}),` (tinted background), `,c.jsx(t.code,{children:`border`}),` (1px hairline), `,c.jsx(t.code,{children:`outline`}),` (focus ring),
and `,c.jsx(t.code,{children:`text`}),` (contrast-clamped foreground). The step ramp itself serves as the solid fill.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`4 theme modes:`}),` `,c.jsx(t.code,{children:`:root`}),`, `,c.jsx(t.code,{children:`[data-theme="dark"]`}),`, `,c.jsx(t.code,{children:`[data-contrast="high"]`}),`, and
`,c.jsx(t.code,{children:`[data-theme="dark"][data-contrast="high"]`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Preview all swatches and modes interactively on the showcase `,c.jsx(t.strong,{children:`Colors`}),` page (`,c.jsx(t.code,{children:`#/colors`}),`).`]}),`
`,c.jsx(t.h2,{id:`accessibility-contract`,children:`Accessibility Contract`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`WCAG 1.4.1 (Use of Color):`}),` Never convey status (`,c.jsx(t.code,{children:`error`}),`, `,c.jsx(t.code,{children:`success`}),`, `,c.jsx(t.code,{children:`warning`}),`, `,c.jsx(t.code,{children:`info`}),`) with
color alone; pair palette colors with text, icons, or shape.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Contrast floors (enforced in `,c.jsx(t.code,{children:`tests/unit/color-palette.test.ts`}),`):`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Light `,c.jsx(t.code,{children:`text`}),` roles achieve >= 4.5:1 against both `,c.jsx(t.code,{children:`#ffffff`}),` and `,c.jsx(t.code,{children:`#000000`}),` (near the ~4.58:1
theoretical dual-surface ceiling; 7:1 against both simultaneously is mathematically impossible).`]}),`
`,c.jsxs(t.li,{children:[`Dark `,c.jsx(t.code,{children:`text`}),` roles target ~4.7:1 against `,c.jsx(t.code,{children:`#171717`}),` (the stricter dark surface).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`border`}),` / `,c.jsx(t.code,{children:`outline`}),` roles enforce >= 3.2:1 / 3.5:1 in light and dark modes, strengthened to
4.5:1 / 5.5:1 in high-contrast modes.`]}),`
`,c.jsx(t.li,{children:`All 576 emitted (rounded) tokens stay strictly inside the sRGB gamut.`}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h2,{id:`consumer-override-workflow`,children:`Consumer Override Workflow`}),`
`,c.jsxs(t.p,{children:[`The palette generator and base `,c.jsx(t.code,{children:`palette.json`}),` are shipped inside the npm package under
`,c.jsx(t.code,{children:`dist/tools/`}),`.`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[`Create a `,c.jsx(t.code,{children:`palette.local.json`}),` file in your project (do not edit library files):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
    "tint": { "hue": 255, "chroma": 0.01 },
    "colors": [{ "name": "red", "oklch": [0.58, 0.19, 25] }]
}
`})}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[`Run the generator with `,c.jsx(t.code,{children:`--out`}),` pointing to your own stylesheet (defaults to dry-run on stdout):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`node node_modules/@wtasnorg/ui/dist/tools/generate-color-palette.mjs \\
  --execute \\
  --local ./palette.local.json \\
  --out ./src/styles/colors.css
`})}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsx(t.p,{children:`Drift check (no mutation):`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`node node_modules/@wtasnorg/ui/dist/tools/generate-color-palette.mjs \\
  --local ./palette.local.json | diff -u ./src/styles/colors.css -
`})}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Inside this repository, run `,c.jsx(t.code,{children:`npm run generate:colors`}),` (dry-run) or
`,c.jsx(t.code,{children:`npm run generate:colors -- --execute`}),` to regenerate `,c.jsx(t.code,{children:`src/packages/ui/src/styles/colors.generated.css`}),`.`]})]})}function s(n={}){let{wrapper:t}={...r(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(i,{...n})}):i(n)}var c;function l(){return(l=n((()=>{c=e(),t(),o()})))()}l();export{s as default};