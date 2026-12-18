import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{n,t as r}from"./component-meta-D0dPLEYe.js";import{r as i,t as a}from"./Grid-CyJ7Lzh2.js";var o,s,c,l,u,d,f;function p(){return(p=e((()=>{n(),i(),o=t(),s={title:`Primitives/Grid`,component:a,parameters:{status:r.status.Grid,layout:`padded`},argTypes:{cols:{control:`select`,options:[1,2,3,4,5,6]},gap:{control:`select`,options:[`none`,`sm`,`default`,`lg`,`xl`]}}},c=Array.from({length:6},(e,t)=>t+1),l={render:e=>(0,o.jsx)(a,{...e,children:c.map(e=>(0,o.jsxs)(`div`,{className:`flex h-20 items-center justify-center rounded-lg bg-primary-50 text-sm font-medium text-primary-700`,children:[`Item `,e]},e))})},u={render:()=>(0,o.jsx)(`div`,{className:`space-y-6`,children:[2,3,4].map(e=>(0,o.jsx)(a,{cols:e,gap:`default`,children:c.slice(0,e).map(t=>(0,o.jsxs)(`div`,{className:`flex h-16 items-center justify-center rounded-lg bg-neutral-100 text-sm text-neutral-600`,children:[e,` columns`]},t))},e))})},d={render:()=>(0,o.jsx)(`div`,{className:`space-y-6`,children:[`sm`,`default`,`lg`,`xl`].map(e=>(0,o.jsx)(a,{cols:3,gap:e,children:[1,2,3].map(t=>(0,o.jsxs)(`div`,{className:`flex h-12 items-center justify-center rounded bg-accent-50 text-xs text-accent-700`,children:[`gap `,e]},t))},e))})},f=[`Default`,`Columns`,`Gaps`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
    render: (args) => (
        <Grid {...args}>
            {items.map((item) => (
                <div
                    key={item}
                    className="flex h-20 items-center justify-center rounded-lg bg-primary-50 text-sm font-medium text-primary-700"
                >
                    Item {item}
                </div>
            ))}
        </Grid>
    ),
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="space-y-6">
            {([2, 3, 4] as const).map((cols) => (
                <Grid key={cols} cols={cols} gap="default">
                    {items.slice(0, cols).map((item) => (
                        <div
                            key={item}
                            className="flex h-16 items-center justify-center rounded-lg bg-neutral-100 text-sm text-neutral-600"
                        >
                            {cols} columns
                        </div>
                    ))}
                </Grid>
            ))}
        </div>
    ),
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="space-y-6">
            {(["sm", "default", "lg", "xl"] as const).map((gap) => (
                <Grid key={gap} cols={3} gap={gap}>
                    {[1, 2, 3].map((item) => (
                        <div
                            key={item}
                            className="flex h-12 items-center justify-center rounded bg-accent-50 text-xs text-accent-700"
                        >
                            gap {gap}
                        </div>
                    ))}
                </Grid>
            ))}
        </div>
    ),
}`,...d.parameters?.docs?.source}}}})))()}p();export{u as Columns,l as Default,d as Gaps,f as __namedExportsOrder,s as default};