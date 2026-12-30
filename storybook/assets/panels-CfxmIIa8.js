import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,a,j as r,o}from"./blocks-DPnGXXjX.js";import{t as e}from"./jsx-runtime-CKGfaFLx.js";function i(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...r(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`Guides/Panels & Docking`}),`
`,c.jsx(t.h1,{id:`panels--docking`,children:`Panels & Docking`}),`
`,c.jsxs(t.p,{children:[`Container and block-level components in `,c.jsx(t.code,{children:`@wtasnorg/ui`}),` support an opt-in `,c.jsx(t.code,{children:`panel`}),` prop that adds window-like controls `,c.jsx(t.strong,{children:`per component instance`}),` with zero extra DOM or runtime overhead when omitted.`]}),`
`,c.jsx(t.h2,{id:`supported-capabilities`,children:`Supported Capabilities`}),`
`,c.jsxs(t.table,{children:[c.jsx(t.thead,{children:c.jsxs(t.tr,{children:[c.jsx(t.th,{children:`Flag`}),c.jsx(t.th,{children:`Effect`})]})}),c.jsxs(t.tbody,{children:[c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`floatable`})}),c.jsx(t.td,{children:`Detaches into a fixed-position, header-draggable floating panel (clamped to viewport bounds).`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`fixed: "left" | "right"`})}),c.jsxs(t.td,{children:[`Pins the panel as a viewport edge rail with configurable `,c.jsx(t.code,{children:`dockWidth`}),` (default: `,c.jsx(t.code,{children:`"20rem"`}),`).`]})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`maximizable`})}),c.jsxs(t.td,{children:[`Expands to fill the viewport (`,c.jsx(t.code,{children:`Escape`}),` restores the prior placement).`]})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`minimizable`})}),c.jsxs(t.td,{children:[`Collapses the panel to its topbar height (`,c.jsx(t.code,{children:`h-auto self-start`}),`) while keeping child state mounted.`]})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`closeable`})}),c.jsxs(t.td,{children:[`Hides (`,c.jsx(t.code,{children:`return null`}),`) the panel cleanly.`]})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`resizable`})}),c.jsxs(t.td,{children:[`Enables opt-in edge/corner and keyboard resizing (stored `,c.jsx(t.code,{children:`size`}),` persists across reloads).`]})]})]})]}),`
`,c.jsxs(t.p,{children:[`Passing `,c.jsx(t.code,{children:`panel={true}`}),` enables `,c.jsx(t.code,{children:`floatable`}),`, `,c.jsx(t.code,{children:`maximizable`}),`, `,c.jsx(t.code,{children:`minimizable`}),`, and `,c.jsx(t.code,{children:`closeable`}),` with default settings (resizing remains opt-in). Passing `,c.jsx(t.code,{children:`panel={false}`}),` or omitting it renders the component normally.`]}),`
`,c.jsxs(t.h2,{id:`components-with-built-in-panel-prop`,children:[`Components With Built-In `,c.jsx(t.code,{children:`panel`}),` Prop`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Primitives:`}),` `,c.jsx(t.code,{children:`Card`}),`, `,c.jsx(t.code,{children:`Section`}),`, `,c.jsx(t.code,{children:`Container`}),`, `,c.jsx(t.code,{children:`Grid`}),`, `,c.jsx(t.code,{children:`Stack`}),`, `,c.jsx(t.code,{children:`Alert`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Blocks:`}),` `,c.jsx(t.code,{children:`AspectRatio`}),`, `,c.jsx(t.code,{children:`ScrollArea`}),`, `,c.jsx(t.code,{children:`Calendar`}),`, `,c.jsx(t.code,{children:`Accordion`}),`, `,c.jsx(t.code,{children:`Tabs`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Layouts:`}),` `,c.jsx(t.code,{children:`HeroSection`}),`, `,c.jsx(t.code,{children:`FeatureSection`}),`, `,c.jsx(t.code,{children:`CardGridSection`}),`, `,c.jsx(t.code,{children:`BlogGridSection`}),`, `,c.jsx(t.code,{children:`TestimonialSection`}),`, `,c.jsx(t.code,{children:`CTASection`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Features & Forms:`}),` `,c.jsx(t.code,{children:`BeverageHeroFeature`}),`, `,c.jsx(t.code,{children:`ProductSideScrollFeature`}),`, `,c.jsx(t.code,{children:`ContactUsFeature`}),`, `,c.jsx(t.code,{children:`ContactForm`})]}),`
`]}),`
`,c.jsxs(t.p,{children:[`For custom markup, wrap children directly in `,c.jsx(t.code,{children:`<PanelFrame>`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`import { Card, CardHeader, CardTitle, PanelDockProvider } from "@wtasnorg/ui";

export function Dashboard() {
    return (
        <PanelDockProvider>
            <Card
                panel={{
                    title: "Revenue",
                    floatable: true,
                    fixed: "right",
                    maximizable: true,
                    minimizable: true,
                    closeable: true,
                }}
            >
                <CardHeader>
                    <CardTitle>$48,290</CardTitle>
                </CardHeader>
            </Card>
        </PanelDockProvider>
    );
}
`})}),`
`,c.jsxs(t.h2,{id:`floating-footer-dock-paneldockprovider--paneldocktray`,children:[`Floating Footer Dock (`,c.jsx(t.code,{children:`PanelDockProvider`}),` & `,c.jsx(t.code,{children:`PanelDockTray`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Wrap any area in `,c.jsx(t.code,{children:`<PanelDockProvider>`}),` to collect minimized and closed panels into a floating footer menu:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Hidden automatically when no panels are minimized or closed.`}),`
`,c.jsxs(t.li,{children:[`Displays direct restore buttons when a status group has fewer than `,c.jsx(t.code,{children:`groupThreshold`}),` items (default: `,c.jsx(t.code,{children:`2`}),`).`]}),`
`,c.jsxs(t.li,{children:[`When `,c.jsx(t.strong,{children:`2 or more`}),` panels are minimized or closed, collapses that group into an expandable upward drawer (`,c.jsx(t.code,{children:`Minimized (N)`}),` / `,c.jsx(t.code,{children:`Closed (N)`}),`) built on `,c.jsx(t.code,{children:`Popover`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`event-callbacks--error-notifications`,children:`Event Callbacks & Error Notifications`}),`
`,c.jsxs(t.p,{children:[`Pass a `,c.jsx(t.code,{children:`callbacks`}),` object inside `,c.jsx(t.code,{children:`panel`}),` (or on `,c.jsx(t.code,{children:`PanelFrame`}),`) to hook into user actions. Callbacks may return a `,c.jsx(t.code,{children:`Promise`}),` (e.g. persisting state to a server). If any callback throws synchronously or rejects asynchronously, `,c.jsx(t.code,{children:`PanelFrame`}),` displays a destructive library `,c.jsx(t.code,{children:`Toast`}),` notification—even after `,c.jsx(t.code,{children:`onPanelClose`}),` hides the panel.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`<Card
    panel={{
        title: "Revenue",
        minimizable: true,
        closeable: true,
        errorToastTitle: "Could not save panel state",
        callbacks: {
            onPanelMinimize: async () => {
                await api.savePanel({ id: "revenue", minimized: true });
            },
            onPanelMaximize: async () => {
                await api.savePanel({ id: "revenue", maximized: true });
            },
            onPanelRestore: (from) => console.log("Restored from", from),
            onPanelClose: async () => {
                await api.savePanel({ id: "revenue", closed: true });
            },
            onPanelFloat: () => {},
            onPanelDockLeft: () => {},
            onPanelDockRight: () => {},
            onPanelDockInline: () => {},
            onPanelMove: (pos) => console.log("Moved to", pos),
            onPanelResize: (size) => console.log("Resized to", size),
            onPanelError: (err, event) => console.error(event, err),
        },
    }}
>
    ...
</Card>
`})})]})}function s(n={}){let{wrapper:t}={...r(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(i,{...n})}):i(n)}var c;function l(){return(l=n((()=>{c=e(),t(),o()})))()}l();export{s as default};