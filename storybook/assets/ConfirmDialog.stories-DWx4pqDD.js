import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{M as n,N as r,P as i}from"./iframe-Dpyg3pUJ.js";import{t as a}from"./jsx-runtime-tLXMZmm6.js";import{n as o,t as s}from"./component-meta-CJ1Aa4d6.js";import{o as c,t as l}from"./Button-B4fj5dfb.js";import{n as u,t as d}from"./ConfirmDialog-DNs-ES2W.js";function f(){let[e,t]=p.useState(`Workspace is active.`);return m.jsxs(`div`,{className:`space-y-4 text-center`,children:[m.jsx(d,{variant:`destructive`,trigger:m.jsx(l,{priority:`danger`,children:`Delete workspace`}),title:`Delete workspace?`,description:`This action cannot be undone.`,confirmLabel:`Delete workspace`,cancelLabel:`Keep workspace`,onConfirm:()=>t(`Workspace deleted.`)}),m.jsx(`p`,{role:`status`,className:`text-sm text-neutral-600`,children:e})]})}var p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=t((()=>{r(),p=e(n(),1),o(),c(),u(),m=a(),i(),{expect:h,screen:g,userEvent:_,waitFor:v,within:y}=__STORYBOOK_MODULE_TEST__,b={title:`Components/ConfirmDialog`,component:d,parameters:{status:s.status.ConfirmDialog,layout:`centered`},args:{title:`Confirm action`,description:`Are you sure you want to continue?`}},x={render:()=>m.jsx(f,{}),play:async({canvasElement:e})=>{let t=y(e);await _.click(t.getByRole(`button`,{name:`Delete workspace`}));let n=await g.findByRole(`dialog`),r=y(n).getByRole(`heading`,{name:`Delete workspace?`});await v(()=>h(r).toBeVisible()),await _.click(y(n).getByRole(`button`,{name:`Delete workspace`})),await v(()=>h(g.queryByRole(`dialog`)).toBeNull()),await h(t.getByRole(`status`)).toHaveTextContent(`Workspace deleted.`)}},S={render:()=>m.jsx(d,{defaultOpen:!0,title:`Publish changes?`,description:`Publish the current draft to production.`,confirmLabel:`Publish`,onConfirm:async()=>{throw await Promise.resolve(),Error(`Network unavailable. Try again.`)},children:m.jsx(`p`,{children:`3 pages and 2 assets will be published.`})}),play:async()=>{let e=await g.findByRole(`dialog`);await _.click(y(e).getByRole(`button`,{name:`Publish`})),await h(await g.findByRole(`alert`)).toHaveTextContent(`Network unavailable. Try again.`)}},C=[`Destructive`,`AsyncError`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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