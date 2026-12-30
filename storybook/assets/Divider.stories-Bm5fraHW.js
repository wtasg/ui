import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-CKGfaFLx.js";import{n as e,t as i}from"./component-meta-4TWt4MV7.js";import{r,t as a}from"./Divider-DxqlOROt.js";var o,s,c,l,u,d,f;function p(){return(p=n((()=>{e(),r(),o=t(),s={title:`Primitives/Divider`,component:a,parameters:{status:i.status.Divider,layout:`padded`},argTypes:{orientation:{control:`select`,options:[`horizontal`,`vertical`]},spacing:{control:`select`,options:[`none`,`sm`,`default`,`lg`]},decorative:{control:`boolean`}}},c={args:{orientation:`horizontal`,spacing:`default`}},l={render:()=>o.jsxs(`div`,{className:`flex h-16 items-center gap-4`,children:[o.jsx(`span`,{className:`text-sm`,children:`Item one`}),o.jsx(a,{orientation:`vertical`,spacing:`default`,className:`h-8`}),o.jsx(`span`,{className:`text-sm`,children:`Item two`}),o.jsx(a,{orientation:`vertical`,spacing:`default`,className:`h-8`}),o.jsx(`span`,{className:`text-sm`,children:`Item three`})]})},u={render:()=>o.jsx(`div`,{className:`w-80`,children:[`sm`,`default`,`lg`].map(n=>o.jsxs(`div`,{children:[o.jsxs(`p`,{className:`text-xs text-neutral-500`,children:[`spacing `,n]}),o.jsx(a,{spacing:n})]},n))})},d={args:{decorative:!1,orientation:`horizontal`}},f=[`Horizontal`,`Vertical`,`Spacings`,`SemanticSeparator`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
    args: {
        orientation: "horizontal",
        spacing: "default",
    },
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="flex h-16 items-center gap-4">
            <span className="text-sm">Item one</span>
            <Divider orientation="vertical" spacing="default" className="h-8" />
            <span className="text-sm">Item two</span>
            <Divider orientation="vertical" spacing="default" className="h-8" />
            <span className="text-sm">Item three</span>
        </div>
    ),
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="w-80">
            {(["sm", "default", "lg"] as const).map((spacing) => (
                <div key={spacing}>
                    <p className="text-xs text-neutral-500">spacing {spacing}</p>
                    <Divider spacing={spacing} />
                </div>
            ))}
        </div>
    ),
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
    args: {
        decorative: false,
        orientation: "horizontal",
    },
}`,...d.parameters?.docs?.source}}}})))()}p();export{c as Horizontal,d as SemanticSeparator,u as Spacings,l as Vertical,f as __namedExportsOrder,s as default};