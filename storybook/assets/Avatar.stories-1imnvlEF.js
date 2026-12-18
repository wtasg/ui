import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{n,t as r}from"./component-meta-D0dPLEYe.js";import{r as i,t as a}from"./Avatar-BYQjz8Ap.js";var o,s,c,l,u,d,f;function p(){return(p=e((()=>{n(),i(),o=t(),s={title:`Primitives/Avatar`,component:a,parameters:{status:r.status.Avatar,layout:`centered`},args:{fallback:`AL`},argTypes:{size:{control:`select`,options:[`xs`,`sm`,`default`,`lg`,`xl`,`2xl`]}}},c={},l={render:()=>(0,o.jsx)(`div`,{className:`flex flex-wrap items-end gap-4`,children:[`xs`,`sm`,`default`,`lg`,`xl`,`2xl`].map(e=>(0,o.jsx)(a,{size:e,fallback:e.slice(0,2).toUpperCase()},e))})},u={args:{alt:`Ada Lovelace`,fallback:void 0}},d={args:{src:`/sample.png`,alt:`Sample portrait`}},f=[`Fallback`,`Sizes`,`InitialFromAlt`,`Image`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="flex flex-wrap items-end gap-4">
            {(["xs", "sm", "default", "lg", "xl", "2xl"] as const).map((size) => (
                <Avatar key={size} size={size} fallback={size.slice(0, 2).toUpperCase()} />
            ))}
        </div>
    ),
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
    args: {
        alt: "Ada Lovelace",
        fallback: undefined,
    },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
    args: {
        src: "/sample.png",
        alt: "Sample portrait",
    },
}`,...d.parameters?.docs?.source}}}})))()}p();export{c as Fallback,d as Image,u as InitialFromAlt,l as Sizes,f as __namedExportsOrder,s as default};