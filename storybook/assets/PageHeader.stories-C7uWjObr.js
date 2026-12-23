import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{M as n}from"./iframe-Dpyg3pUJ.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,t as a}from"./component-meta-CJ1Aa4d6.js";import{n as o,t as s}from"./cn-Cz78dBHe.js";import{o as c,t as l}from"./Button-B4fj5dfb.js";import{r as u,t as d}from"./Badge-BuGYEnz7.js";import{n as f,t as p}from"./Breadcrumbs-BS8pcSmn.js";var m,h,g;function _(){return(_=t((()=>{m=e(n(),1),o(),h=r(),g=m.forwardRef(({title:e,description:t,breadcrumbs:n,actions:r,badge:i,metadata:a,titleAs:o=`h1`,className:c,...l},u)=>{let d=o;return h.jsxs(`header`,{ref:u,className:s(`flex flex-col gap-4 border-b border-border pb-6 text-foreground`,c),...l,children:[n?h.jsx(`div`,{className:`min-w-0`,children:n}):null,h.jsxs(`div`,{className:`flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between`,children:[h.jsxs(`div`,{className:`min-w-0 space-y-1.5`,children:[h.jsxs(`div`,{className:`flex flex-wrap items-center gap-2`,children:[h.jsx(d,{className:`text-2xl font-semibold tracking-tight sm:text-3xl`,children:e}),i]}),t?h.jsx(`p`,{className:`max-w-2xl text-sm text-muted-foreground`,children:t}):null,a?h.jsx(`div`,{className:`flex flex-wrap items-center gap-3 pt-1 text-xs text-muted-foreground`,children:a}):null]}),r?h.jsx(`div`,{className:`flex shrink-0 flex-wrap items-center gap-2`,children:r}):null]})]})}),g.displayName=`PageHeader`})))()}var v,y,b,x,S;function C(){return(C=t((()=>{i(),u(),f(),c(),_(),v=r(),y={title:`Primitives/PageHeader`,component:g,parameters:{status:a.status.PageHeader,layout:`fullscreen`},args:{title:`Page title`}},b={render:()=>v.jsx(`div`,{className:`mx-auto w-full max-w-4xl p-6`,children:v.jsx(g,{breadcrumbs:v.jsx(p,{items:[{label:`Workspace`,href:`#workspace`},{label:`Settings`,href:`#settings`},{label:`Team`}]}),title:`Team members`,badge:v.jsx(d,{variant:`secondary`,children:`12 seats`}),description:`Invite teammates and manage their workspace roles.`,metadata:v.jsx(`span`,{children:`Last updated today`}),actions:v.jsxs(v.Fragment,{children:[v.jsx(l,{priority:`secondary`,children:`Export`}),v.jsx(l,{children:`Invite member`})]})})})},x={render:()=>v.jsx(`div`,{className:`mx-auto w-full max-w-4xl p-6`,children:v.jsx(g,{titleAs:`h2`,title:`Usage`,description:`Current billing period.`})})},S=[`Default`,`HeadingTwo`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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