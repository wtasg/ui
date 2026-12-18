import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{n,t as r}from"./component-meta-D0dPLEYe.js";import{n as i,t as a}from"./Section-DyWEIO7-.js";var o,s,c,l,u,d;function f(){return(f=e((()=>{n(),i(),o=t(),s={title:`Primitives/Section`,component:a,parameters:{status:r.status.Section,layout:`fullscreen`},argTypes:{spacing:{control:`select`,options:[`none`,`sm`,`default`,`lg`,`xl`]},background:{control:`select`,options:[`default`,`muted`,`primary`,`accent`,`dark`]},as:{control:`select`,options:[`section`,`div`,`article`,`aside`]}}},c={args:{spacing:`default`,background:`default`,children:(0,o.jsxs)(`div`,{className:`mx-auto max-w-3xl px-6`,children:[(0,o.jsx)(`h2`,{className:`text-2xl font-bold text-neutral-900`,children:`Section content`}),(0,o.jsx)(`p`,{className:`mt-2 text-neutral-600`,children:`Sections control vertical spacing and background color for page regions.`})]})}},l={render:()=>(0,o.jsx)(`div`,{children:[`default`,`muted`,`primary`,`accent`,`dark`].map(e=>(0,o.jsx)(a,{background:e,spacing:`sm`,children:(0,o.jsx)(`div`,{className:`mx-auto max-w-3xl px-6`,children:(0,o.jsxs)(`h3`,{className:`text-lg font-semibold capitalize`,children:[e,` background`]})})},e))})},u={render:()=>(0,o.jsx)(`div`,{children:[`none`,`sm`,`default`,`lg`,`xl`].map(e=>(0,o.jsx)(a,{spacing:e,background:`muted`,className:`border-b border-neutral-200`,children:(0,o.jsxs)(`div`,{className:`mx-auto max-w-3xl px-6 text-sm text-neutral-600`,children:[`spacing `,e]})},e))})},d=[`Default`,`Backgrounds`,`Spacing`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
    args: {
        spacing: "default",
        background: "default",
        children: (
            <div className="mx-auto max-w-3xl px-6">
                <h2 className="text-2xl font-bold text-neutral-900">Section content</h2>
                <p className="mt-2 text-neutral-600">
                    Sections control vertical spacing and background color for page regions.
                </p>
            </div>
        ),
    },
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div>
            {(["default", "muted", "primary", "accent", "dark"] as const).map((background) => (
                <Section key={background} background={background} spacing="sm">
                    <div className="mx-auto max-w-3xl px-6">
                        <h3 className="text-lg font-semibold capitalize">
                            {background} background
                        </h3>
                    </div>
                </Section>
            ))}
        </div>
    ),
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div>
            {(["none", "sm", "default", "lg", "xl"] as const).map((spacing) => (
                <Section
                    key={spacing}
                    spacing={spacing}
                    background="muted"
                    className="border-b border-neutral-200"
                >
                    <div className="mx-auto max-w-3xl px-6 text-sm text-neutral-600">
                        spacing {spacing}
                    </div>
                </Section>
            ))}
        </div>
    ),
}`,...u.parameters?.docs?.source}}}})))()}f();export{l as Backgrounds,c as Default,u as Spacing,d as __namedExportsOrder,s as default};