import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,P as n}from"./iframe-Dpyg3pUJ.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,t as a}from"./component-meta-CJ1Aa4d6.js";import{c as o,o as s,s as c}from"./PanelFrame-xPLl2Qp0.js";import{a as l,c as u,i as d,n as f,o as p,r as m,s as h,t as g}from"./LayerFrame-COyyjAU0.js";var _,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{t(),i(),h(),d(),o(),_=r(),n(),{expect:v,userEvent:y,within:b}=__STORYBOOK_MODULE_TEST__,x={title:`Components/LayerFrame`,component:g,parameters:{status:a.status.LayerFrame,layout:`padded`}},S={render:()=>_.jsx(`div`,{className:`mx-auto max-w-xl`,children:_.jsx(g,{title:`Layers`,className:`h-64`,children:_.jsxs(m,{children:[_.jsxs(f,{layerId:`overview`,label:`Overview`,className:`bg-sky-50 p-6`,children:[_.jsx(`h3`,{className:`text-base font-semibold text-sky-900`,children:`Overview Layer`}),_.jsx(`p`,{className:`mt-2 text-sm text-sky-800`,children:`First subcontainer layered via z-index inside the component.`})]}),_.jsxs(f,{layerId:`details`,label:`Details`,className:`bg-amber-50 p-6`,children:[_.jsx(`h3`,{className:`text-base font-semibold text-amber-900`,children:`Details Layer`}),_.jsx(`p`,{className:`mt-2 text-sm text-amber-800`,children:`Second subcontainer promoted above siblings when cycled.`})]}),_.jsxs(f,{layerId:`metrics`,label:`Metrics`,className:`bg-emerald-50 p-6`,children:[_.jsx(`h3`,{className:`text-base font-semibold text-emerald-900`,children:`Metrics Layer`}),_.jsx(`p`,{className:`mt-2 text-sm text-emerald-800`,children:`Third subcontainer accessible via Previous/Next or the Drawer.`})]})]})})}),play:async({canvasElement:e})=>{let t=b(e);await v(e.querySelector(`[data-layer-id="overview"]`)).toHaveAttribute(`data-layer-active`,`true`),await y.click(t.getByRole(`button`,{name:`Next layer`})),await v(e.querySelector(`[data-layer-id="details"]`)).toHaveAttribute(`data-layer-active`,`true`),await y.click(t.getByRole(`button`,{name:`Toggle layer drawer`}));let n=e.querySelector(`[data-layer-drawer]`);await v(n).not.toBeNull(),await y.click(t.getByRole(`button`,{name:/Metrics/i})),await v(e.querySelector(`[data-layer-id="metrics"]`)).toHaveAttribute(`data-layer-active`,`true`)}},C={render:()=>{let e=u([`step-1`,`step-2`,`step-3`],{loop:!1}),t=p(e.activeIndex,e.activeIndex,3);return _.jsx(`div`,{className:`mx-auto max-w-xl`,children:_.jsxs(g,{title:`Wizard Layers`,loop:!1,className:`h-56`,children:[_.jsx(()=>{let e=l();return _.jsxs(`span`,{className:`sr-only`,children:[`Active `,e.activeId,` z:`,t]})},{}),_.jsxs(m,{children:[_.jsx(f,{layerId:`step-1`,label:`Step 1`,className:`bg-neutral-50 p-6`,children:_.jsx(`p`,{className:`text-sm font-medium`,children:`Step 1 (Previous disabled)`})}),_.jsx(f,{layerId:`step-2`,label:`Step 2`,className:`bg-neutral-100 p-6`,children:_.jsx(`p`,{className:`text-sm font-medium`,children:`Step 2`})}),_.jsx(f,{layerId:`step-3`,label:`Step 3`,className:`bg-neutral-200 p-6`,children:_.jsx(`p`,{className:`text-sm font-medium`,children:`Step 3 (Next disabled)`})})]})]})})}},w={render:()=>_.jsxs(s,{children:[_.jsx(`div`,{className:`mx-auto max-w-xl`,children:_.jsx(g,{title:`Layered Panel`,panel:{floatable:!0,fixed:`right`,defaultPlacement:`normal`,minimizable:!0,maximizable:!0,closeable:!0},className:`h-72`,children:_.jsxs(m,{children:[_.jsxs(f,{layerId:`canvas`,label:`Canvas`,className:`bg-indigo-50 p-6`,children:[_.jsx(`h3`,{className:`text-base font-semibold text-indigo-900`,children:`Canvas`}),_.jsx(`p`,{className:`mt-2 text-sm text-indigo-800`,children:`Layer controls live in the center of the unified PanelFrame top bar.`})]}),_.jsxs(f,{layerId:`inspector`,label:`Inspector`,className:`bg-rose-50 p-6`,children:[_.jsx(`h3`,{className:`text-base font-semibold text-rose-900`,children:`Inspector`}),_.jsx(`p`,{className:`mt-2 text-sm text-rose-800`,children:`Float, minimize, maximize, dock, or close while preserving the active layer.`})]}),_.jsxs(f,{layerId:`history`,label:`History`,className:`bg-teal-50 p-6`,children:[_.jsx(`h3`,{className:`text-base font-semibold text-teal-900`,children:`History`}),_.jsx(`p`,{className:`mt-2 text-sm text-teal-800`,children:`Press Escape while the drawer is open inside a maximized panel to close the drawer first.`})]})]})})}),_.jsx(c,{})]}),play:async({canvasElement:e})=>{let t=b(e);await v(e.querySelectorAll(`[data-panel-header]`).length).toBe(1),await v(e.querySelectorAll(`[data-layer-header]`).length).toBe(0),await y.click(t.getByRole(`button`,{name:`Next layer`})),await v(e.querySelector(`[data-layer-id="inspector"]`)).toHaveAttribute(`data-layer-active`,`true`),await y.click(t.getByRole(`button`,{name:`Minimize panel`})),await v(e.querySelector(`[data-panel-minimized='true']`)).not.toBeNull(),await y.click(t.getByRole(`button`,{name:`Restore panel`})),await v(e.querySelector(`[data-layer-id="inspector"]`)).toHaveAttribute(`data-layer-active`,`true`)}},T=[`Default`,`NonLooping`,`WithPanel`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="mx-auto max-w-xl">
            <LayerFrame title="Layers" className="h-64">
                <LayerStack>
                    <LayerItem layerId="overview" label="Overview" className="bg-sky-50 p-6">
                        <h3 className="text-base font-semibold text-sky-900">Overview Layer</h3>
                        <p className="mt-2 text-sm text-sky-800">
                            First subcontainer layered via z-index inside the component.
                        </p>
                    </LayerItem>
                    <LayerItem layerId="details" label="Details" className="bg-amber-50 p-6">
                        <h3 className="text-base font-semibold text-amber-900">Details Layer</h3>
                        <p className="mt-2 text-sm text-amber-800">
                            Second subcontainer promoted above siblings when cycled.
                        </p>
                    </LayerItem>
                    <LayerItem layerId="metrics" label="Metrics" className="bg-emerald-50 p-6">
                        <h3 className="text-base font-semibold text-emerald-900">Metrics Layer</h3>
                        <p className="mt-2 text-sm text-emerald-800">
                            Third subcontainer accessible via Previous/Next or the Drawer.
                        </p>
                    </LayerItem>
                </LayerStack>
            </LayerFrame>
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvasElement.querySelector('[data-layer-id="overview"]')).toHaveAttribute(
            "data-layer-active",
            "true",
        );

        await userEvent.click(canvas.getByRole("button", { name: "Next layer" }));
        await expect(canvasElement.querySelector('[data-layer-id="details"]')).toHaveAttribute(
            "data-layer-active",
            "true",
        );

        await userEvent.click(canvas.getByRole("button", { name: "Toggle layer drawer" }));
        const drawer = canvasElement.querySelector("[data-layer-drawer]");
        await expect(drawer).not.toBeNull();

        await userEvent.click(canvas.getByRole("button", { name: /Metrics/i }));
        await expect(canvasElement.querySelector('[data-layer-id="metrics"]')).toHaveAttribute(
            "data-layer-active",
            "true",
        );
    },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
    render: () => {
        const helperState = useLayerState(["step-1", "step-2", "step-3"], { loop: false });
        const sampleZ = computeLayerZIndex(helperState.activeIndex, helperState.activeIndex, 3);
        const ContextProbe = () => {
            const ctx = useLayerContext();
            return (
                <span className="sr-only">
                    Active {ctx.activeId} z:{sampleZ}
                </span>
            );
        };
        return (
            <div className="mx-auto max-w-xl">
                <LayerFrame title="Wizard Layers" loop={false} className="h-56">
                    <ContextProbe />
                    <LayerStack>
                        <LayerItem layerId="step-1" label="Step 1" className="bg-neutral-50 p-6">
                            <p className="text-sm font-medium">Step 1 (Previous disabled)</p>
                        </LayerItem>
                        <LayerItem layerId="step-2" label="Step 2" className="bg-neutral-100 p-6">
                            <p className="text-sm font-medium">Step 2</p>
                        </LayerItem>
                        <LayerItem layerId="step-3" label="Step 3" className="bg-neutral-200 p-6">
                            <p className="text-sm font-medium">Step 3 (Next disabled)</p>
                        </LayerItem>
                    </LayerStack>
                </LayerFrame>
            </div>
        );
    },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
    render: () => (
        <PanelDockProvider>
            <div className="mx-auto max-w-xl">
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
                    className="h-72"
                >
                    <LayerStack>
                        <LayerItem layerId="canvas" label="Canvas" className="bg-indigo-50 p-6">
                            <h3 className="text-base font-semibold text-indigo-900">Canvas</h3>
                            <p className="mt-2 text-sm text-indigo-800">
                                Layer controls live in the center of the unified PanelFrame top bar.
                            </p>
                        </LayerItem>
                        <LayerItem layerId="inspector" label="Inspector" className="bg-rose-50 p-6">
                            <h3 className="text-base font-semibold text-rose-900">Inspector</h3>
                            <p className="mt-2 text-sm text-rose-800">
                                Float, minimize, maximize, dock, or close while preserving the
                                active layer.
                            </p>
                        </LayerItem>
                        <LayerItem layerId="history" label="History" className="bg-teal-50 p-6">
                            <h3 className="text-base font-semibold text-teal-900">History</h3>
                            <p className="mt-2 text-sm text-teal-800">
                                Press Escape while the drawer is open inside a maximized panel to
                                close the drawer first.
                            </p>
                        </LayerItem>
                    </LayerStack>
                </LayerFrame>
            </div>
            <PanelDockTray />
        </PanelDockProvider>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        // Unified single top bar
        await expect(canvasElement.querySelectorAll("[data-panel-header]").length).toBe(1);
        await expect(canvasElement.querySelectorAll("[data-layer-header]").length).toBe(0);

        // Cycle layer, minimize, restore -> active layer preserved
        await userEvent.click(canvas.getByRole("button", { name: "Next layer" }));
        await expect(canvasElement.querySelector('[data-layer-id="inspector"]')).toHaveAttribute(
            "data-layer-active",
            "true",
        );

        await userEvent.click(canvas.getByRole("button", { name: "Minimize panel" }));
        await expect(canvasElement.querySelector("[data-panel-minimized='true']")).not.toBeNull();

        await userEvent.click(canvas.getByRole("button", { name: "Restore panel" }));
        await expect(canvasElement.querySelector('[data-layer-id="inspector"]')).toHaveAttribute(
            "data-layer-active",
            "true",
        );
    },
}`,...w.parameters?.docs?.source}}}})))()}E();export{S as Default,C as NonLooping,w as WithPanel,T as __namedExportsOrder,x as default};