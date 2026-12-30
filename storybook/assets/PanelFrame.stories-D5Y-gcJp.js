import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{M,N,P}from"./iframe-CZsiiij6.js";import{t}from"./jsx-runtime-CKGfaFLx.js";import{n as p,t as s}from"./component-meta-4TWt4MV7.js";import{o,t as l}from"./Button-CH8r3Glx.js";import{n as u,t as d}from"./panelFrame.wrap-B-5dEHxb.js";import{a as f,c,n as m,o as h,r,t as _}from"./Card-Choc2Db8.js";import{r as v,t as y}from"./Grid-Bz5qF8QA.js";import{r as b,t as x}from"./PanelDock-Bd7sJdFS.js";import{i,n as C,r as w,t as ee}from"./LayerFrame-OrQbrL8A.js";import{a as te,i as T,r as E,t as D}from"./PanelFrame-CD6-FvDQ.js";import{a as O,n as k,r as A,t as j}from"./Alert-CS9mA3o-.js";import{n as e,t as g}from"./Calendar-DSpqF62T.js";var S,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=n((()=>{N(),S=a(M(),1),p(),O(),o(),e(),c(),v(),i(),b(),E(),d(),F=t(),P(),{expect:I,userEvent:L,within:R}=__STORYBOOK_MODULE_TEST__,z={title:`Components/PanelFrame`,component:D,parameters:{status:s.status.PanelFrame,layout:`padded`},args:{title:`Inspector panel`,floatable:!0,maximizable:!0,minimizable:!0,closeable:!0,children:F.jsx(`div`,{className:`p-4 text-sm text-neutral-600 dark:text-neutral-300`,children:`Use the toolbar controls to float, maximize, minimize, or close this panel.`})}},B={play:async({canvasElement:a})=>{let n=R(a);await L.click(n.getByRole(`button`,{name:`Minimize panel`})),await I(a.querySelector(`[data-panel-minimized='true']`)).not.toBeNull(),await L.click(n.getByRole(`button`,{name:`Restore panel`})),await I(a.querySelector(`[data-panel-minimized='true']`)).toBeNull()}},V={args:{title:`Floating widget (drag header)`,floatable:!0,maximizable:!0,minimizable:!0,closeable:!0,defaultPlacement:`floating`,defaultPosition:{x:48,y:48},frameClassName:`w-80`,children:F.jsx(`div`,{className:`p-4 text-sm text-neutral-600 dark:text-neutral-300`,children:`Drag this header bar to move the panel anywhere inside the viewport.`})}},H={args:{title:`Right sidebar`,fixed:`right`,dockWidth:320,floatable:!0,maximizable:!0,minimizable:!0,closeable:!0}},U={args:{title:`Left navigation`,fixed:`left`,dockWidth:280,minimizable:!0,closeable:!0}},W={args:{title:`Collapsed by default`,minimizable:!0,defaultMinimized:!0,closeable:!0}},G={render:()=>F.jsxs(_,{panel:{title:`Summary Card`,floatable:!0,maximizable:!0,minimizable:!0,closeable:!0},className:`max-w-md border-0 shadow-none`,children:[F.jsxs(f,{children:[F.jsx(h,{children:`Weekly metrics`}),F.jsx(r,{children:`Detach, collapse, maximize, or hide this card.`})]}),F.jsx(m,{className:`pt-4`,children:F.jsx(`p`,{className:`text-sm text-neutral-600 dark:text-neutral-300`,children:`Active users increased by 18% this week.`})})]})},K={render:()=>{let[a,n]=S.useState(!1);return F.jsxs(`div`,{className:`space-y-4`,children:[a?F.jsx(l,{size:`sm`,onClick:()=>n(!1),children:`Restore panel`}):null,F.jsx(D,{title:`Controlled panel`,floatable:!0,maximizable:!0,minimizable:!0,closeable:!0,closed:a,onClosedChange:n,frameClassName:`max-w-md`,children:F.jsxs(`div`,{className:`p-4 text-sm text-neutral-600 dark:text-neutral-300`,children:[`Close this panel using the `,F.jsx(`strong`,{children:`×`}),` button, then bring it back with the external Restore button.`]})})]})}},q={name:`Board (Independent Panel Flags)`,render:()=>F.jsx(x,{children:F.jsxs(`div`,{className:`space-y-4`,children:[F.jsxs(j,{variant:`info`,panel:{title:`Status Notice`,minimizable:!0,closeable:!0},children:[F.jsx(A,{children:`Per-instance panel controls`}),F.jsx(k,{children:`Minimize or close any widget to send its restore trigger to the floating footer dock.`})]}),F.jsxs(y,{cols:3,gap:`default`,children:[F.jsxs(_,{panel:{title:`Revenue (all flags)`,floatable:!0,maximizable:!0,minimizable:!0,closeable:!0},className:`border-0 shadow-none`,children:[F.jsxs(f,{children:[F.jsx(h,{children:`$48,290`}),F.jsx(r,{children:`Monthly recurring revenue`})]}),F.jsx(m,{className:`pt-2 text-sm text-neutral-600 dark:text-neutral-300`,children:`Float, maximize, minimize, or hide this card.`})]}),F.jsxs(_,{className:`h-full`,children:[F.jsxs(f,{children:[F.jsx(h,{children:`Static Card`}),F.jsx(r,{children:`No panel prop — zero extra DOM`})]}),F.jsx(m,{className:`pt-2 text-sm text-neutral-600 dark:text-neutral-300`,children:`Stays fixed inline with no toolbar chrome.`})]}),F.jsx(g,{panel:{title:`Schedule (minimizable + closeable)`,minimizable:!0,closeable:!0}})]})]})})},J={render:()=>{let a=u({title:`Wrapped helper`,minimizable:!0});return te(a,F.jsx(`div`,{className:T({mode:`normal`}),children:F.jsxs(`div`,{className:`p-4 text-sm text-neutral-600 dark:text-neutral-300`,children:[`Rendered via `,F.jsx(`code`,{children:`resolvePanelConfig`}),`, `,F.jsx(`code`,{children:`panelFrameVariants`}),`, and `,F.jsx(`code`,{children:`wrapWithPanelFrame`}),`.`]})}))}},Y={name:`Callbacks & Error Toast`,args:{title:`Server-synced panel`,floatable:!0,maximizable:!0,minimizable:!0,closeable:!0,errorToastTitle:`Failed to save panel state`,callbacks:{onPanelMinimize:async()=>{throw Error(`Server returned 503 while saving minimized state.`)},onPanelClose:async()=>{throw Error(`Could not persist close event to server.`)}},children:F.jsxs(`div`,{className:`p-4 text-sm text-neutral-600 dark:text-neutral-300`,children:[`Click `,F.jsx(`strong`,{children:`Minimize`}),` or `,F.jsx(`strong`,{children:`Close`}),` to trigger a simulated async error and see the built-in destructive Toast notification.`]})},play:async({canvasElement:a})=>{let n=R(a),M=R(document.body);await L.click(n.getByRole(`button`,{name:`Minimize panel`})),await I(await M.findByText(`Failed to save panel state`,{exact:!0})).toBeVisible(),await I(M.getByText(`Server returned 503 while saving minimized state.`,{exact:!0})).toBeVisible()}},X={render:()=>F.jsx(x,{children:F.jsx(ee,{title:`Layered Panel`,panel:{floatable:!0,fixed:`right`,defaultPlacement:`normal`,minimizable:!0,maximizable:!0,closeable:!0},className:`h-64 max-w-xl`,children:F.jsxs(w,{children:[F.jsxs(C,{layerId:`layer-1`,label:`Overview`,className:`bg-sky-50 p-5`,children:[F.jsx(`p`,{className:`text-sm font-semibold text-sky-900`,children:`Overview`}),F.jsx(`p`,{className:`mt-1 text-xs text-sky-800`,children:`Layer controls share the center of the PanelFrame top bar.`})]}),F.jsxs(C,{layerId:`layer-2`,label:`Details`,className:`bg-amber-50 p-5`,children:[F.jsx(`p`,{className:`text-sm font-semibold text-amber-900`,children:`Details`}),F.jsx(`p`,{className:`mt-1 text-xs text-amber-800`,children:`Cycle layers with Next/Previous or jump directly from the Drawer.`})]})]})})})},Z={args:{title:`Resizable Inspector`,floatable:!0,fixed:`right`,defaultPlacement:`normal`,maximizable:!0,minimizable:!0,closeable:!0,resizable:!0,frameClassName:`w-80`,children:F.jsx(`div`,{className:`p-4 text-sm text-neutral-600 dark:text-neutral-300`,children:`Drag the inline-end edge, bottom edge, or bottom-end corner to resize. Focus a resize separator and use Arrow keys, Shift+Arrow, Home, or End.`})},play:async({canvasElement:a})=>{let n=R(a),M=n.getByRole(`separator`,{name:`Resize Resizable Inspector width`});await I(M).toBeVisible(),await I(n.getByRole(`separator`,{name:`Resize Resizable Inspector height`})).toBeVisible(),M.focus(),await L.keyboard(`{ArrowRight}`);let N=a.querySelector(`[data-panel-mode='normal']`);await I(N).not.toBeNull(),await I(Number.parseInt(N.style.width,10)).toBeGreaterThan(0)}},Q=[`Default`,`Floating`,`RightFixed`,`LeftFixed`,`Minimized`,`CardWithPanelProp`,`ControlledRestore`,`DashboardBoard`,`HelperUtilities`,`WithCallbacksAndErrorToast`,`WithLayers`,`Resizable`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole("button", { name: "Minimize panel" }));
        await expect(canvasElement.querySelector("[data-panel-minimized='true']")).not.toBeNull();

        await userEvent.click(canvas.getByRole("button", { name: "Restore panel" }));
        await expect(canvasElement.querySelector("[data-panel-minimized='true']")).toBeNull();
    },
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
    args: {
        title: "Floating widget (drag header)",
        floatable: true,
        maximizable: true,
        minimizable: true,
        closeable: true,
        defaultPlacement: "floating",
        defaultPosition: { x: 48, y: 48 },
        frameClassName: "w-80",
        children: (
            <div className="p-4 text-sm text-neutral-600 dark:text-neutral-300">
                Drag this header bar to move the panel anywhere inside the viewport.
            </div>
        ),
    },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
    args: {
        title: "Right sidebar",
        fixed: "right",
        dockWidth: 320,
        floatable: true,
        maximizable: true,
        minimizable: true,
        closeable: true,
    },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
    args: {
        title: "Left navigation",
        fixed: "left",
        dockWidth: 280,
        minimizable: true,
        closeable: true,
    },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
    args: {
        title: "Collapsed by default",
        minimizable: true,
        defaultMinimized: true,
        closeable: true,
    },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
    render: () => (
        <Card
            panel={{
                title: "Summary Card",
                floatable: true,
                maximizable: true,
                minimizable: true,
                closeable: true,
            }}
            className="max-w-md border-0 shadow-none"
        >
            <CardHeader>
                <CardTitle>Weekly metrics</CardTitle>
                <CardDescription>Detach, collapse, maximize, or hide this card.</CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
                <p className="text-sm text-neutral-600 dark:text-neutral-300">
                    Active users increased by 18% this week.
                </p>
            </CardContent>
        </Card>
    ),
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
    render: () => {
        const [closed, setClosed] = React.useState(false);

        return (
            <div className="space-y-4">
                {closed ? (
                    <Button size="sm" onClick={() => setClosed(false)}>
                        Restore panel
                    </Button>
                ) : null}

                <PanelFrame
                    title="Controlled panel"
                    floatable
                    maximizable
                    minimizable
                    closeable
                    closed={closed}
                    onClosedChange={setClosed}
                    frameClassName="max-w-md"
                >
                    <div className="p-4 text-sm text-neutral-600 dark:text-neutral-300">
                        Close this panel using the <strong>×</strong> button, then bring it back
                        with the external Restore button.
                    </div>
                </PanelFrame>
            </div>
        );
    },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
    name: "Board (Independent Panel Flags)",
    render: () => (
        <PanelDockProvider>
            <div className="space-y-4">
                <Alert
                    variant="info"
                    panel={{ title: "Status Notice", minimizable: true, closeable: true }}
                >
                    <AlertTitle>Per-instance panel controls</AlertTitle>
                    <AlertDescription>
                        Minimize or close any widget to send its restore trigger to the floating
                        footer dock.
                    </AlertDescription>
                </Alert>

                <Grid cols={3} gap="default">
                    <Card
                        panel={{
                            title: "Revenue (all flags)",
                            floatable: true,
                            maximizable: true,
                            minimizable: true,
                            closeable: true,
                        }}
                        className="border-0 shadow-none"
                    >
                        <CardHeader>
                            <CardTitle>$48,290</CardTitle>
                            <CardDescription>Monthly recurring revenue</CardDescription>
                        </CardHeader>
                        <CardContent className="pt-2 text-sm text-neutral-600 dark:text-neutral-300">
                            Float, maximize, minimize, or hide this card.
                        </CardContent>
                    </Card>

                    <Card className="h-full">
                        <CardHeader>
                            <CardTitle>Static Card</CardTitle>
                            <CardDescription>No panel prop — zero extra DOM</CardDescription>
                        </CardHeader>
                        <CardContent className="pt-2 text-sm text-neutral-600 dark:text-neutral-300">
                            Stays fixed inline with no toolbar chrome.
                        </CardContent>
                    </Card>

                    <Calendar
                        panel={{
                            title: "Schedule (minimizable + closeable)",
                            minimizable: true,
                            closeable: true,
                        }}
                    />
                </Grid>
            </div>
        </PanelDockProvider>
    ),
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
    render: () => {
        const config = resolvePanelConfig({ title: "Wrapped helper", minimizable: true });
        return wrapWithPanelFrame(
            config,
            <div className={panelFrameVariants({ mode: "normal" })}>
                <div className="p-4 text-sm text-neutral-600 dark:text-neutral-300">
                    Rendered via <code>resolvePanelConfig</code>, <code>panelFrameVariants</code>,
                    and <code>wrapWithPanelFrame</code>.
                </div>
            </div>,
        );
    },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
    name: "Callbacks & Error Toast",
    args: {
        title: "Server-synced panel",
        floatable: true,
        maximizable: true,
        minimizable: true,
        closeable: true,
        errorToastTitle: "Failed to save panel state",
        callbacks: {
            onPanelMinimize: async () => {
                throw new Error("Server returned 503 while saving minimized state.");
            },
            onPanelClose: async () => {
                throw new Error("Could not persist close event to server.");
            },
        },
        children: (
            <div className="p-4 text-sm text-neutral-600 dark:text-neutral-300">
                Click <strong>Minimize</strong> or <strong>Close</strong> to trigger a simulated
                async error and see the built-in destructive Toast notification.
            </div>
        ),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const body = within(document.body);

        await userEvent.click(canvas.getByRole("button", { name: "Minimize panel" }));
        await expect(
            await body.findByText("Failed to save panel state", { exact: true }),
        ).toBeVisible();
        await expect(
            body.getByText("Server returned 503 while saving minimized state.", { exact: true }),
        ).toBeVisible();
    },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
    render: () => (
        <PanelDockProvider>
            <LayerFrame
                title="Layered Panel"
                panel={{
                    floatable: true,
                    fixed: "right",
                    defaultPlacement: "normal",
                    minimizable: true,
                    maximizable: true,
                    closeable: true,
                }}
                className="h-64 max-w-xl"
            >
                <LayerStack>
                    <LayerItem layerId="layer-1" label="Overview" className="bg-sky-50 p-5">
                        <p className="text-sm font-semibold text-sky-900">Overview</p>
                        <p className="mt-1 text-xs text-sky-800">
                            Layer controls share the center of the PanelFrame top bar.
                        </p>
                    </LayerItem>
                    <LayerItem layerId="layer-2" label="Details" className="bg-amber-50 p-5">
                        <p className="text-sm font-semibold text-amber-900">Details</p>
                        <p className="mt-1 text-xs text-amber-800">
                            Cycle layers with Next/Previous or jump directly from the Drawer.
                        </p>
                    </LayerItem>
                </LayerStack>
            </LayerFrame>
        </PanelDockProvider>
    ),
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
    args: {
        title: "Resizable Inspector",
        floatable: true,
        fixed: "right",
        defaultPlacement: "normal",
        maximizable: true,
        minimizable: true,
        closeable: true,
        resizable: true,
        frameClassName: "w-80",
        children: (
            <div className="p-4 text-sm text-neutral-600 dark:text-neutral-300">
                Drag the inline-end edge, bottom edge, or bottom-end corner to resize. Focus a
                resize separator and use Arrow keys, Shift+Arrow, Home, or End.
            </div>
        ),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const widthHandle = canvas.getByRole("separator", {
            name: "Resize Resizable Inspector width",
        });
        await expect(widthHandle).toBeVisible();
        await expect(
            canvas.getByRole("separator", { name: "Resize Resizable Inspector height" }),
        ).toBeVisible();

        widthHandle.focus();
        await userEvent.keyboard("{ArrowRight}");
        const frame = canvasElement.querySelector("[data-panel-mode='normal']") as HTMLElement;
        await expect(frame).not.toBeNull();
        await expect(Number.parseInt(frame.style.width, 10)).toBeGreaterThan(0);
    },
}`,...Z.parameters?.docs?.source}}}})))()}$();export{G as CardWithPanelProp,K as ControlledRestore,q as DashboardBoard,B as Default,V as Floating,J as HelperUtilities,U as LeftFixed,W as Minimized,Z as Resizable,H as RightFixed,Y as WithCallbacksAndErrorToast,X as WithLayers,Q as __namedExportsOrder,z as default};