import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{M as u}from"./iframe-CZsiiij6.js";import{t}from"./jsx-runtime-CKGfaFLx.js";import{n as i,t as e}from"./component-meta-4TWt4MV7.js";import{o,t as s}from"./Button-CH8r3Glx.js";import{n as c,t as l}from"./cn-7byXUgN7.js";import{r,t as d}from"./Badge-DbMXRxYv.js";import{n as f,t as p}from"./Breadcrumbs-CPmvn8Kt.js";var m,h,g;function _(){return(_=n((()=>{m=a(u(),1),c(),h=t(),g=m.forwardRef(({title:a,description:n,breadcrumbs:u,actions:t,badge:i,metadata:e,titleAs:o=`h1`,className:s,...c},r)=>h.jsxs(`header`,{ref:r,className:l(`flex flex-col gap-4 border-b border-border pb-6 text-foreground`,s),...c,children:[u?h.jsx(`div`,{className:`min-w-0`,children:u}):null,h.jsxs(`div`,{className:`flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between`,children:[h.jsxs(`div`,{className:`min-w-0 space-y-1.5`,children:[h.jsxs(`div`,{className:`flex flex-wrap items-center gap-2`,children:[h.jsx(o,{className:`text-2xl font-semibold tracking-tight sm:text-3xl`,children:a}),i]}),n?h.jsx(`p`,{className:`max-w-2xl text-sm text-muted-foreground`,children:n}):null,e?h.jsx(`div`,{className:`flex flex-wrap items-center gap-3 pt-1 text-xs text-muted-foreground`,children:e}):null]}),t?h.jsx(`div`,{className:`flex shrink-0 flex-wrap items-center gap-2`,children:t}):null]})]})),g.displayName=`PageHeader`})))()}var v,y,b,x,S;function C(){return(C=n((()=>{i(),r(),f(),o(),_(),v=t(),y={title:`Primitives/PageHeader`,component:g,parameters:{status:e.status.PageHeader,layout:`fullscreen`},args:{title:`Page title`}},b={render:()=>v.jsx(`div`,{className:`mx-auto w-full max-w-4xl p-6`,children:v.jsx(g,{breadcrumbs:v.jsx(p,{items:[{label:`Workspace`,href:`#workspace`},{label:`Settings`,href:`#settings`},{label:`Team`}]}),title:`Team members`,badge:v.jsx(d,{variant:`secondary`,children:`12 seats`}),description:`Invite teammates and manage their workspace roles.`,metadata:v.jsx(`span`,{children:`Last updated today`}),actions:v.jsxs(v.Fragment,{children:[v.jsx(s,{priority:`secondary`,children:`Export`}),v.jsx(s,{children:`Invite member`})]})})})},x={render:()=>v.jsx(`div`,{className:`mx-auto w-full max-w-4xl p-6`,children:v.jsx(g,{titleAs:`h2`,title:`Usage`,description:`Current billing period.`})})},S=[`Default`,`HeadingTwo`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="mx-auto w-full max-w-4xl p-6">
            <PageHeader
                breadcrumbs={
                    <Breadcrumbs
                        items={[
                            { label: "Workspace", href: "#workspace" },
                            { label: "Settings", href: "#settings" },
                            { label: "Team" },
                        ]}
                    />
                }
                title="Team members"
                badge={<Badge variant="secondary">12 seats</Badge>}
                description="Invite teammates and manage their workspace roles."
                metadata={<span>Last updated today</span>}
                actions={
                    <>
                        <Button priority="secondary">Export</Button>
                        <Button>Invite member</Button>
                    </>
                }
            />
        </div>
    ),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="mx-auto w-full max-w-4xl p-6">
            <PageHeader titleAs="h2" title="Usage" description="Current billing period." />
        </div>
    ),
}`,...x.parameters?.docs?.source}}}})))()}C();export{b as Default,x as HeadingTwo,S as __namedExportsOrder,y as default};