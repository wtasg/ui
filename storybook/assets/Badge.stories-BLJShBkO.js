import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{n,t as r}from"./component-meta-D0dPLEYe.js";import{r as i,t as a}from"./Badge-B5Sr2Q2B.js";var o,s,c,l,u,d;function f(){return(f=e((()=>{n(),i(),o=t(),s={title:`Primitives/Badge`,component:a,parameters:{status:r.status.Badge,layout:`centered`},args:{children:`Badge`},argTypes:{variant:{control:`select`,options:[`default`,`secondary`,`outline`,`destructive`,`success`,`warning`]},size:{control:`select`,options:[`sm`,`default`,`lg`]}}},c={},l={render:()=>(0,o.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,o.jsx)(a,{children:`Default`}),(0,o.jsx)(a,{variant:`secondary`,children:`Secondary`}),(0,o.jsx)(a,{variant:`outline`,children:`Outline`}),(0,o.jsx)(a,{variant:`destructive`,children:`Destructive`}),(0,o.jsx)(a,{variant:`success`,children:`Success`}),(0,o.jsx)(a,{variant:`warning`,children:`Warning`})]})},u={render:()=>(0,o.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,o.jsx)(a,{variant:`success`,size:`sm`,children:`Small`}),(0,o.jsx)(a,{variant:`success`,size:`default`,children:`Default`}),(0,o.jsx)(a,{variant:`success`,size:`lg`,children:`Large`})]})},d=[`Default`,`Variants`,`Sizes`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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