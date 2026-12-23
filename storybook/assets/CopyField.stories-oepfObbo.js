import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./component-meta-CJ1Aa4d6.js";import{n as r,t as i}from"./CopyField-Buw8-UNv.js";var a,o,s,c;function l(){return(l=e((()=>{t(),r(),a={title:`Primitives/CopyField`,component:i,parameters:{status:n.status.CopyField,layout:`centered`}},o={args:{label:`API endpoint`,value:`https://api.example.com/v1/workspaces/ws_123`,description:`Use this endpoint for server-to-server requests.`}},s={args:{label:`Signing secret`,value:`whsec_1234567890abcdef`,maskValue:!0,revealable:!0,copyLabel:`Copy secret`,description:`Rotate the secret if it is exposed.`}},c=[`Default`,`MaskedSecret`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
    args: {
        label: "API endpoint",
        value: "https://api.example.com/v1/workspaces/ws_123",
        description: "Use this endpoint for server-to-server requests.",
    },
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
    args: {
        label: "Signing secret",
        value: "whsec_1234567890abcdef",
        maskValue: true,
        revealable: true,
        copyLabel: "Copy secret",
        description: "Rotate the secret if it is exposed.",
    },
}`,...s.parameters?.docs?.source}}}})))()}l();export{o as Default,s as MaskedSecret,c as __namedExportsOrder,a as default};