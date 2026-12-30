import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{M,N,P as i}from"./iframe-CZsiiij6.js";import{t}from"./jsx-runtime-CKGfaFLx.js";import{n as f,t as s}from"./component-meta-4TWt4MV7.js";import{o,t as l}from"./Button-CH8r3Glx.js";import{n as u,t as d}from"./cn-7byXUgN7.js";import{c,n as p,t as m}from"./Card-Choc2Db8.js";import{r,t as g}from"./Badge-DbMXRxYv.js";import{n as _,t as v}from"./credit-card-DhDhltMT.js";var y,b,x,S;function C(){return(C=n((()=>{y=a(M(),1),_(),u(),r(),o(),c(),b=t(),x={visa:`Visa`,mastercard:`Mastercard`,amex:`American Express`,american_express:`American Express`,discover:`Discover`,diners:`Diners Club`,jcb:`JCB`,unionpay:`UnionPay`,link:`Link`,cartes_bancaires:`Cartes Bancaires`,eftpos_au:`Eftpos Australia`,unknown:`Card`},S=y.forwardRef(({paymentMethod:a,onSetDefault:n,onEdit:M,onRemove:N,actions:i,className:t,...f},s)=>{let o=x[a.brand]??x.unknown,u=`${o} ending in ${a.last4}`,c=n!==void 0&&!a.isDefault;return b.jsx(m,{ref:s,className:d(`h-full`,t),...f,children:b.jsxs(p,{className:`space-y-4 pt-6`,children:[b.jsxs(`div`,{className:`flex flex-wrap items-start justify-between gap-3`,children:[b.jsxs(`div`,{className:`flex items-center gap-3`,children:[b.jsx(`span`,{className:`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-muted text-muted-foreground`,children:b.jsx(v,{"aria-hidden":`true`,className:`h-5 w-5`})}),b.jsxs(`div`,{children:[b.jsx(`p`,{className:`font-semibold text-foreground`,children:o}),b.jsxs(`p`,{className:`text-sm text-muted-foreground`,children:[`•••• •••• •••• `,a.last4]})]})]}),a.isDefault?b.jsx(g,{variant:`success`,className:`bg-ui-success-fill`,children:`Default`}):null]}),b.jsxs(`dl`,{className:`grid gap-2 text-sm sm:grid-cols-2`,children:[b.jsxs(`div`,{children:[b.jsx(`dt`,{className:`text-xs text-muted-foreground`,children:`Expires`}),b.jsx(`dd`,{className:`font-medium text-foreground`,children:function(a,n){let M=Number.isFinite(a)?Math.min(12,Math.max(1,Math.trunc(a))):1,N=Number.isFinite(n)?Math.trunc(n):new Date().getFullYear();return`${String(M).padStart(2,`0`)}/${N}`}(a.expMonth,a.expYear)})]}),a.cardholderName?b.jsxs(`div`,{children:[b.jsx(`dt`,{className:`text-xs text-muted-foreground`,children:`Cardholder`}),b.jsx(`dd`,{className:`font-medium text-foreground`,children:a.cardholderName})]}):null,a.billingEmail?b.jsxs(`div`,{children:[b.jsx(`dt`,{className:`text-xs text-muted-foreground`,children:`Billing email`}),b.jsx(`dd`,{className:`font-medium text-foreground`,children:a.billingEmail})]}):null]}),c||M||N||i?b.jsxs(`div`,{className:`flex flex-wrap gap-2 border-t border-border pt-4`,children:[c?b.jsx(l,{type:`button`,size:`sm`,priority:`secondary`,ariaLabel:`Set ${u} as default`,onClick:()=>n?.(a),children:`Set as default`}):null,M?b.jsx(l,{type:`button`,size:`sm`,priority:`tertiary`,ariaLabel:`Edit ${u}`,onClick:()=>M(a),children:`Edit`}):null,N?b.jsx(l,{type:`button`,size:`sm`,priority:`tertiary`,ariaLabel:`Remove ${u}`,onClick:()=>N(a),children:`Remove`}):null,i]}):null]})})}),S.displayName=`PaymentMethodCard`})))()}var w,T,E,D,O,k,A,j,e;function h(){return(h=n((()=>{N(),f(),C(),w=t(),i(),{expect:T,userEvent:E,within:D}=__STORYBOOK_MODULE_TEST__,O={id:`pm_123`,brand:`visa`,last4:`4242`,expMonth:12,expYear:2028,cardholderName:`Ada Lovelace`,billingEmail:`billing@acme.example`,isDefault:!0},k={title:`Billing/PaymentMethodCard`,component:S,parameters:{status:s.status.PaymentMethodCard,layout:`centered`},args:{paymentMethod:O}},A={render:()=>w.jsx(`div`,{className:`w-[26rem] max-w-full`,children:w.jsx(S,{paymentMethod:O,onEdit:()=>void 0,onRemove:()=>void 0})}),play:async({canvasElement:a})=>{let n=D(a);await T(n.getByText(`Default`)).toBeVisible(),await T(n.getByText(`12/2028`)).toBeVisible(),await E.click(n.getByRole(`button`,{name:`Edit Visa ending in 4242`}))}},j={render:()=>w.jsx(`div`,{className:`w-[26rem] max-w-full`,children:w.jsx(S,{paymentMethod:{id:`pm_456`,brand:`mastercard`,last4:`4444`,expMonth:4,expYear:2029},onSetDefault:()=>void 0,onRemove:()=>void 0})})},e=[`Default`,`SetAsDefault`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source}}}})))()}h();export{A as Default,j as SetAsDefault,e as __namedExportsOrder,k as default};