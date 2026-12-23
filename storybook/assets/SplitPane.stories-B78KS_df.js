import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,P as n}from"./iframe-Dpyg3pUJ.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,t as a}from"./component-meta-CJ1Aa4d6.js";import{a as o,i as s,n as c,r as l,t as u}from"./SplitPane-C8u_RYao.js";var d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{t(),i(),l(),d=r(),n(),{expect:f,userEvent:p,within:m}=__STORYBOOK_MODULE_TEST__,h={title:`Components/SplitPane`,component:u,subcomponents:{SplitPanePanel:c},parameters:{status:a.status.SplitPane,layout:`padded`}},g={render:()=>d.jsx(`div`,{className:`h-72 w-full rounded-lg border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900`,children:d.jsxs(u,{orientation:`horizontal`,defaultSizes:[30,70],children:[d.jsxs(c,{id:`sidebar`,minSize:15,maxSize:60,className:`p-4`,children:[d.jsx(`h3`,{className:`text-sm font-semibold`,children:`Sidebar`}),d.jsx(`p`,{className:`mt-1 text-xs text-neutral-500`,children:`Drag the handle or focus it and press Arrow keys.`})]}),d.jsxs(c,{id:`main`,minSize:30,className:`p-4`,children:[d.jsx(`h3`,{className:`text-sm font-semibold`,children:`Main Content`}),d.jsx(`p`,{className:`mt-1 text-xs text-neutral-500`,children:`Responsive split container with min/max constraints and RTL support.`})]})]})}),play:async({canvasElement:e})=>{let t=m(e).getByRole(`separator`);await f(t).toHaveAttribute(`aria-valuenow`,`30`),t.focus(),await p.keyboard(`{ArrowRight}`),await f(t).toHaveAttribute(`aria-valuenow`,`32`)}},_={render:()=>d.jsx(`div`,{className:`h-80 w-full rounded-lg border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900`,children:d.jsxs(u,{orientation:`vertical`,defaultSizes:[65,35],children:[d.jsxs(c,{id:`editor`,minSize:30,className:`p-4`,children:[d.jsx(`h3`,{className:`text-sm font-semibold`,children:`Editor`}),d.jsx(`p`,{className:`mt-1 text-xs text-neutral-500`,children:`Primary working region.`})]}),d.jsxs(c,{id:`terminal`,minSize:15,collapsible:!0,className:`p-4`,children:[d.jsx(`h3`,{className:`text-sm font-semibold`,children:`Terminal (collapsible)`}),d.jsx(`p`,{className:`mt-1 text-xs text-neutral-500`,children:`Drag below threshold or press Home/End to resize quickly.`})]})]})})},v={render:()=>{let e=s([1,2,1],3),t=o([50,50],0,10,[{minSize:20,maxSize:80,collapsible:!1},{minSize:20,maxSize:80,collapsible:!1}]);return d.jsxs(`div`,{className:`space-y-2 font-mono text-xs`,children:[d.jsxs(`div`,{children:[`normalizeSplitSizes([1, 2, 1], 3) = `,JSON.stringify(e)]}),d.jsxs(`div`,{children:[`resizeAdjacentPanes([50, 50], 0, 10, ...) = `,JSON.stringify(t)]})]})}},y={render:()=>d.jsx(`div`,{className:`h-80 w-full rounded-lg border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900`,children:d.jsxs(u,{orientation:`horizontal`,defaultSizes:[20,55,25],children:[d.jsx(c,{id:`files`,minSize:12,className:`p-3 text-xs`,children:d.jsx(`strong`,{children:`Files`})}),d.jsx(c,{id:`workspace`,minSize:30,children:d.jsxs(u,{orientation:`vertical`,defaultSizes:[70,30],children:[d.jsx(c,{id:`canvas`,minSize:30,className:`p-3 text-xs`,children:d.jsx(`strong`,{children:`Canvas`})}),d.jsx(c,{id:`logs`,minSize:15,className:`p-3 text-xs`,children:d.jsx(`strong`,{children:`Logs`})})]})}),d.jsx(c,{id:`inspector`,minSize:15,className:`p-3 text-xs`,children:d.jsx(`strong`,{children:`Inspector`})})]})})},b=[`Horizontal`,`Vertical`,`Helpers`,`ThreePaneNested`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="h-72 w-full rounded-lg border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
            <SplitPane orientation="horizontal" defaultSizes={[30, 70]}>
                <SplitPanePanel id="sidebar" minSize={15} maxSize={60} className="p-4">
                    <h3 className="text-sm font-semibold">Sidebar</h3>
                    <p className="mt-1 text-xs text-neutral-500">
                        Drag the handle or focus it and press Arrow keys.
                    </p>
                </SplitPanePanel>
                <SplitPanePanel id="main" minSize={30} className="p-4">
                    <h3 className="text-sm font-semibold">Main Content</h3>
                    <p className="mt-1 text-xs text-neutral-500">
                        Responsive split container with min/max constraints and RTL support.
                    </p>
                </SplitPanePanel>
            </SplitPane>
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const separator = canvas.getByRole("separator");
        await expect(separator).toHaveAttribute("aria-valuenow", "30");
        separator.focus();
        await userEvent.keyboard("{ArrowRight}");
        await expect(separator).toHaveAttribute("aria-valuenow", "32");
    },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="h-80 w-full rounded-lg border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
            <SplitPane orientation="vertical" defaultSizes={[65, 35]}>
                <SplitPanePanel id="editor" minSize={30} className="p-4">
                    <h3 className="text-sm font-semibold">Editor</h3>
                    <p className="mt-1 text-xs text-neutral-500">Primary working region.</p>
                </SplitPanePanel>
                <SplitPanePanel id="terminal" minSize={15} collapsible className="p-4">
                    <h3 className="text-sm font-semibold">Terminal (collapsible)</h3>
                    <p className="mt-1 text-xs text-neutral-500">
                        Drag below threshold or press Home/End to resize quickly.
                    </p>
                </SplitPanePanel>
            </SplitPane>
        </div>
    ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    render: () => {
        const normalized = normalizeSplitSizes([1, 2, 1], 3);
        const resized = resizeAdjacentPanes([50, 50], 0, 10, [
            { minSize: 20, maxSize: 80, collapsible: false },
            { minSize: 20, maxSize: 80, collapsible: false },
        ]);
        return (
            <div className="space-y-2 font-mono text-xs">
                <div>normalizeSplitSizes([1, 2, 1], 3) = {JSON.stringify(normalized)}</div>
                <div>resizeAdjacentPanes([50, 50], 0, 10, ...) = {JSON.stringify(resized)}</div>
            </div>
        );
    },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="h-80 w-full rounded-lg border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
            <SplitPane orientation="horizontal" defaultSizes={[20, 55, 25]}>
                <SplitPanePanel id="files" minSize={12} className="p-3 text-xs">
                    <strong>Files</strong>
                </SplitPanePanel>
                <SplitPanePanel id="workspace" minSize={30}>
                    <SplitPane orientation="vertical" defaultSizes={[70, 30]}>
                        <SplitPanePanel id="canvas" minSize={30} className="p-3 text-xs">
                            <strong>Canvas</strong>
                        </SplitPanePanel>
                        <SplitPanePanel id="logs" minSize={15} className="p-3 text-xs">
                            <strong>Logs</strong>
                        </SplitPanePanel>
                    </SplitPane>
                </SplitPanePanel>
                <SplitPanePanel id="inspector" minSize={15} className="p-3 text-xs">
                    <strong>Inspector</strong>
                </SplitPanePanel>
            </SplitPane>
        </div>
    ),
}`,...y.parameters?.docs?.source}}}})))()}x();export{v as Helpers,g as Horizontal,y as ThreePaneNested,_ as Vertical,b as __namedExportsOrder,h as default};