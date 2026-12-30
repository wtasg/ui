import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{M,N,P}from"./iframe-CZsiiij6.js";import{t}from"./jsx-runtime-CKGfaFLx.js";import{n as p,t as s}from"./component-meta-4TWt4MV7.js";import{n as d,t as l}from"./cn-7byXUgN7.js";import{a as u,c,n as f,o,r,t as h}from"./Card-Choc2Db8.js";import{n as g,t as _}from"./createLucideIcon-D9ztmpdm.js";import{n as v,o as y,r as b}from"./BillingFormatters-BMf8TpzB.js";import{r as x,t as S}from"./StripeActions-B2TKLR9W.js";var C,w;function T(){return(T=n((()=>{g(),(C={name:`lock`,size:24,node:[[`rect`,{width:`18`,height:`11`,x:`3`,y:`11`,rx:`2`,ry:`2`,key:`1w4ew1`}],[`path`,{d:`M7 11V7a5 5 0 0 1 10 0v4`,key:`fwvmzm`}]]}).node,w=_(C)})))()}var E,D,O;function k(){return(k=n((()=>{E=a(M(),1),T(),d(),c(),y(),x(),D=t(),O=E.forwardRef(({lineItems:a,currency:n=`USD`,locale:M=`en-US`,title:N=`Order summary`,planName:P,interval:t,intervalCount:p=1,discount:s=0,tax:d=0,checkoutUrl:c,checkoutLabel:g,onCheckout:_,onCheckoutError:y,loading:x=!1,disabled:C=!1,errorMessage:T,secureNotice:E=`Payments are processed securely by Stripe. You can cancel anytime.`,className:O,...k},A)=>{let j=a.reduce((a,n)=>a+(Number.isFinite(n.amount)?n.amount:0)*(n.quantity??1),0),e=Math.min(Math.max(0,Number.isFinite(s)?s:0),Math.max(0,j)),m=Math.max(0,Number.isFinite(d)?d:0),i=Math.max(0,j-e+m),F=a=>b(a,{currency:n,locale:M});return D.jsxs(h,{ref:A,className:l(`h-full`,O),...k,children:[D.jsxs(u,{children:[D.jsx(o,{children:N}),P||t?D.jsxs(r,{children:[P,P&&t?` · `:null,t?t===`month`&&p===1?`Billed monthly`:t===`year`&&p===1?`Billed annually`:`Billed every ${v(t,p)}`:null]}):null]}),D.jsxs(f,{className:`space-y-4`,children:[a.length>0?D.jsx(`ul`,{className:`space-y-2`,children:a.map((a,n)=>{let M=a.quantity??1;return D.jsxs(`li`,{className:`flex items-start justify-between gap-4 text-sm`,children:[D.jsxs(`div`,{children:[D.jsxs(`p`,{className:`font-medium text-foreground`,children:[a.label,M>1?D.jsxs(`span`,{className:`ms-1 font-normal text-muted-foreground`,children:[`×`,M]}):null]}),a.description?D.jsx(`p`,{className:`text-xs text-muted-foreground`,children:a.description}):null]}),D.jsx(`span`,{className:`shrink-0 font-medium text-foreground`,children:F(a.amount*M)})]},a.id??n)})}):D.jsx(`p`,{className:`text-sm text-muted-foreground`,children:`No line items.`}),D.jsxs(`dl`,{className:`space-y-2 border-t border-border pt-4 text-sm`,children:[D.jsxs(`div`,{className:`flex items-center justify-between gap-4`,children:[D.jsx(`dt`,{className:`text-muted-foreground`,children:`Subtotal`}),D.jsx(`dd`,{className:`font-medium text-foreground`,children:F(j)})]}),e>0?D.jsxs(`div`,{className:`flex items-center justify-between gap-4`,children:[D.jsx(`dt`,{className:`text-muted-foreground`,children:`Discount`}),D.jsxs(`dd`,{className:`font-medium text-ui-success-text`,children:[`−`,F(e)]})]}):null,m>0?D.jsxs(`div`,{className:`flex items-center justify-between gap-4`,children:[D.jsx(`dt`,{className:`text-muted-foreground`,children:`Tax`}),D.jsx(`dd`,{className:`font-medium text-foreground`,children:F(m)})]}):null,D.jsxs(`div`,{className:`flex items-center justify-between gap-4 border-t border-border pt-2 text-base`,children:[D.jsx(`dt`,{className:`font-semibold text-foreground`,children:`Total`}),D.jsx(`dd`,{className:`font-bold text-foreground`,children:F(i)})]})]}),D.jsx(S,{checkoutUrl:c,onCheckout:_,onError:y,loading:x,disabled:C,errorMessage:T,fullWidth:!0,children:g??`Continue to secure checkout`}),E?D.jsxs(`p`,{className:`flex items-start gap-2 text-xs text-muted-foreground`,children:[D.jsx(w,{"aria-hidden":`true`,className:`mt-0.5 h-3.5 w-3.5 shrink-0`}),D.jsx(`span`,{children:E})]}):null]})]})}),O.displayName=`CheckoutSummary`})))()}var A,j,e,m,i,F,I,L;function R(){return(R=n((()=>{N(),p(),k(),A=t(),P(),{expect:j,userEvent:e,within:m}=__STORYBOOK_MODULE_TEST__,i={title:`Billing/CheckoutSummary`,component:O,parameters:{status:s.status.CheckoutSummary,layout:`centered`},args:{planName:`Team`,interval:`month`,lineItems:[{id:`seats`,label:`Team seats`,amount:24,quantity:3}],discount:12,tax:5}},F={render:()=>A.jsx(`div`,{className:`w-[26rem] max-w-full`,children:A.jsx(O,{planName:`Team`,interval:`month`,lineItems:[{id:`seats`,label:`Team seats`,amount:24,quantity:3}],discount:12,tax:5,onCheckout:async()=>{await Promise.resolve()}})}),play:async({canvasElement:a})=>{let n=m(a);await j(n.getAllByText(`$72.00`)).toHaveLength(2),await j(n.getByText(`$65.00`)).toBeVisible(),await e.click(n.getByRole(`button`,{name:`Continue to secure checkout`}))}},I={render:()=>A.jsx(`div`,{className:`w-[26rem] max-w-full`,children:A.jsx(O,{planName:`Scale`,interval:`year`,lineItems:[{id:`scale`,label:`Scale plan`,description:`Annual billing`,amount:790}],checkoutUrl:`https://checkout.stripe.com/c/pay/cs_example`,checkoutLabel:`Pay with Stripe`})})},L=[`Default`,`AnnualWithSessionUrl`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="w-[26rem] max-w-full">
            <CheckoutSummary
                planName="Team"
                interval="month"
                lineItems={[{ id: "seats", label: "Team seats", amount: 24, quantity: 3 }]}
                discount={12}
                tax={5}
                onCheckout={async () => {
                    await Promise.resolve();
                }}
            />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getAllByText("$72.00")).toHaveLength(2);
        await expect(canvas.getByText("$65.00")).toBeVisible();
        await userEvent.click(canvas.getByRole("button", { name: "Continue to secure checkout" }));
    },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="w-[26rem] max-w-full">
            <CheckoutSummary
                planName="Scale"
                interval="year"
                lineItems={[
                    {
                        id: "scale",
                        label: "Scale plan",
                        description: "Annual billing",
                        amount: 790,
                    },
                ]}
                checkoutUrl="https://checkout.stripe.com/c/pay/cs_example"
                checkoutLabel="Pay with Stripe"
            />
        </div>
    ),
}`,...I.parameters?.docs?.source}}}})))()}R();export{I as AnnualWithSessionUrl,F as Default,L as __namedExportsOrder,i as default};