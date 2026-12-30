import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{M as e,N as r,P as i}from"./iframe-CZsiiij6.js";import{t}from"./jsx-runtime-CKGfaFLx.js";import{n as o,t as s}from"./component-meta-4TWt4MV7.js";import{n as c,t as l}from"./Pagination-DBdFxo2u.js";function u(){let[a,n]=d.useState(4);return f.jsxs(`div`,{className:`space-y-3 text-center`,children:[f.jsx(l,{page:a,pageCount:12,onPageChange:n}),f.jsxs(`p`,{className:`text-sm text-neutral-600`,children:[`Page `,a,` of 12`]})]})}var d,f,p,m,h,g,_,v,y;function b(){return(b=n((()=>{r(),d=a(e(),1),o(),c(),f=t(),i(),{expect:p,userEvent:m,within:h}=__STORYBOOK_MODULE_TEST__,g={title:`Primitives/Pagination`,component:l,parameters:{status:s.status.Pagination,layout:`centered`},args:{page:1,pageCount:4,onPageChange:()=>void 0}},_={render:()=>f.jsx(u,{}),play:async({canvasElement:a})=>{let n=h(a);await p(n.getByRole(`button`,{name:`Go to page 4`})).toHaveAttribute(`aria-current`,`page`),await m.click(n.getByRole(`button`,{name:`Go to next page`})),await p(n.getByText(`Page 5 of 12`)).toBeVisible()}},v={render:()=>f.jsx(l,{page:2,pageCount:6,showEdges:!1,onPageChange:()=>void 0})},y=[`Default`,`Compact`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    render: () => <PaginationDemo />,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByRole("button", { name: "Go to page 4" })).toHaveAttribute(
            "aria-current",
            "page",
        );
        await userEvent.click(canvas.getByRole("button", { name: "Go to next page" }));
        await expect(canvas.getByText("Page 5 of 12")).toBeVisible();
    },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    render: () => (
        <Pagination page={2} pageCount={6} showEdges={false} onPageChange={() => undefined} />
    ),
}`,...v.parameters?.docs?.source}}}})))()}b();export{v as Compact,_ as Default,y as __namedExportsOrder,g as default};