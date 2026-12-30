import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{N as l,P as e}from"./iframe-CZsiiij6.js";import{t}from"./jsx-runtime-CKGfaFLx.js";import{n as s,t as o}from"./component-meta-4TWt4MV7.js";import{a,i,n as c,r,t as u}from"./Tabs-iT5Sh0bW.js";var d,f,p,m,h,g,_,v,y;function b(){return(b=n((()=>{l(),s(),a(),d=t(),e(),{expect:f,userEvent:p,within:m}=__STORYBOOK_MODULE_TEST__,h={title:`Components/Tabs`,component:u,subcomponents:{TabsList:r,TabsTrigger:i,TabsContent:c},parameters:{status:o.status.Tabs,layout:`centered`}},g={render:()=>d.jsxs(u,{defaultValue:`preview`,className:`w-96`,children:[d.jsxs(r,{className:`grid w-full grid-cols-3`,children:[d.jsx(i,{value:`preview`,children:`Preview`}),d.jsx(i,{value:`code`,children:`Code`}),d.jsx(i,{value:`notes`,children:`Notes`})]}),d.jsx(c,{value:`preview`,className:`rounded-md border border-neutral-200 p-4`,children:d.jsx(`div`,{className:`flex h-32 items-center justify-center rounded bg-neutral-50 text-sm text-neutral-500`,children:`Component preview`})}),d.jsx(c,{value:`code`,className:`rounded-md border border-neutral-200 p-4`,children:d.jsx(`pre`,{className:`text-sm text-neutral-700`,children:d.jsx(`code`,{children:`<Button>Save changes</Button>`})})}),d.jsx(c,{value:`notes`,className:`rounded-md border border-neutral-200 p-4 text-sm text-neutral-600`,children:`Use tabs to switch between related views without leaving the page.`})]})},_={render:()=>d.jsxs(u,{defaultValue:`preview`,className:`w-96`,children:[d.jsxs(r,{className:`grid w-full grid-cols-2`,children:[d.jsx(i,{value:`preview`,children:`Preview`}),d.jsx(i,{value:`code`,children:`Code`})]}),d.jsx(c,{value:`preview`,className:`p-4 text-sm`,children:`Preview content`}),d.jsx(c,{value:`code`,className:`p-4 text-sm`,children:`<Button>Save changes</Button>`})]}),play:async({canvasElement:n})=>{let l=m(n);await p.click(l.getByRole(`tab`,{name:`Code`})),await f(l.getByRole(`tab`,{name:`Code`})).toHaveAttribute(`aria-selected`,`true`),await f(l.getByText(`<Button>Save changes</Button>`)).toBeVisible()}},v={render:()=>d.jsxs(u,{defaultValue:`active`,className:`w-80`,children:[d.jsxs(r,{children:[d.jsx(i,{value:`active`,children:`Active`}),d.jsx(i,{value:`disabled`,disabled:!0,children:`Disabled`})]}),d.jsx(c,{value:`active`,className:`p-4 text-sm`,children:`The disabled tab cannot be selected.`})]})},y=[`Default`,`Interactive`,`DisabledTab`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    render: () => (
        <Tabs defaultValue="preview" className="w-96">
            <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="preview">Preview</TabsTrigger>
                <TabsTrigger value="code">Code</TabsTrigger>
                <TabsTrigger value="notes">Notes</TabsTrigger>
            </TabsList>
            <TabsContent value="preview" className="rounded-md border border-neutral-200 p-4">
                <div className="flex h-32 items-center justify-center rounded bg-neutral-50 text-sm text-neutral-500">
                    Component preview
                </div>
            </TabsContent>
            <TabsContent value="code" className="rounded-md border border-neutral-200 p-4">
                <pre className="text-sm text-neutral-700">
                    <code>{"<Button>Save changes</Button>"}</code>
                </pre>
            </TabsContent>
            <TabsContent
                value="notes"
                className="rounded-md border border-neutral-200 p-4 text-sm text-neutral-600"
            >
                Use tabs to switch between related views without leaving the page.
            </TabsContent>
        </Tabs>
    ),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    render: () => (
        <Tabs defaultValue="preview" className="w-96">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="preview">Preview</TabsTrigger>
                <TabsTrigger value="code">Code</TabsTrigger>
            </TabsList>
            <TabsContent value="preview" className="p-4 text-sm">
                Preview content
            </TabsContent>
            <TabsContent value="code" className="p-4 text-sm">
                {"<Button>Save changes</Button>"}
            </TabsContent>
        </Tabs>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole("tab", { name: "Code" }));
        await expect(canvas.getByRole("tab", { name: "Code" })).toHaveAttribute(
            "aria-selected",
            "true",
        );
        await expect(canvas.getByText("<Button>Save changes</Button>")).toBeVisible();
    },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    render: () => (
        <Tabs defaultValue="active" className="w-80">
            <TabsList>
                <TabsTrigger value="active">Active</TabsTrigger>
                <TabsTrigger value="disabled" disabled>
                    Disabled
                </TabsTrigger>
            </TabsList>
            <TabsContent value="active" className="p-4 text-sm">
                The disabled tab cannot be selected.
            </TabsContent>
        </Tabs>
    ),
}`,...v.parameters?.docs?.source}}}})))()}b();export{g as Default,v as DisabledTab,_ as Interactive,y as __namedExportsOrder,h as default};