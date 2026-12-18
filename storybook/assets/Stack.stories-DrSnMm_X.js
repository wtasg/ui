import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{n,t as r}from"./component-meta-D0dPLEYe.js";import{n as i,t as a}from"./Stack-CBRpvpHw.js";var o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),i(),o=t(),s={title:`Primitives/Stack`,component:a,parameters:{status:r.status.Stack,layout:`padded`},argTypes:{direction:{control:`select`,options:[`vertical`,`horizontal`]},gap:{control:`select`,options:[`none`,`xs`,`sm`,`default`,`lg`,`xl`,`2xl`]},align:{control:`select`,options:[`start`,`center`,`end`,`stretch`,`baseline`]},justify:{control:`select`,options:[`start`,`center`,`end`,`between`,`around`,`evenly`]},wrap:{control:`boolean`}}},c=({children:e})=>(0,o.jsx)(`div`,{className:`rounded-md bg-primary-100 px-4 py-2 text-sm font-medium text-primary-700`,children:e}),l={args:{direction:`vertical`,gap:`default`,children:(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(c,{children:`One`}),(0,o.jsx)(c,{children:`Two`}),(0,o.jsx)(c,{children:`Three`})]})}},u={args:{direction:`horizontal`,gap:`default`,align:`center`,children:(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(c,{children:`One`}),(0,o.jsx)(c,{children:`Two`}),(0,o.jsx)(c,{children:`Three`})]})}},d={args:{direction:`horizontal`,gap:`default`,justify:`between`,align:`center`,children:(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(c,{children:`Left`}),(0,o.jsx)(c,{children:`Right`})]})}},f={args:{direction:`horizontal`,gap:`sm`,wrap:!0,children:Array.from({length:8},(e,t)=>(0,o.jsxs)(c,{children:[`Item `,t+1]},String(t)))}},p=[`Vertical`,`Horizontal`,`SpaceBetween`,`Wrapping`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
    args: {
        direction: "vertical",
        gap: "default",
        children: (
            <>
                <Box>One</Box>
                <Box>Two</Box>
                <Box>Three</Box>
            </>
        ),
    },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
    args: {
        direction: "horizontal",
        gap: "default",
        align: "center",
        children: (
            <>
                <Box>One</Box>
                <Box>Two</Box>
                <Box>Three</Box>
            </>
        ),
    },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
    args: {
        direction: "horizontal",
        gap: "default",
        justify: "between",
        align: "center",
        children: (
            <>
                <Box>Left</Box>
                <Box>Right</Box>
            </>
        ),
    },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
    args: {
        direction: "horizontal",
        gap: "sm",
        wrap: true,
        children: Array.from({ length: 8 }, (_, index) => (
            <Box key={String(index)}>Item {index + 1}</Box>
        )),
    },
}`,...f.parameters?.docs?.source}}}})))()}m();export{u as Horizontal,d as SpaceBetween,l as Vertical,f as Wrapping,p as __namedExportsOrder,s as default};