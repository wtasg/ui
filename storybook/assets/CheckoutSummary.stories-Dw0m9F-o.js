import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{M as n,N as r,P as i}from"./iframe-Dpyg3pUJ.js";import{t as a}from"./jsx-runtime-tLXMZmm6.js";import{n as o,t as s}from"./component-meta-CJ1Aa4d6.js";import{n as c,t as l}from"./cn-Cz78dBHe.js";import{n as u,t as d}from"./createLucideIcon-HBUN_n5a.js";import{a as f,c as p,n as m,o as h,r as g,t as _}from"./Card-Cb8UoVeK.js";import{n as v,o as y,r as b}from"./BillingFormatters-CGKEqUHN.js";import{r as x,t as S}from"./StripeActions-fXzUllwc.js";var C,w;function T(){return(T=t((()=>{u(),(C={name:`lock`,size:24,node:[[`rect`,{width:`18`,height:`11`,x:`3`,y:`11`,rx:`2`,ry:`2`,key:`1w4ew1`}],[`path`,{d:`M7 11V7a5 5 0 0 1 10 0v4`,key:`fwvmzm`}]]}).node,w=d(C)})))()}var E,D,O;function k(){return(k=t((()=>{E=e(n(),1),T(),c(),p(),y(),x(),D=a(),O=E.forwardRef(({lineItems:e,currency:t=`USD`,locale:n=`en-US`,title:r=`Order summary`,planName:i,interval:a,intervalCount:o=1,discount:s=0,tax:c=0,checkoutUrl:u,checkoutLabel:d,onCheckout:p,onCheckoutError:y,loading:x=!1,disabled:C=!1,errorMessage:T,secureNotice:E=`Payments are processed securely by Stripe. You can cancel anytime.`,className:O,...k},A)=>{let j=e.reduce((e,t)=>e+(Number.isFinite(t.amount)?t.amount:0)*(t.quantity??1),0),M=Math.min(Math.max(0,Number.isFinite(s)?s:0),Math.max(0,j)),N=Math.max(0,Number.isFinite(c)?c:0),P=Math.max(0,j-M+N),F=e=>b(e,{currency:t,locale:n});return D.jsxs(_,{ref:A,className:l(`h-full`,O),...k,children:[D.jsxs(f,{children:[D.jsx(h,{children:r}),i||a?D.jsxs(g,{children:[i,i&&a?` · `:null,a?function(e,t){return e===`month`&&t===1?`Billed monthly`:e===`year`&&t===1?`Billed annually`:`Billed every ${v(e,t)}`}(a,o):null]}):null]}),D.jsxs(m,{className:`space-y-4`,children:[e.length>0?D.jsx(`ul`,{className:`space-y-2`,children:e.map((e,t)=>{let n=e.quantity??1;return D.jsxs(`li`,{className:`flex items-start justify-between gap-4 text-sm`,children:[D.jsxs(`div`,{children:[D.jsxs(`p`,{className:`font-medium text-foreground`,children:[e.label,n>1?D.jsxs(`span`,{className:`ms-1 font-normal text-muted-foreground`,children:[`×`,n]}):null]}),e.description?D.jsx(`p`,{className:`text-xs text-muted-foreground`,children:e.description}):null]}),D.jsx(`span`,{className:`shrink-0 font-medium text-foreground`,children:F(e.amount*n)})]},e.id??t)})}):D.jsx(`p`,{className:`text-sm text-muted-foreground`,children:`No line items.`}),D.jsxs(`dl`,{className:`space-y-2 border-t border-border pt-4 text-sm`,children:[D.jsxs(`div`,{className:`flex items-center justify-between gap-4`,children:[D.jsx(`dt`,{className:`text-muted-foreground`,children:`Subtotal`}),D.jsx(`dd`,{className:`font-medium text-foreground`,children:F(j)})]}),M>0?D.jsxs(`div`,{className:`flex items-center justify-between gap-4`,children:[D.jsx(`dt`,{className:`text-muted-foreground`,children:`Discount`}),D.jsxs(`dd`,{className:`font-medium text-green-700 dark:text-green-400`,children:[`−`,F(M)]})]}):null,N>0?D.jsxs(`div`,{className:`flex items-center justify-between gap-4`,children:[D.jsx(`dt`,{className:`text-muted-foreground`,children:`Tax`}),D.jsx(`dd`,{className:`font-medium text-foreground`,children:F(N)})]}):null,D.jsxs(`div`,{className:`flex items-center justify-between gap-4 border-t border-border pt-2 text-base`,children:[D.jsx(`dt`,{className:`font-semibold text-foreground`,children:`Total`}),D.jsx(`dd`,{className:`font-bold text-foreground`,children:F(P)})]})]}),D.jsx(S,{checkoutUrl:u,onCheckout:p,onError:y,loading:x,disabled:C,errorMessage:T,fullWidth:!0,children:d??`Continue to secure checkout`}),E?D.jsxs(`p`,{className:`flex items-start gap-2 text-xs text-muted-foreground`,children:[D.jsx(w,{"aria-hidden":`true`,className:`mt-0.5 h-3.5 w-3.5 shrink-0`}),D.jsx(`span`,{children:E})]}):null]})]})}),O.displayName=`CheckoutSummary`})))()}var A,j,M,N,P,F,I,L;function R(){return(R=t((()=>{r(),o(),k(),A=a(),i(),{expect:j,userEvent:M,within:N}=__STORYBOOK_MODULE_TEST__,P={title:`Billing/CheckoutSummary`,component:O,parameters:{status:s.status.CheckoutSummary,layout:`centered`},args:{planName:`Team`,interval:`month`,lineItems:[{id:`seats`,label:`Team seats`,amount:24,quantity:3}],discount:12,tax:5}},F={render:()=>A.jsx(`div`,{className:`w-[26rem] max-w-full`,children:A.jsx(O,{planName:`Team`,interval:`month`,lineItems:[{id:`seats`,label:`Team seats`,amount:24,quantity:3}],discount:12,tax:5,onCheckout:async()=>{await Promise.resolve()}})}),play:async({canvasElement:e})=>{let t=N(e);await j(t.getAllByText(`$72.00`)).toHaveLength(2),await j(t.getByText(`$65.00`)).toBeVisible(),await M.click(t.getByRole(`button`,{name:`Continue to secure checkout`}))}},I={render:()=>A.jsx(`div`,{className:`w-[26rem] max-w-full`,children:A.jsx(O,{planName:`Scale`,interval:`year`,lineItems:[{id:`scale`,label:`Scale plan`,description:`Annual billing`,amount:790}],checkoutUrl:`https://checkout.stripe.com/c/pay/cs_example`,checkoutLabel:`Pay with Stripe`})})},L=[`Default`,`AnnualWithSessionUrl`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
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
}`,...I.parameters?.docs?.source}}}})))()}R();export{I as AnnualWithSessionUrl,F as Default,L as __namedExportsOrder,P as default};