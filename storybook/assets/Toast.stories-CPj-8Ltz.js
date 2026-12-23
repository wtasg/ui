import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{M as n,N as r,P as i}from"./iframe-Dpyg3pUJ.js";import{t as a}from"./jsx-runtime-tLXMZmm6.js";import{n as o,t as s}from"./component-meta-CJ1Aa4d6.js";import{a as c,i as l,l as u,n as d,o as f,r as p,s as m,t as h}from"./Toast-C0A9HM56.js";function g(){let[e,t]=_.useState(!1);return v.jsxs(c,{children:[v.jsx(`button`,{type:`button`,className:`rounded-md border border-neutral-300 px-4 py-2 text-sm font-medium`,onClick:()=>t(!0),children:`Show toast`}),v.jsxs(h,{open:e,onOpenChange:t,children:[v.jsxs(`div`,{className:`grid gap-1`,children:[v.jsx(f,{children:`Changes saved`}),v.jsx(l,{children:`Your component changes were saved locally.`})]}),v.jsx(p,{})]}),v.jsx(m,{})]})}var _,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=t((()=>{r(),_=e(n(),1),o(),u(),v=a(),i(),{expect:y,screen:b,userEvent:x,within:S}=__STORYBOOK_MODULE_TEST__,C={title:`Components/Toast`,component:h,subcomponents:{ToastProvider:c,ToastViewport:m,ToastTitle:f,ToastDescription:l,ToastClose:p,ToastAction:d},parameters:{status:s.status.Toast,layout:`centered`},argTypes:{variant:{control:`select`,options:[`default`,`success`,`destructive`,`warning`]}}},w={render:()=>v.jsxs(c,{children:[v.jsxs(h,{open:!0,children:[v.jsxs(`div`,{className:`grid gap-1`,children:[v.jsx(f,{children:`Changes saved`}),v.jsx(l,{children:`Your component changes were saved locally.`})]}),v.jsx(p,{})]}),v.jsx(m,{})]})},T={render:()=>v.jsxs(c,{children:[v.jsxs(h,{open:!0,variant:`success`,children:[v.jsxs(`div`,{className:`grid gap-1`,children:[v.jsx(f,{children:`Build complete`}),v.jsx(l,{children:`The package was built successfully.`})]}),v.jsx(p,{})]}),v.jsxs(h,{open:!0,variant:`warning`,children:[v.jsxs(`div`,{className:`grid gap-1`,children:[v.jsx(f,{children:`Deprecated prop`}),v.jsx(l,{children:"Replace `variant` with `priority`."})]}),v.jsx(p,{})]}),v.jsxs(h,{open:!0,variant:`destructive`,children:[v.jsxs(`div`,{className:`grid gap-1`,children:[v.jsx(f,{children:`Upload failed`}),v.jsx(l,{children:`Check your connection and try again.`})]}),v.jsx(p,{})]}),v.jsx(m,{})]})},E={render:()=>v.jsx(g,{}),play:async({canvasElement:e})=>{let t=S(e);await x.click(t.getByRole(`button`,{name:`Show toast`})),await y(b.getByText(`Changes saved`)).toBeVisible()}},D={render:()=>v.jsxs(c,{children:[v.jsxs(h,{open:!0,children:[v.jsxs(`div`,{className:`grid gap-1`,children:[v.jsx(f,{children:`File archived`}),v.jsx(l,{children:`The document moved to the archive.`})]}),v.jsx(d,{altText:`Undo archive action`,children:`Undo`}),v.jsx(p,{})]}),v.jsx(m,{})]})},O=[`Default`,`Variants`,`Interactive`,`WithAction`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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