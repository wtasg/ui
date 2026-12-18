import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{M as n,N as r,P as i}from"./iframe-OvqikFhn.js";import{t as a}from"./jsx-runtime-tLXMZmm6.js";import{n as o,t as s}from"./component-meta-D0dPLEYe.js";import{a as c,c as l,i as u,n as d,o as f,r as p,s as m,t as h}from"./Toast-CWD2mCjk.js";function g(){let[e,t]=_.useState(!1);return(0,v.jsxs)(c,{children:[(0,v.jsx)(`button`,{type:`button`,className:`rounded-md border border-neutral-300 px-4 py-2 text-sm font-medium`,onClick:()=>t(!0),children:`Show toast`}),(0,v.jsxs)(h,{open:e,onOpenChange:t,children:[(0,v.jsxs)(`div`,{className:`grid gap-1`,children:[(0,v.jsx)(f,{children:`Changes saved`}),(0,v.jsx)(u,{children:`Your component changes were saved locally.`})]}),(0,v.jsx)(p,{})]}),(0,v.jsx)(m,{})]})}var _,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=t((()=>{r(),_=e(n(),1),o(),l(),v=a(),i(),{expect:y,screen:b,userEvent:x,within:S}=__STORYBOOK_MODULE_TEST__,C={title:`Components/Toast`,component:h,subcomponents:{ToastProvider:c,ToastViewport:m,ToastTitle:f,ToastDescription:u,ToastClose:p,ToastAction:d},parameters:{status:s.status.Toast,layout:`centered`},argTypes:{variant:{control:`select`,options:[`default`,`success`,`destructive`,`warning`]}}},w={render:()=>(0,v.jsxs)(c,{children:[(0,v.jsxs)(h,{open:!0,children:[(0,v.jsxs)(`div`,{className:`grid gap-1`,children:[(0,v.jsx)(f,{children:`Changes saved`}),(0,v.jsx)(u,{children:`Your component changes were saved locally.`})]}),(0,v.jsx)(p,{})]}),(0,v.jsx)(m,{})]})},T={render:()=>(0,v.jsxs)(c,{children:[(0,v.jsxs)(h,{open:!0,variant:`success`,children:[(0,v.jsxs)(`div`,{className:`grid gap-1`,children:[(0,v.jsx)(f,{children:`Build complete`}),(0,v.jsx)(u,{children:`The package was built successfully.`})]}),(0,v.jsx)(p,{})]}),(0,v.jsxs)(h,{open:!0,variant:`warning`,children:[(0,v.jsxs)(`div`,{className:`grid gap-1`,children:[(0,v.jsx)(f,{children:`Deprecated prop`}),(0,v.jsx)(u,{children:"Replace `variant` with `priority`."})]}),(0,v.jsx)(p,{})]}),(0,v.jsxs)(h,{open:!0,variant:`destructive`,children:[(0,v.jsxs)(`div`,{className:`grid gap-1`,children:[(0,v.jsx)(f,{children:`Upload failed`}),(0,v.jsx)(u,{children:`Check your connection and try again.`})]}),(0,v.jsx)(p,{})]}),(0,v.jsx)(m,{})]})},E={render:()=>(0,v.jsx)(g,{}),play:async({canvasElement:e})=>{let t=S(e);await x.click(t.getByRole(`button`,{name:`Show toast`})),await y(b.getByText(`Changes saved`)).toBeVisible()}},D={render:()=>(0,v.jsxs)(c,{children:[(0,v.jsxs)(h,{open:!0,children:[(0,v.jsxs)(`div`,{className:`grid gap-1`,children:[(0,v.jsx)(f,{children:`File archived`}),(0,v.jsx)(u,{children:`The document moved to the archive.`})]}),(0,v.jsx)(d,{altText:`Undo archive action`,children:`Undo`}),(0,v.jsx)(p,{})]}),(0,v.jsx)(m,{})]})},O=[`Default`,`Variants`,`Interactive`,`WithAction`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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