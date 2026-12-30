import{a as e,n}from"./rolldown-runtime-Dxh6kD9_.js";import{M,N,P}from"./iframe-CZsiiij6.js";import{t}from"./jsx-runtime-CKGfaFLx.js";import{n as p,t as s}from"./component-meta-4TWt4MV7.js";import{o,t as l}from"./Button-CH8r3Glx.js";import{n as u,t as d}from"./cn-7byXUgN7.js";import{a,c,i,n as h,o as g,t as _}from"./Card-Choc2Db8.js";import{r,t as y}from"./Badge-DbMXRxYv.js";import{n as b,o as x,r as S,t as C}from"./BillingFormatters-BMf8TpzB.js";var w,T,E,D,O;function k(){return(k=n((()=>{w=e(M(),1),u(),r(),o(),c(),x(),T=t(),E={active:{label:`Active`,variant:`success`},trialing:{label:`Trialing`,variant:`default`},past_due:{label:`Past due`,variant:`warning`},canceled:{label:`Canceled`,variant:`destructive`},incomplete:{label:`Incomplete`,variant:`warning`},incomplete_expired:{label:`Expired`,variant:`destructive`},unpaid:{label:`Unpaid`,variant:`warning`},paused:{label:`Paused`,variant:`secondary`}},D={label:`Unknown`,variant:`secondary`},O=w.forwardRef(({subscription:e,title:n=`Subscription`,locale:M=`en-US`,actions:N,onManage:P,manageLabel:t=`Manage billing`,onCancel:p,cancelLabel:s=`Cancel subscription`,onResume:o,resumeLabel:u=`Resume subscription`,className:c,...r},x)=>{let w=E[e.status]??D,O=e.currency??`USD`,k=e.interval??`month`,A=e.intervalCount??1,j=e.price===void 0?`Custom pricing`:`${S(e.price,{currency:O,locale:M})} / ${b(k,A)}`,f=function(e,n){let M=e.currentPeriodEnd===void 0?null:C(e.currentPeriodEnd,n);if(e.cancelAtPeriodEnd)return M?`Cancels on ${M}.`:`Cancellation is scheduled for the end of the billing period.`;switch(e.status){case`trialing`:return e.trialEnd===void 0?`Your trial is active.`:`Trial ends ${C(e.trialEnd,n)}.`;case`active`:return M?`Renews on ${M}.`:`Your subscription is active.`;case`canceled`:return e.canceledAt===void 0?`This subscription has been canceled.`:`Canceled on ${C(e.canceledAt,n)}.`;case`past_due`:return`Payment failed. Update your payment method to keep access.`;case`incomplete`:return`The initial payment is incomplete. Complete checkout to activate the subscription.`;case`incomplete_expired`:return`The initial payment expired before the subscription was activated.`;case`unpaid`:return`The latest invoice is unpaid. Update your payment method to restore service.`;case`paused`:return`This subscription is paused.`;default:return`Subscription status is unavailable.`}}(e,M),v=e.currentPeriodStart!==void 0||e.currentPeriodEnd!==void 0,m=[e.currentPeriodStart===void 0?null:C(e.currentPeriodStart,M),e.currentPeriodEnd===void 0?null:C(e.currentPeriodEnd,M)].filter(Boolean).join(` – `),F=p!==void 0&&!e.cancelAtPeriodEnd&&e.status!==`canceled`&&e.status!==`incomplete_expired`,I=o!==void 0&&!!e.cancelAtPeriodEnd,L=!!(P||F||I);return T.jsxs(_,{ref:x,className:d(`h-full`,c),...r,children:[T.jsx(a,{className:`gap-1`,children:T.jsxs(`div`,{className:`flex flex-wrap items-start justify-between gap-3`,children:[T.jsxs(`div`,{className:`space-y-1`,children:[T.jsx(`p`,{className:`text-xs font-semibold uppercase tracking-wide text-muted-foreground`,children:n}),T.jsx(g,{children:e.planName})]}),T.jsx(y,{variant:w.variant,className:w.variant===`success`?`bg-ui-success-fill`:w.variant===`warning`?`bg-ui-warning-fill`:void 0,children:w.label})]})}),T.jsxs(h,{className:`space-y-4`,children:[T.jsxs(`div`,{className:`space-y-1`,children:[T.jsx(`p`,{className:`text-2xl font-semibold tracking-tight text-foreground`,children:j}),T.jsx(`p`,{className:`text-sm text-muted-foreground`,children:f})]}),v||e.trialEnd!==void 0||e.canceledAt!==void 0||e.seats!==void 0?T.jsxs(`dl`,{className:`grid gap-2 text-sm sm:grid-cols-2`,children:[v?T.jsxs(`div`,{children:[T.jsx(`dt`,{className:`text-xs text-muted-foreground`,children:`Current period`}),T.jsx(`dd`,{className:`font-medium text-foreground`,children:m})]}):null,e.trialEnd===void 0?null:T.jsxs(`div`,{children:[T.jsx(`dt`,{className:`text-xs text-muted-foreground`,children:`Trial ends`}),T.jsx(`dd`,{className:`font-medium text-foreground`,children:C(e.trialEnd,M)})]}),e.canceledAt===void 0?null:T.jsxs(`div`,{children:[T.jsx(`dt`,{className:`text-xs text-muted-foreground`,children:`Canceled`}),T.jsx(`dd`,{className:`font-medium text-foreground`,children:C(e.canceledAt,M)})]}),e.seats===void 0?null:T.jsxs(`div`,{children:[T.jsx(`dt`,{className:`text-xs text-muted-foreground`,children:`Seats`}),T.jsxs(`dd`,{className:`font-medium text-foreground`,children:[e.seats,` `,e.seats===1?`seat`:`seats`]})]})]}):null]}),N||L?T.jsxs(i,{className:`flex-wrap gap-2`,children:[N,P?T.jsx(l,{type:`button`,size:`sm`,priority:`secondary`,onClick:P,children:t}):null,I?T.jsx(l,{type:`button`,size:`sm`,onClick:o,children:u}):null,F?T.jsx(l,{type:`button`,size:`sm`,priority:`tertiary`,onClick:p,children:s}):null]}):null]})}),O.displayName=`SubscriptionStatusCard`})))()}var A,j,f,v,m,F,I,L,R;function z(){return(z=n((()=>{N(),p(),k(),A=t(),P(),{expect:j,userEvent:f,within:v}=__STORYBOOK_MODULE_TEST__,m={title:`Billing/SubscriptionStatusCard`,component:O,parameters:{status:s.status.SubscriptionStatusCard,layout:`centered`},args:{subscription:{status:`active`,planName:`Team`,price:24,currentPeriodStart:`2026-12-01`,currentPeriodEnd:`2027-01-01`,seats:12}}},F={render:()=>A.jsx(`div`,{className:`w-[28rem] max-w-full`,children:A.jsx(O,{subscription:{status:`active`,planName:`Team`,price:24,currentPeriodStart:`2026-12-01`,currentPeriodEnd:`2027-01-01`,seats:12},onManage:()=>void 0,onCancel:()=>void 0})}),play:async({canvasElement:e})=>{let n=v(e);await j(n.getByText(`Active`)).toBeVisible(),await j(n.getByText(`Renews on Jan 1, 2027.`)).toBeVisible(),await f.click(n.getByRole(`button`,{name:`Manage billing`}))}},I={render:()=>A.jsx(`div`,{className:`w-[28rem] max-w-full`,children:A.jsx(O,{subscription:{status:`active`,planName:`Team`,price:240,interval:`year`,currentPeriodEnd:`2027-12-01`,cancelAtPeriodEnd:!0},onResume:()=>void 0})})},L={render:()=>A.jsx(`div`,{className:`w-[28rem] max-w-full`,children:A.jsx(O,{subscription:{status:`trialing`,planName:`Scale`,interval:`month`,intervalCount:3,price:79,trialEnd:`2026-12-29`},actions:A.jsx(`span`,{className:`text-xs text-neutral-500`,children:`Trial terms apply.`})})})},R=[`Active`,`CancellationScheduled`,`Trialing`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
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
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
}`,...L.parameters?.docs?.source}}}})))()}z();export{F as Active,I as CancellationScheduled,L as Trialing,R as __namedExportsOrder,m as default};