import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{n,t as r}from"./component-meta-D0dPLEYe.js";import{r as i,t as a}from"./Container-BaKo2dvZ.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),i(),o=t(),s={title:`Primitives/Container`,component:a,parameters:{status:r.status.Container,layout:`fullscreen`},argTypes:{size:{control:`select`,options:[`sm`,`md`,`lg`,`xl`,`2xl`,`full`]}}},c={args:{children:(0,o.jsx)(`div`,{className:`rounded-md border border-dashed border-neutral-400 bg-white p-6 text-center text-sm text-neutral-600`,children:`Container content`})}},l={render:()=>(0,o.jsx)(`div`,{className:`space-y-4 bg-neutral-100 py-8`,children:[`sm`,`md`,`lg`,`xl`,`2xl`,`full`].map(e=>(0,o.jsx)(a,{size:e,children:(0,o.jsxs)(`div`,{className:`rounded-md border border-dashed border-neutral-400 bg-white p-4 text-center text-sm text-neutral-600`,children:[`Container `,e]})},e))})},u=[`Default`,`Sizes`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
    args: {
        children: (
            <div className="rounded-md border border-dashed border-neutral-400 bg-white p-6 text-center text-sm text-neutral-600">
                Container content
            </div>
        ),
    },
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="space-y-4 bg-neutral-100 py-8">
            {(["sm", "md", "lg", "xl", "2xl", "full"] as const).map((size) => (
                <Container key={size} size={size}>
                    <div className="rounded-md border border-dashed border-neutral-400 bg-white p-4 text-center text-sm text-neutral-600">
                        Container {size}
                    </div>
                </Container>
            ))}
        </div>
    ),
}`,...l.parameters?.docs?.source}}}})))()}d();export{c as Default,l as Sizes,u as __namedExportsOrder,s as default};