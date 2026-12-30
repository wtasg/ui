import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{M as e,N as r,P as i}from"./iframe-CZsiiij6.js";import{t}from"./jsx-runtime-CKGfaFLx.js";import{n as c,t as s}from"./component-meta-4TWt4MV7.js";import{o,t as l}from"./Button-CH8r3Glx.js";import{n as u,t as d}from"./ConfirmDialog-BzUABv7c.js";function f(){let[a,n]=p.useState(`Workspace is active.`);return m.jsxs(`div`,{className:`space-y-4 text-center`,children:[m.jsx(d,{variant:`destructive`,trigger:m.jsx(l,{priority:`danger`,children:`Delete workspace`}),title:`Delete workspace?`,description:`This action cannot be undone.`,confirmLabel:`Delete workspace`,cancelLabel:`Keep workspace`,onConfirm:()=>n(`Workspace deleted.`)}),m.jsx(`p`,{role:`status`,className:`text-sm text-neutral-600`,children:a})]})}var p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=n((()=>{r(),p=a(e(),1),c(),o(),u(),m=t(),i(),{expect:h,screen:g,userEvent:_,waitFor:v,within:y}=__STORYBOOK_MODULE_TEST__,b={title:`Components/ConfirmDialog`,component:d,parameters:{status:s.status.ConfirmDialog,layout:`centered`},args:{title:`Confirm action`,description:`Are you sure you want to continue?`}},x={render:()=>m.jsx(f,{}),play:async({canvasElement:a})=>{let n=y(a);await _.click(n.getByRole(`button`,{name:`Delete workspace`}));let e=await g.findByRole(`dialog`),r=y(e).getByRole(`heading`,{name:`Delete workspace?`});await v(()=>h(r).toBeVisible()),await _.click(y(e).getByRole(`button`,{name:`Delete workspace`})),await v(()=>h(g.queryByRole(`dialog`)).toBeNull()),await h(n.getByRole(`status`)).toHaveTextContent(`Workspace deleted.`)}},S={render:()=>m.jsx(d,{defaultOpen:!0,title:`Publish changes?`,description:`Publish the current draft to production.`,confirmLabel:`Publish`,onConfirm:async()=>{throw await Promise.resolve(),Error(`Network unavailable. Try again.`)},children:m.jsx(`p`,{children:`3 pages and 2 assets will be published.`})}),play:async()=>{let a=await g.findByRole(`dialog`);await _.click(y(a).getByRole(`button`,{name:`Publish`})),await h(await g.findByRole(`alert`)).toHaveTextContent(`Network unavailable. Try again.`)}},C=[`Destructive`,`AsyncError`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
    render: () => <DestructiveDemo />,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole("button", { name: "Delete workspace" }));
        const dialog = await screen.findByRole("dialog");
        const heading = within(dialog).getByRole("heading", { name: "Delete workspace?" });
        await waitFor(() => expect(heading).toBeVisible());
        await userEvent.click(within(dialog).getByRole("button", { name: "Delete workspace" }));
        await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
        await expect(canvas.getByRole("status")).toHaveTextContent("Workspace deleted.");
    },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
    render: () => (
        <ConfirmDialog
            defaultOpen
            title="Publish changes?"
            description="Publish the current draft to production."
            confirmLabel="Publish"
            onConfirm={async () => {
                await Promise.resolve();
                throw new Error("Network unavailable. Try again.");
            }}
        >
            <p>3 pages and 2 assets will be published.</p>
        </ConfirmDialog>
    ),
    play: async () => {
        const dialog = await screen.findByRole("dialog");
        await userEvent.click(within(dialog).getByRole("button", { name: "Publish" }));
        await expect(await screen.findByRole("alert")).toHaveTextContent(
            "Network unavailable. Try again.",
        );
    },
}`,...S.parameters?.docs?.source}}}})))()}w();export{S as AsyncError,x as Destructive,C as __namedExportsOrder,b as default};