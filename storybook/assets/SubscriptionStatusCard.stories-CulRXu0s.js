import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{M as n,N as r,P as i}from"./iframe-Dpyg3pUJ.js";import{t as a}from"./jsx-runtime-tLXMZmm6.js";import{n as o,t as s}from"./component-meta-CJ1Aa4d6.js";import{n as c,t as l}from"./cn-Cz78dBHe.js";import{o as u,t as d}from"./Button-B4fj5dfb.js";import{a as f,c as p,i as m,n as h,o as g,t as _}from"./Card-Cb8UoVeK.js";import{r as v,t as y}from"./Badge-BuGYEnz7.js";import{n as b,o as x,r as S,t as C}from"./BillingFormatters-CGKEqUHN.js";function w(e,t){let n=e.currentPeriodEnd===void 0?null:C(e.currentPeriodEnd,t);if(e.cancelAtPeriodEnd)return n?`Cancels on ${n}.`:`Cancellation is scheduled for the end of the billing period.`;switch(e.status){case`trialing`:return e.trialEnd===void 0?`Your trial is active.`:`Trial ends ${C(e.trialEnd,t)}.`;case`active`:return n?`Renews on ${n}.`:`Your subscription is active.`;case`canceled`:return e.canceledAt===void 0?`This subscription has been canceled.`:`Canceled on ${C(e.canceledAt,t)}.`;case`past_due`:return`Payment failed. Update your payment method to keep access.`;case`incomplete`:return`The initial payment is incomplete. Complete checkout to activate the subscription.`;case`incomplete_expired`:return`The initial payment expired before the subscription was activated.`;case`unpaid`:return`The latest invoice is unpaid. Update your payment method to restore service.`;case`paused`:return`This subscription is paused.`;default:return`Subscription status is unavailable.`}}var T,E,D,O,k;function A(){return(A=t((()=>{T=e(n(),1),c(),v(),u(),p(),x(),E=a(),D={active:{label:`Active`,variant:`success`},trialing:{label:`Trialing`,variant:`default`},past_due:{label:`Past due`,variant:`warning`},canceled:{label:`Canceled`,variant:`destructive`},incomplete:{label:`Incomplete`,variant:`warning`},incomplete_expired:{label:`Expired`,variant:`destructive`},unpaid:{label:`Unpaid`,variant:`warning`},paused:{label:`Paused`,variant:`secondary`}},O={label:`Unknown`,variant:`secondary`},k=T.forwardRef(({subscription:e,title:t=`Subscription`,locale:n=`en-US`,actions:r,onManage:i,manageLabel:a=`Manage billing`,onCancel:o,cancelLabel:s=`Cancel subscription`,onResume:c,resumeLabel:u=`Resume subscription`,className:p,...v},x)=>{let T=D[e.status]??O,k=e.currency??`USD`,A=e.interval??`month`,j=e.intervalCount??1,M=e.price===void 0?`Custom pricing`:`${S(e.price,{currency:k,locale:n})} / ${b(A,j)}`,N=w(e,n),P=e.currentPeriodStart!==void 0||e.currentPeriodEnd!==void 0,F=[e.currentPeriodStart===void 0?null:C(e.currentPeriodStart,n),e.currentPeriodEnd===void 0?null:C(e.currentPeriodEnd,n)].filter(Boolean).join(` – `),I=o!==void 0&&!e.cancelAtPeriodEnd&&e.status!==`canceled`&&e.status!==`incomplete_expired`,L=c!==void 0&&!!e.cancelAtPeriodEnd,R=!!(i||I||L);return E.jsxs(_,{ref:x,className:l(`h-full`,p),...v,children:[E.jsx(f,{className:`gap-1`,children:E.jsxs(`div`,{className:`flex flex-wrap items-start justify-between gap-3`,children:[E.jsxs(`div`,{className:`space-y-1`,children:[E.jsx(`p`,{className:`text-xs font-semibold uppercase tracking-wide text-muted-foreground`,children:t}),E.jsx(g,{children:e.planName})]}),E.jsx(y,{variant:T.variant,className:T.variant===`success`?`bg-green-700`:T.variant===`warning`?`bg-amber-700`:void 0,children:T.label})]})}),E.jsxs(h,{className:`space-y-4`,children:[E.jsxs(`div`,{className:`space-y-1`,children:[E.jsx(`p`,{className:`text-2xl font-semibold tracking-tight text-foreground`,children:M}),E.jsx(`p`,{className:`text-sm text-muted-foreground`,children:N})]}),P||e.trialEnd!==void 0||e.canceledAt!==void 0||e.seats!==void 0?E.jsxs(`dl`,{className:`grid gap-2 text-sm sm:grid-cols-2`,children:[P?E.jsxs(`div`,{children:[E.jsx(`dt`,{className:`text-xs text-muted-foreground`,children:`Current period`}),E.jsx(`dd`,{className:`font-medium text-foreground`,children:F})]}):null,e.trialEnd===void 0?null:E.jsxs(`div`,{children:[E.jsx(`dt`,{className:`text-xs text-muted-foreground`,children:`Trial ends`}),E.jsx(`dd`,{className:`font-medium text-foreground`,children:C(e.trialEnd,n)})]}),e.canceledAt===void 0?null:E.jsxs(`div`,{children:[E.jsx(`dt`,{className:`text-xs text-muted-foreground`,children:`Canceled`}),E.jsx(`dd`,{className:`font-medium text-foreground`,children:C(e.canceledAt,n)})]}),e.seats===void 0?null:E.jsxs(`div`,{children:[E.jsx(`dt`,{className:`text-xs text-muted-foreground`,children:`Seats`}),E.jsxs(`dd`,{className:`font-medium text-foreground`,children:[e.seats,` `,e.seats===1?`seat`:`seats`]})]})]}):null]}),r||R?E.jsxs(m,{className:`flex-wrap gap-2`,children:[r,i?E.jsx(d,{type:`button`,size:`sm`,priority:`secondary`,onClick:i,children:a}):null,L?E.jsx(d,{type:`button`,size:`sm`,onClick:c,children:u}):null,I?E.jsx(d,{type:`button`,size:`sm`,priority:`tertiary`,onClick:o,children:s}):null]}):null]})}),k.displayName=`SubscriptionStatusCard`})))()}var j,M,N,P,F,I,L,R,z;function B(){return(B=t((()=>{r(),o(),A(),j=a(),i(),{expect:M,userEvent:N,within:P}=__STORYBOOK_MODULE_TEST__,F={title:`Billing/SubscriptionStatusCard`,component:k,parameters:{status:s.status.SubscriptionStatusCard,layout:`centered`},args:{subscription:{status:`active`,planName:`Team`,price:24,currentPeriodStart:`2026-12-01`,currentPeriodEnd:`2027-01-01`,seats:12}}},I={render:()=>j.jsx(`div`,{className:`w-[28rem] max-w-full`,children:j.jsx(k,{subscription:{status:`active`,planName:`Team`,price:24,currentPeriodStart:`2026-12-01`,currentPeriodEnd:`2027-01-01`,seats:12},onManage:()=>void 0,onCancel:()=>void 0})}),play:async({canvasElement:e})=>{let t=P(e);await M(t.getByText(`Active`)).toBeVisible(),await M(t.getByText(`Renews on Jan 1, 2027.`)).toBeVisible(),await N.click(t.getByRole(`button`,{name:`Manage billing`}))}},L={render:()=>j.jsx(`div`,{className:`w-[28rem] max-w-full`,children:j.jsx(k,{subscription:{status:`active`,planName:`Team`,price:240,interval:`year`,currentPeriodEnd:`2027-12-01`,cancelAtPeriodEnd:!0},onResume:()=>void 0})})},R={render:()=>j.jsx(`div`,{className:`w-[28rem] max-w-full`,children:j.jsx(k,{subscription:{status:`trialing`,planName:`Scale`,interval:`month`,intervalCount:3,price:79,trialEnd:`2026-12-29`},actions:j.jsx(`span`,{className:`text-xs text-neutral-500`,children:`Trial terms apply.`})})})},z=[`Active`,`CancellationScheduled`,`Trialing`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="w-[28rem] max-w-full">
            <SubscriptionStatusCard
                subscription={{
                    status: "active",
                    planName: "Team",
                    price: 24,
                    currentPeriodStart: "2026-12-01",
                    currentPeriodEnd: "2027-01-01",
                    seats: 12,
                }}
                onManage={() => undefined}
                onCancel={() => undefined}
            />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByText("Active")).toBeVisible();
        await expect(canvas.getByText("Renews on Jan 1, 2027.")).toBeVisible();
        await userEvent.click(canvas.getByRole("button", { name: "Manage billing" }));
    },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="w-[28rem] max-w-full">
            <SubscriptionStatusCard
                subscription={{
                    status: "active",
                    planName: "Team",
                    price: 240,
                    interval: "year",
                    currentPeriodEnd: "2027-12-01",
                    cancelAtPeriodEnd: true,
                }}
                onResume={() => undefined}
            />
        </div>
    ),
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="w-[28rem] max-w-full">
            <SubscriptionStatusCard
                subscription={{
                    status: "trialing",
                    planName: "Scale",
                    interval: "month",
                    intervalCount: 3,
                    price: 79,
                    trialEnd: "2026-12-29",
                }}
                actions={<span className="text-xs text-neutral-500">Trial terms apply.</span>}
            />
        </div>
    ),
}`,...R.parameters?.docs?.source}}}})))()}B();export{I as Active,L as CancellationScheduled,R as Trialing,z as __namedExportsOrder,F as default};