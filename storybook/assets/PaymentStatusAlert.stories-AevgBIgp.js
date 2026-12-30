import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{M,N,P}from"./iframe-CZsiiij6.js";import{t}from"./jsx-runtime-CKGfaFLx.js";import{n as c,t as s}from"./component-meta-4TWt4MV7.js";import{o,t as l}from"./Button-CH8r3Glx.js";import{n as u,t as d}from"./createLucideIcon-D9ztmpdm.js";import{n as f,t as p}from"./circle-check-FizxaeWd.js";import{n as m,t as h}from"./triangle-exclamation-point-DbDuGwK_.js";import{a as g,n as _,r,t as y}from"./Alert-CS9mA3o-.js";var b,x;function S(){return(S=n((()=>{u(),(b={name:`circle-x`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m15 9-6 6`,key:`1uzhvr`}],[`path`,{d:`m9 9 6 6`,key:`z0biqf`}]],aliases:[`x-circle`]}).node,x=d(b)})))()}var C,w;function T(){return(T=n((()=>{u(),(C={name:`clock`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 6v6l4 2`,key:`mmk7yg`}]]}).node,w=d(C)})))()}var E,D,O,k,A;function j(){return(j=n((()=>{E=a(M(),1),m(),f(),T(),S(),g(),o(),D=t(),O={variant:`default`,title:`Payment status unavailable`,description:`We could not determine the current payment status.`,role:`status`,icon:w},k={succeeded:{variant:`success`,title:`Payment successful`,description:`Your payment was processed and a receipt will be emailed to you.`,role:`status`,icon:p},processing:{variant:`info`,title:`Payment processing`,description:`We are waiting for confirmation from Stripe. This page will update shortly.`,role:`status`,icon:w},requires_action:{variant:`warning`,title:`Additional action required`,description:`Complete the next step to finish your payment.`,role:`status`,icon:h},canceled:{variant:`warning`,title:`Checkout canceled`,description:`No charge was made. You can resume checkout whenever you are ready.`,role:`status`,icon:x},failed:{variant:`destructive`,title:`Payment failed`,description:`Your payment could not be completed. Check your payment details and try again.`,role:`alert`,icon:x}},A=E.forwardRef(({status:a,title:n,description:M,paymentId:N,action:P,onRetry:t,retryLabel:c=`Try again`,...s},o)=>{let u=k[a]??O,d=u.icon,f=n===void 0?u.title:n,p=M===void 0?u.description:M;return D.jsxs(y,{ref:o,variant:u.variant,role:u.role,...s,children:[D.jsx(d,{"aria-hidden":!0,className:`h-4 w-4`}),f?D.jsx(r,{children:f}):null,p||N?D.jsxs(_,{children:[p?D.jsx(`p`,{children:p}):null,N?D.jsxs(`p`,{className:`mt-1 text-xs`,children:[`Reference: `,D.jsx(`span`,{className:`font-mono`,children:N})]}):null]}):null,P||t?D.jsxs(`div`,{className:`mt-3 flex flex-wrap items-center gap-2`,children:[P,t?D.jsx(l,{type:`button`,size:`sm`,priority:a===`failed`?`primary`:`secondary`,onClick:t,children:c}):null]}):null]})}),A.displayName=`PaymentStatusAlert`})))()}var e,v,i,F,I,L,R,z,B;function V(){return(V=n((()=>{N(),c(),j(),e=t(),P(),{expect:v,userEvent:i,within:F}=__STORYBOOK_MODULE_TEST__,I={title:`Billing/PaymentStatusAlert`,component:A,parameters:{status:s.status.PaymentStatusAlert,layout:`centered`},args:{status:`succeeded`}},L={render:()=>e.jsx(`div`,{className:`w-[30rem]`,children:e.jsx(A,{status:`succeeded`,paymentId:`pi_3N4xExample`})}),play:async({canvasElement:a})=>{let n=F(a);await v(n.getByRole(`status`)).toBeVisible(),await v(n.getByText(`Payment successful`)).toBeVisible()}},R={render:()=>e.jsx(`div`,{className:`w-[30rem]`,children:e.jsx(A,{status:`failed`,onRetry:()=>void 0})}),play:async({canvasElement:a})=>{let n=F(a);await v(n.getByRole(`alert`)).toBeVisible(),await i.click(n.getByRole(`button`,{name:`Try again`}))}},z={render:()=>e.jsxs(`div`,{className:`w-[30rem] space-y-3`,children:[e.jsx(A,{status:`processing`}),e.jsx(A,{status:`requires_action`}),e.jsx(A,{status:`canceled`})]})},B=[`Succeeded`,`FailedWithRetry`,`AllStatuses`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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