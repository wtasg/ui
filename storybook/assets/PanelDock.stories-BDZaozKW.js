import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{N as u,P as e}from"./iframe-CZsiiij6.js";import{t}from"./jsx-runtime-CKGfaFLx.js";import{n as m,t as l}from"./component-meta-4TWt4MV7.js";import{a,c,n as s,o,r,t as d}from"./Card-Choc2Db8.js";import{r as f,t as p}from"./Grid-Bz5qF8QA.js";import{i,n as h,r as g,t as _}from"./PanelDock-Bd7sJdFS.js";import{a as v,n as y,r as b,t as x}from"./Alert-CS9mA3o-.js";function S(){let n=i();return C.jsxs(`p`,{className:`text-xs text-neutral-500 dark:text-neutral-400`,children:[`Docked in footer tray: `,C.jsx(`strong`,{children:n?.entries.length??0})]})}var C,w,T,E,D,O,k,A,j;function M(){return(M=n((()=>{u(),m(),v(),c(),f(),g(),C=t(),e(),{expect:w,userEvent:T,within:E}=__STORYBOOK_MODULE_TEST__,D={title:`Components/PanelDock`,component:_,subcomponents:{PanelDockTray:h},parameters:{status:l.status.PanelDock,layout:`padded`},args:{children:null}},O={render:()=>C.jsx(_,{children:C.jsxs(`div`,{className:`space-y-4`,children:[C.jsx(S,{}),C.jsxs(x,{variant:`info`,panel:{title:`Status Notice`,minimizable:!0,closeable:!0},children:[C.jsx(b,{children:`Floating footer dock`}),C.jsx(y,{children:`Minimize or close any panel below to move its restore trigger into the floating footer menu.`})]}),C.jsxs(p,{cols:2,gap:`default`,children:[C.jsxs(d,{panel:{title:`Revenue`,floatable:!0,maximizable:!0,minimizable:!0,closeable:!0},className:`border-0 shadow-none`,children:[C.jsxs(a,{children:[C.jsx(o,{children:`$48,290`}),C.jsx(r,{children:`Monthly recurring revenue`})]}),C.jsx(s,{className:`pt-2 text-sm text-neutral-600 dark:text-neutral-300`,children:`Close or minimize me to see me in the footer dock.`})]}),C.jsxs(d,{panel:{title:`Activity`,minimizable:!0,closeable:!0,defaultMinimized:!0},className:`border-0 shadow-none`,children:[C.jsxs(a,{children:[C.jsx(o,{children:`Recent activity`}),C.jsx(r,{children:`Starts minimized in the footer dock.`})]}),C.jsx(s,{className:`pt-2 text-sm text-neutral-600 dark:text-neutral-300`,children:`12 new deployments completed today.`})]})]})]})})},k={render:()=>C.jsx(_,{showTray:!1,children:C.jsxs(`div`,{className:`space-y-4`,children:[C.jsx(d,{panel:{title:`Custom Tray Panel`,minimizable:!0,closeable:!0,defaultClosed:!0},children:C.jsx(a,{children:C.jsx(o,{children:`Restored!`})})}),C.jsx(h,{})]})})},A={name:`Grouped Drawers (2+ per status)`,render:()=>C.jsx(_,{children:C.jsxs(`div`,{className:`space-y-4`,children:[C.jsx(`p`,{className:`text-sm text-neutral-600 dark:text-neutral-300`,children:`When 2 or more panels are minimized or closed, the floating footer dock groups each status into an expandable drawer.`}),C.jsx(d,{panel:{title:`Metrics`,minimizable:!0,defaultMinimized:!0},className:`border-0 shadow-none`,children:C.jsx(s,{className:`p-4`,children:`Metrics body`})}),C.jsx(d,{panel:{title:`Logs`,minimizable:!0,defaultMinimized:!0},className:`border-0 shadow-none`,children:C.jsx(s,{className:`p-4`,children:`Logs body`})}),C.jsx(d,{panel:{title:`Alerts`,closeable:!0,defaultClosed:!0},className:`border-0 shadow-none`,children:C.jsx(s,{className:`p-4`,children:`Alerts body`})}),C.jsx(d,{panel:{title:`Billing`,closeable:!0,defaultClosed:!0},className:`border-0 shadow-none`,children:C.jsx(s,{className:`p-4`,children:`Billing body`})})]})}),play:async()=>{let n=E(document.body),u=n.getByRole(`region`,{name:`Minimized and closed panels`}),e=E(u);await T.click(e.getByRole(`button`,{name:`Minimized panels (2)`}));let t=document.querySelector(`[data-panel-dock-drawer='minimized']`);await w(t).not.toBeNull(),await T.click(E(t).getByRole(`button`,{name:`Restore Metrics`})),await w(e.getByRole(`button`,{name:`Restore Logs`})).toBeVisible();let[m]=n.getAllByRole(`button`,{name:`Minimize panel`});m&&await T.click(m),await w(e.getByRole(`button`,{name:`Minimized panels (2)`})).toBeVisible()}},j=[`Default`,`StandaloneTray`,`GroupedDrawers`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
    render: () => (
        <PanelDockProvider>
            <div className="space-y-4">
                <DockCountBadge />
                <Alert
                    variant="info"
                    panel={{ title: "Status Notice", minimizable: true, closeable: true }}
                >
                    <AlertTitle>Floating footer dock</AlertTitle>
                    <AlertDescription>
                        Minimize or close any panel below to move its restore trigger into the
                        floating footer menu.
                    </AlertDescription>
                </Alert>

                <Grid cols={2} gap="default">
                    <Card
                        panel={{
                            title: "Revenue",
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
                            Close or minimize me to see me in the footer dock.
                        </CardContent>
                    </Card>

                    <Card
                        panel={{
                            title: "Activity",
                            minimizable: true,
                            closeable: true,
                            defaultMinimized: true,
                        }}
                        className="border-0 shadow-none"
                    >
                        <CardHeader>
                            <CardTitle>Recent activity</CardTitle>
                            <CardDescription>Starts minimized in the footer dock.</CardDescription>
                        </CardHeader>
                        <CardContent className="pt-2 text-sm text-neutral-600 dark:text-neutral-300">
                            12 new deployments completed today.
                        </CardContent>
                    </Card>
                </Grid>
            </div>
        </PanelDockProvider>
    ),
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
    render: () => (
        <PanelDockProvider showTray={false}>
            <div className="space-y-4">
                <Card
                    panel={{
                        title: "Custom Tray Panel",
                        minimizable: true,
                        closeable: true,
                        defaultClosed: true,
                    }}
                >
                    <CardHeader>
                        <CardTitle>Restored!</CardTitle>
                    </CardHeader>
                </Card>
                <PanelDockTray />
            </div>
        </PanelDockProvider>
    ),
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
    name: "Grouped Drawers (2+ per status)",
    render: () => (
        <PanelDockProvider>
            <div className="space-y-4">
                <p className="text-sm text-neutral-600 dark:text-neutral-300">
                    When 2 or more panels are minimized or closed, the floating footer dock groups
                    each status into an expandable drawer.
                </p>
                <Card
                    panel={{ title: "Metrics", minimizable: true, defaultMinimized: true }}
                    className="border-0 shadow-none"
                >
                    <CardContent className="p-4">Metrics body</CardContent>
                </Card>
                <Card
                    panel={{ title: "Logs", minimizable: true, defaultMinimized: true }}
                    className="border-0 shadow-none"
                >
                    <CardContent className="p-4">Logs body</CardContent>
                </Card>
                <Card
                    panel={{ title: "Alerts", closeable: true, defaultClosed: true }}
                    className="border-0 shadow-none"
                >
                    <CardContent className="p-4">Alerts body</CardContent>
                </Card>
                <Card
                    panel={{ title: "Billing", closeable: true, defaultClosed: true }}
                    className="border-0 shadow-none"
                >
                    <CardContent className="p-4">Billing body</CardContent>
                </Card>
            </div>
        </PanelDockProvider>
    ),
    play: async () => {
        const body = within(document.body);
        const tray = body.getByRole("region", { name: "Minimized and closed panels" });
        const trayScope = within(tray);

        await userEvent.click(trayScope.getByRole("button", { name: "Minimized panels (2)" }));
        const minDrawer = document.querySelector("[data-panel-dock-drawer='minimized']");
        await expect(minDrawer).not.toBeNull();
        await userEvent.click(
            within(minDrawer as HTMLElement).getByRole("button", { name: "Restore Metrics" }),
        );
        await expect(trayScope.getByRole("button", { name: "Restore Logs" })).toBeVisible();

        // Re-minimize Metrics so the story ends in its initial grouped state.
        const [metricsMinimize] = body.getAllByRole("button", { name: "Minimize panel" });
        if (metricsMinimize) {
            await userEvent.click(metricsMinimize);
        }
        await expect(trayScope.getByRole("button", { name: "Minimized panels (2)" })).toBeVisible();
    },
}`,...A.parameters?.docs?.source}}}})))()}M();export{O as Default,A as GroupedDrawers,k as StandaloneTray,j as __namedExportsOrder,D as default};