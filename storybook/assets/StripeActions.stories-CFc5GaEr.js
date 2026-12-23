import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,P as n}from"./iframe-Dpyg3pUJ.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,t as a}from"./component-meta-CJ1Aa4d6.js";import{n as o,r as s,t as c}from"./StripeActions-fXzUllwc.js";function l(){return u.jsxs(`div`,{className:`w-96 space-y-4`,children:[u.jsx(c,{onCheckout:async()=>{await Promise.resolve()}}),u.jsx(o,{onOpenPortal:async()=>{await Promise.resolve()}})]})}var u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{t(),i(),s(),u=r(),n(),{expect:d,userEvent:f,within:p}=__STORYBOOK_MODULE_TEST__,m={title:`Billing/StripeActions`,component:l,parameters:{status:a.status.StripeActions,layout:`centered`}},h={render:()=>u.jsx(l,{}),play:async({canvasElement:e})=>{let t=p(e);await f.click(t.getByRole(`button`,{name:`Continue to secure checkout`})),await f.click(t.getByRole(`button`,{name:`Manage billing`})),await d(t.getByRole(`button`,{name:`Manage billing`})).toBeEnabled()}},g={render:()=>u.jsxs(`div`,{className:`w-96 space-y-4`,children:[u.jsx(c,{checkoutUrl:`https://checkout.stripe.com/c/pay/cs_example`}),u.jsx(o,{portalUrl:`https://billing.stripe.com/p/session_example`}),u.jsx(c,{onCheckout:async()=>{throw Error(`Checkout session could not be created.`)}})]})},_=[`Default`,`LinksAndErrors`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    render: () => <StripeActionsDemo />,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole("button", { name: "Continue to secure checkout" }));
        await userEvent.click(canvas.getByRole("button", { name: "Manage billing" }));
        await expect(canvas.getByRole("button", { name: "Manage billing" })).toBeEnabled();
    },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="w-96 space-y-4">
            <StripeCheckoutButton checkoutUrl="https://checkout.stripe.com/c/pay/cs_example" />
            <StripePortalButton portalUrl="https://billing.stripe.com/p/session_example" />
            <StripeCheckoutButton
                onCheckout={async () => {
                    throw new Error("Checkout session could not be created.");
                }}
            />
        </div>
    ),
}`,...g.parameters?.docs?.source}}}})))()}v();export{h as Default,g as LinksAndErrors,_ as __namedExportsOrder,m as default};