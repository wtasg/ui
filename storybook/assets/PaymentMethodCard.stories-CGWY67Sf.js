import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{M as n,N as r,P as i}from"./iframe-Dpyg3pUJ.js";import{t as a}from"./jsx-runtime-tLXMZmm6.js";import{n as o,t as s}from"./component-meta-CJ1Aa4d6.js";import{n as c,t as l}from"./cn-Cz78dBHe.js";import{o as u,t as d}from"./Button-B4fj5dfb.js";import{n as f,t as p}from"./credit-card-CFw_PV0g.js";import{c as m,n as h,t as g}from"./Card-Cb8UoVeK.js";import{r as _,t as v}from"./Badge-BuGYEnz7.js";var y,b,x,S;function C(){return(C=t((()=>{y=e(n(),1),f(),c(),_(),u(),m(),b=a(),x={visa:`Visa`,mastercard:`Mastercard`,amex:`American Express`,american_express:`American Express`,discover:`Discover`,diners:`Diners Club`,jcb:`JCB`,unionpay:`UnionPay`,link:`Link`,cartes_bancaires:`Cartes Bancaires`,eftpos_au:`Eftpos Australia`,unknown:`Card`},S=y.forwardRef(({paymentMethod:e,onSetDefault:t,onEdit:n,onRemove:r,actions:i,className:a,...o},s)=>{let c=x[e.brand]??x.unknown,u=`${c} ending in ${e.last4}`,f=t!==void 0&&!e.isDefault;return b.jsx(g,{ref:s,className:l(`h-full`,a),...o,children:b.jsxs(h,{className:`space-y-4 pt-6`,children:[b.jsxs(`div`,{className:`flex flex-wrap items-start justify-between gap-3`,children:[b.jsxs(`div`,{className:`flex items-center gap-3`,children:[b.jsx(`span`,{className:`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-muted text-muted-foreground`,children:b.jsx(p,{"aria-hidden":`true`,className:`h-5 w-5`})}),b.jsxs(`div`,{children:[b.jsx(`p`,{className:`font-semibold text-foreground`,children:c}),b.jsxs(`p`,{className:`text-sm text-muted-foreground`,children:[`•••• •••• •••• `,e.last4]})]})]}),e.isDefault?b.jsx(v,{variant:`success`,className:`bg-green-700`,children:`Default`}):null]}),b.jsxs(`dl`,{className:`grid gap-2 text-sm sm:grid-cols-2`,children:[b.jsxs(`div`,{children:[b.jsx(`dt`,{className:`text-xs text-muted-foreground`,children:`Expires`}),b.jsx(`dd`,{className:`font-medium text-foreground`,children:function(e,t){let n=Number.isFinite(e)?Math.min(12,Math.max(1,Math.trunc(e))):1,r=Number.isFinite(t)?Math.trunc(t):new Date().getFullYear();return`${String(n).padStart(2,`0`)}/${r}`}(e.expMonth,e.expYear)})]}),e.cardholderName?b.jsxs(`div`,{children:[b.jsx(`dt`,{className:`text-xs text-muted-foreground`,children:`Cardholder`}),b.jsx(`dd`,{className:`font-medium text-foreground`,children:e.cardholderName})]}):null,e.billingEmail?b.jsxs(`div`,{children:[b.jsx(`dt`,{className:`text-xs text-muted-foreground`,children:`Billing email`}),b.jsx(`dd`,{className:`font-medium text-foreground`,children:e.billingEmail})]}):null]}),f||n||r||i?b.jsxs(`div`,{className:`flex flex-wrap gap-2 border-t border-border pt-4`,children:[f?b.jsx(d,{type:`button`,size:`sm`,priority:`secondary`,ariaLabel:`Set ${u} as default`,onClick:()=>t?.(e),children:`Set as default`}):null,n?b.jsx(d,{type:`button`,size:`sm`,priority:`tertiary`,ariaLabel:`Edit ${u}`,onClick:()=>n(e),children:`Edit`}):null,r?b.jsx(d,{type:`button`,size:`sm`,priority:`tertiary`,ariaLabel:`Remove ${u}`,onClick:()=>r(e),children:`Remove`}):null,i]}):null]})})}),S.displayName=`PaymentMethodCard`})))()}var w,T,E,D,O,k,A,j,M;function N(){return(N=t((()=>{r(),o(),C(),w=a(),i(),{expect:T,userEvent:E,within:D}=__STORYBOOK_MODULE_TEST__,O={id:`pm_123`,brand:`visa`,last4:`4242`,expMonth:12,expYear:2028,cardholderName:`Ada Lovelace`,billingEmail:`billing@acme.example`,isDefault:!0},k={title:`Billing/PaymentMethodCard`,component:S,parameters:{status:s.status.PaymentMethodCard,layout:`centered`},args:{paymentMethod:O}},A={render:()=>w.jsx(`div`,{className:`w-[26rem] max-w-full`,children:w.jsx(S,{paymentMethod:O,onEdit:()=>void 0,onRemove:()=>void 0})}),play:async({canvasElement:e})=>{let t=D(e);await T(t.getByText(`Default`)).toBeVisible(),await T(t.getByText(`12/2028`)).toBeVisible(),await E.click(t.getByRole(`button`,{name:`Edit Visa ending in 4242`}))}},j={render:()=>w.jsx(`div`,{className:`w-[26rem] max-w-full`,children:w.jsx(S,{paymentMethod:{id:`pm_456`,brand:`mastercard`,last4:`4444`,expMonth:4,expYear:2029},onSetDefault:()=>void 0,onRemove:()=>void 0})})},M=[`Default`,`SetAsDefault`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="w-[26rem] max-w-full">
            <PaymentMethodCard
                paymentMethod={paymentMethod}
                onEdit={() => undefined}
                onRemove={() => undefined}
            />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByText("Default")).toBeVisible();
        await expect(canvas.getByText("12/2028")).toBeVisible();
        await userEvent.click(canvas.getByRole("button", { name: "Edit Visa ending in 4242" }));
    },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="w-[26rem] max-w-full">
            <PaymentMethodCard
                paymentMethod={{
                    id: "pm_456",
                    brand: "mastercard",
                    last4: "4444",
                    expMonth: 4,
                    expYear: 2029,
                }}
                onSetDefault={() => undefined}
                onRemove={() => undefined}
            />
        </div>
    ),
}`,...j.parameters?.docs?.source}}}})))()}N();export{A as Default,j as SetAsDefault,M as __namedExportsOrder,k as default};