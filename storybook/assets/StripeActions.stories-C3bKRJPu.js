import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{N as s,P as e}from"./iframe-CZsiiij6.js";import{t}from"./jsx-runtime-CKGfaFLx.js";import{n as i,t as a}from"./component-meta-4TWt4MV7.js";import{n as o,r,t as c}from"./StripeActions-B2TKLR9W.js";function l(){return u.jsxs(`div`,{className:`w-96 space-y-4`,children:[u.jsx(c,{onCheckout:async()=>{await Promise.resolve()}}),u.jsx(o,{onOpenPortal:async()=>{await Promise.resolve()}})]})}var u,d,f,p,m,h,g,_;function v(){return(v=n((()=>{s(),i(),r(),u=t(),e(),{expect:d,userEvent:f,within:p}=__STORYBOOK_MODULE_TEST__,m={title:`Billing/StripeActions`,component:l,parameters:{status:a.status.StripeActions,layout:`centered`}},h={render:()=>u.jsx(l,{}),play:async({canvasElement:n})=>{let s=p(n);await f.click(s.getByRole(`button`,{name:`Continue to secure checkout`})),await f.click(s.getByRole(`button`,{name:`Manage billing`})),await d(s.getByRole(`button`,{name:`Manage billing`})).toBeEnabled()}},g={render:()=>u.jsxs(`div`,{className:`w-96 space-y-4`,children:[u.jsx(c,{checkoutUrl:`https://checkout.stripe.com/c/pay/cs_example`}),u.jsx(o,{portalUrl:`https://billing.stripe.com/p/session_example`}),u.jsx(c,{onCheckout:async()=>{throw Error(`Checkout session could not be created.`)}})]})},_=[`Default`,`LinksAndErrors`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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