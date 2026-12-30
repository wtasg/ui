import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{M as e,N as p,P as u}from"./iframe-CZsiiij6.js";import{t}from"./jsx-runtime-CKGfaFLx.js";import{n as f,t as m}from"./component-meta-4TWt4MV7.js";import{a as c,i,l,n as d,o,r,s,t as h}from"./Toast-Dr52AH9w.js";function g(){let[a,n]=_.useState(!1);return v.jsxs(c,{children:[v.jsx(`button`,{type:`button`,className:`rounded-md border border-neutral-300 px-4 py-2 text-sm font-medium`,onClick:()=>n(!0),children:`Show toast`}),v.jsxs(h,{open:a,onOpenChange:n,children:[v.jsxs(`div`,{className:`grid gap-1`,children:[v.jsx(o,{children:`Changes saved`}),v.jsx(i,{children:`Your component changes were saved locally.`})]}),v.jsx(r,{})]}),v.jsx(s,{})]})}var _,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=n((()=>{p(),_=a(e(),1),f(),l(),v=t(),u(),{expect:y,screen:b,userEvent:x,within:S}=__STORYBOOK_MODULE_TEST__,C={title:`Components/Toast`,component:h,subcomponents:{ToastProvider:c,ToastViewport:s,ToastTitle:o,ToastDescription:i,ToastClose:r,ToastAction:d},parameters:{status:m.status.Toast,layout:`centered`},argTypes:{variant:{control:`select`,options:[`default`,`success`,`destructive`,`warning`]}}},w={render:()=>v.jsxs(c,{children:[v.jsxs(h,{open:!0,children:[v.jsxs(`div`,{className:`grid gap-1`,children:[v.jsx(o,{children:`Changes saved`}),v.jsx(i,{children:`Your component changes were saved locally.`})]}),v.jsx(r,{})]}),v.jsx(s,{})]})},T={render:()=>v.jsxs(c,{children:[v.jsxs(h,{open:!0,variant:`success`,children:[v.jsxs(`div`,{className:`grid gap-1`,children:[v.jsx(o,{children:`Build complete`}),v.jsx(i,{children:`The package was built successfully.`})]}),v.jsx(r,{})]}),v.jsxs(h,{open:!0,variant:`warning`,children:[v.jsxs(`div`,{className:`grid gap-1`,children:[v.jsx(o,{children:`Deprecated prop`}),v.jsx(i,{children:"Replace `variant` with `priority`."})]}),v.jsx(r,{})]}),v.jsxs(h,{open:!0,variant:`destructive`,children:[v.jsxs(`div`,{className:`grid gap-1`,children:[v.jsx(o,{children:`Upload failed`}),v.jsx(i,{children:`Check your connection and try again.`})]}),v.jsx(r,{})]}),v.jsx(s,{})]})},E={render:()=>v.jsx(g,{}),play:async({canvasElement:a})=>{let n=S(a);await x.click(n.getByRole(`button`,{name:`Show toast`})),await y(b.getByText(`Changes saved`)).toBeVisible()}},D={render:()=>v.jsxs(c,{children:[v.jsxs(h,{open:!0,children:[v.jsxs(`div`,{className:`grid gap-1`,children:[v.jsx(o,{children:`File archived`}),v.jsx(i,{children:`The document moved to the archive.`})]}),v.jsx(d,{altText:`Undo archive action`,children:`Undo`}),v.jsx(r,{})]}),v.jsx(s,{})]})},O=[`Default`,`Variants`,`Interactive`,`WithAction`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
    render: () => (
        <ToastProvider>
            <Toast open>
                <div className="grid gap-1">
                    <ToastTitle>Changes saved</ToastTitle>
                    <ToastDescription>Your component changes were saved locally.</ToastDescription>
                </div>
                <ToastClose />
            </Toast>
            <ToastViewport />
        </ToastProvider>
    ),
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
    render: () => (
        <ToastProvider>
            <Toast open variant="success">
                <div className="grid gap-1">
                    <ToastTitle>Build complete</ToastTitle>
                    <ToastDescription>The package was built successfully.</ToastDescription>
                </div>
                <ToastClose />
            </Toast>
            <Toast open variant="warning">
                <div className="grid gap-1">
                    <ToastTitle>Deprecated prop</ToastTitle>
                    <ToastDescription>Replace \`variant\` with \`priority\`.</ToastDescription>
                </div>
                <ToastClose />
            </Toast>
            <Toast open variant="destructive">
                <div className="grid gap-1">
                    <ToastTitle>Upload failed</ToastTitle>
                    <ToastDescription>Check your connection and try again.</ToastDescription>
                </div>
                <ToastClose />
            </Toast>
            <ToastViewport />
        </ToastProvider>
    ),
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
    render: () => <InteractiveToast />,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole("button", { name: "Show toast" }));
        await expect(screen.getByText("Changes saved")).toBeVisible();
    },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
    render: () => (
        <ToastProvider>
            <Toast open>
                <div className="grid gap-1">
                    <ToastTitle>File archived</ToastTitle>
                    <ToastDescription>The document moved to the archive.</ToastDescription>
                </div>
                <ToastAction altText="Undo archive action">Undo</ToastAction>
                <ToastClose />
            </Toast>
            <ToastViewport />
        </ToastProvider>
    ),
}`,...D.parameters?.docs?.source}}}})))()}k();export{w as Default,E as Interactive,T as Variants,D as WithAction,O as __namedExportsOrder,C as default};