import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-CKGfaFLx.js";import{n as e,t as i}from"./component-meta-4TWt4MV7.js";import{r,t as a}from"./Badge-DbMXRxYv.js";var o,s,c,l,u,d;function f(){return(f=n((()=>{e(),r(),o=t(),s={title:`Primitives/Badge`,component:a,parameters:{status:i.status.Badge,layout:`centered`},args:{children:`Badge`},argTypes:{variant:{control:`select`,options:[`default`,`secondary`,`outline`,`destructive`,`success`,`warning`]},size:{control:`select`,options:[`sm`,`default`,`lg`]}}},c={},l={render:()=>o.jsxs(`div`,{className:`flex flex-wrap items-center gap-2`,children:[o.jsx(a,{children:`Default`}),o.jsx(a,{variant:`secondary`,children:`Secondary`}),o.jsx(a,{variant:`outline`,children:`Outline`}),o.jsx(a,{variant:`destructive`,children:`Destructive`}),o.jsx(a,{variant:`success`,children:`Success`}),o.jsx(a,{variant:`warning`,children:`Warning`})]})},u={render:()=>o.jsxs(`div`,{className:`flex items-center gap-2`,children:[o.jsx(a,{variant:`success`,size:`sm`,children:`Small`}),o.jsx(a,{variant:`success`,size:`default`,children:`Default`}),o.jsx(a,{variant:`success`,size:`lg`,children:`Large`})]})},d=[`Default`,`Variants`,`Sizes`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="flex flex-wrap items-center gap-2">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
        </div>
    ),
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="flex items-center gap-2">
            <Badge variant="success" size="sm">
                Small
            </Badge>
            <Badge variant="success" size="default">
                Default
            </Badge>
            <Badge variant="success" size="lg">
                Large
            </Badge>
        </div>
    ),
}`,...u.parameters?.docs?.source}}}})))()}f();export{c as Default,u as Sizes,l as Variants,d as __namedExportsOrder,s as default};