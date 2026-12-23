import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{M as n,N as r,P as i}from"./iframe-Dpyg3pUJ.js";import{t as a}from"./jsx-runtime-tLXMZmm6.js";import{n as o,t as s}from"./component-meta-CJ1Aa4d6.js";import{o as c,t as l}from"./Button-B4fj5dfb.js";import{n as u,t as d}from"./createLucideIcon-HBUN_n5a.js";import{n as f,t as p}from"./circle-check-BdlJWJGn.js";import{n as m,t as h}from"./triangle-exclamation-point-D4xQx252.js";import{a as g,n as _,r as v,t as y}from"./Alert-CmQIMFrY.js";var b,x;function S(){return(S=t((()=>{u(),(b={name:`circle-x`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m15 9-6 6`,key:`1uzhvr`}],[`path`,{d:`m9 9 6 6`,key:`z0biqf`}]],aliases:[`x-circle`]}).node,x=d(b)})))()}var C,w;function T(){return(T=t((()=>{u(),(C={name:`clock`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 6v6l4 2`,key:`mmk7yg`}]]}).node,w=d(C)})))()}var E,D,O,k,A;function j(){return(j=t((()=>{E=e(n(),1),m(),f(),T(),S(),g(),c(),D=a(),O={variant:`default`,title:`Payment status unavailable`,description:`We could not determine the current payment status.`,role:`status`,icon:w},k={succeeded:{variant:`success`,title:`Payment successful`,description:`Your payment was processed and a receipt will be emailed to you.`,role:`status`,icon:p},processing:{variant:`info`,title:`Payment processing`,description:`We are waiting for confirmation from Stripe. This page will update shortly.`,role:`status`,icon:w},requires_action:{variant:`warning`,title:`Additional action required`,description:`Complete the next step to finish your payment.`,role:`status`,icon:h},canceled:{variant:`warning`,title:`Checkout canceled`,description:`No charge was made. You can resume checkout whenever you are ready.`,role:`status`,icon:x},failed:{variant:`destructive`,title:`Payment failed`,description:`Your payment could not be completed. Check your payment details and try again.`,role:`alert`,icon:x}},A=E.forwardRef(({status:e,title:t,description:n,paymentId:r,action:i,onRetry:a,retryLabel:o=`Try again`,...s},c)=>{let u=k[e]??O,d=u.icon,f=t===void 0?u.title:t,p=n===void 0?u.description:n;return D.jsxs(y,{ref:c,variant:u.variant,role:u.role,...s,children:[D.jsx(d,{"aria-hidden":!0,className:`h-4 w-4`}),f?D.jsx(v,{children:f}):null,p||r?D.jsxs(_,{children:[p?D.jsx(`p`,{children:p}):null,r?D.jsxs(`p`,{className:`mt-1 text-xs opacity-80`,children:[`Reference: `,D.jsx(`span`,{className:`font-mono`,children:r})]}):null]}):null,i||a?D.jsxs(`div`,{className:`mt-3 flex flex-wrap items-center gap-2`,children:[i,a?D.jsx(l,{type:`button`,size:`sm`,priority:e===`failed`?`primary`:`secondary`,onClick:a,children:o}):null]}):null]})}),A.displayName=`PaymentStatusAlert`})))()}var M,N,P,F,I,L,R,z,B;function V(){return(V=t((()=>{r(),o(),j(),M=a(),i(),{expect:N,userEvent:P,within:F}=__STORYBOOK_MODULE_TEST__,I={title:`Billing/PaymentStatusAlert`,component:A,parameters:{status:s.status.PaymentStatusAlert,layout:`centered`},args:{status:`succeeded`}},L={render:()=>M.jsx(`div`,{className:`w-[30rem]`,children:M.jsx(A,{status:`succeeded`,paymentId:`pi_3N4xExample`})}),play:async({canvasElement:e})=>{let t=F(e);await N(t.getByRole(`status`)).toBeVisible(),await N(t.getByText(`Payment successful`)).toBeVisible()}},R={render:()=>M.jsx(`div`,{className:`w-[30rem]`,children:M.jsx(A,{status:`failed`,onRetry:()=>void 0})}),play:async({canvasElement:e})=>{let t=F(e);await N(t.getByRole(`alert`)).toBeVisible(),await P.click(t.getByRole(`button`,{name:`Try again`}))}},z={render:()=>M.jsxs(`div`,{className:`w-[30rem] space-y-3`,children:[M.jsx(A,{status:`processing`}),M.jsx(A,{status:`requires_action`}),M.jsx(A,{status:`canceled`})]})},B=[`Succeeded`,`FailedWithRetry`,`AllStatuses`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="w-[30rem]">
            <PaymentStatusAlert status="succeeded" paymentId="pi_3N4xExample" />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByRole("status")).toBeVisible();
        await expect(canvas.getByText("Payment successful")).toBeVisible();
    },
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="w-[30rem]">
            <PaymentStatusAlert status="failed" onRetry={() => undefined} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByRole("alert")).toBeVisible();
        await userEvent.click(canvas.getByRole("button", { name: "Try again" }));
    },
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="w-[30rem] space-y-3">
            <PaymentStatusAlert status="processing" />
            <PaymentStatusAlert status="requires_action" />
            <PaymentStatusAlert status="canceled" />
        </div>
    ),
}`,...z.parameters?.docs?.source}}}})))()}V();export{z as AllStatuses,R as FailedWithRetry,L as Succeeded,B as __namedExportsOrder,I as default};