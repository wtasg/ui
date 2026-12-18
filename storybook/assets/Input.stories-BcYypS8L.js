import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{n,t as r}from"./component-meta-D0dPLEYe.js";import{n as i,t as a}from"./Input-DcGOncFu.js";var o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),i(),o=t(),s={title:`Primitives/Input`,component:a,parameters:{status:r.status.Input,layout:`centered`},args:{placeholder:`you@example.com`},argTypes:{variant:{control:`select`,options:[`default`,`error`]},inputSize:{control:`select`,options:[`sm`,`default`,`lg`]}}},c={},l={render:()=>(0,o.jsxs)(`div`,{className:`w-80 space-y-4`,children:[(0,o.jsx)(a,{inputSize:`sm`,placeholder:`Small input`}),(0,o.jsx)(a,{inputSize:`default`,placeholder:`Default input`}),(0,o.jsx)(a,{inputSize:`lg`,placeholder:`Large input`})]})},u={args:{variant:`error`,defaultValue:`not-an-email`,"aria-invalid":!0}},d={args:{disabled:!0,defaultValue:`Disabled value`}},f={args:{type:`file`}},p=[`Default`,`Sizes`,`Error`,`Disabled`,`FileInput`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="w-80 space-y-4">
            <Input inputSize="sm" placeholder="Small input" />
            <Input inputSize="default" placeholder="Default input" />
            <Input inputSize="lg" placeholder="Large input" />
        </div>
    ),
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
    args: {
        variant: "error",
        defaultValue: "not-an-email",
        "aria-invalid": true,
    },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
    args: {
        disabled: true,
        defaultValue: "Disabled value",
    },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
    args: {
        type: "file",
    },
}`,...f.parameters?.docs?.source}}}})))()}m();export{c as Default,d as Disabled,u as Error,f as FileInput,l as Sizes,p as __namedExportsOrder,s as default};