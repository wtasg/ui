import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{M as n}from"./iframe-Dpyg3pUJ.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,t as a}from"./component-meta-CJ1Aa4d6.js";import{n as o,t as s}from"./cn-Cz78dBHe.js";import{n as c,t as l}from"./createLucideIcon-HBUN_n5a.js";import{n as u,t as d}from"./minus-nxLEhNHf.js";import{n as f,t as p}from"./users-CJJbVJEK.js";var m,h;function g(){return(g=t((()=>{c(),(m={name:`arrow-down-right`,size:24,node:[[`path`,{d:`m7 7 10 10`,key:`1fmybs`}],[`path`,{d:`M17 7v10H7`,key:`6fjiku`}]]}).node,h=l(m)})))()}var _,v;function y(){return(y=t((()=>{c(),(_={name:`arrow-up-right`,size:24,node:[[`path`,{d:`M7 7h10v10`,key:`1tivn9`}],[`path`,{d:`M7 17 17 7`,key:`1vkiza`}]]}).node,v=l(_)})))()}var b,x;function S(){return(S=t((()=>{c(),(b={name:`dollar-sign`,size:24,node:[[`path`,{d:`M12 3v18`,key:`108xh3`}],[`path`,{d:`M17 5H9.5a1 1 0 0 0 0 7h5a1 1 0 0 1 0 7H6`,key:`1q08p3`}]]}).node,x=l(b)})))()}var C,w,T,E,D;function O(){return(O=t((()=>{C=e(n(),1),g(),y(),u(),o(),w=r(),T={positive:`text-green-600 dark:text-green-400`,negative:`text-red-600 dark:text-red-400`,neutral:`text-muted-foreground`},E={up:v,down:h,flat:d},D=C.forwardRef(({label:e,value:t,icon:n,description:r,trend:i,loading:a=!1,footer:o,className:c,...l},u)=>{let d=i?.direction??`flat`,f=function(e,t){return t||(e===`up`?`positive`:e===`down`?`negative`:`neutral`)}(d,i?.sentiment),p=E[d];return w.jsxs(`div`,{ref:u,"aria-busy":a||void 0,className:s(`flex h-full flex-col gap-4 rounded-lg border border-border bg-surface p-5 text-foreground shadow-subtle`,c),...l,children:[w.jsxs(`div`,{className:`flex items-start justify-between gap-4`,children:[w.jsx(`p`,{className:`text-sm font-medium text-muted-foreground`,children:e}),n?w.jsx(`span`,{className:`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-muted text-muted-foreground`,children:n}):null]}),a?w.jsxs(`div`,{className:`space-y-2`,role:`status`,children:[w.jsx(`span`,{className:`sr-only`,children:`Loading metric`}),w.jsx(`div`,{className:`h-8 w-28 animate-pulse rounded bg-surface-muted`}),w.jsx(`div`,{className:`h-4 w-20 animate-pulse rounded bg-surface-muted`})]}):w.jsxs(w.Fragment,{children:[w.jsxs(`div`,{className:`flex flex-wrap items-baseline gap-2`,children:[w.jsx(`p`,{className:`text-3xl font-semibold tracking-tight`,children:t}),i?w.jsxs(`span`,{className:s(`inline-flex items-center gap-1 text-xs font-medium`,T[f]),children:[w.jsx(p,{"aria-hidden":`true`,className:`h-3.5 w-3.5`}),i.value,i.label?w.jsx(`span`,{className:`font-normal text-muted-foreground`,children:i.label}):null]}):null]}),r?w.jsx(`p`,{className:`text-xs text-muted-foreground`,children:r}):null]}),o?w.jsx(`div`,{className:`mt-auto border-t border-border pt-4 text-xs text-muted-foreground`,children:o}):null]})}),D.displayName=`StatCard`})))()}var k,A,j,M,N;function P(){return(P=t((()=>{S(),f(),i(),O(),k=r(),A={title:`Primitives/StatCard`,component:D,parameters:{status:a.status.StatCard,layout:`centered`},args:{label:`Metric`,value:`0`}},j={render:()=>k.jsxs(`div`,{className:`grid w-[42rem] gap-4 sm:grid-cols-2`,children:[k.jsx(D,{label:`Monthly recurring revenue`,value:`$48,290`,icon:k.jsx(x,{"aria-hidden":`true`,className:`h-4 w-4`}),trend:{value:`+12.5%`,direction:`up`,label:`vs last month`},description:`Active subscriptions across all plans.`,footer:`Updated 5 minutes ago`}),k.jsx(D,{label:`Active seats`,value:`1,248`,icon:k.jsx(p,{"aria-hidden":`true`,className:`h-4 w-4`}),trend:{value:`-2.1%`,direction:`down`,label:`vs last month`}})]})},M={args:{label:`Churn rate`,value:`2.4%`,loading:!0}},N=[`DashboardCards`,`Loading`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="grid w-[42rem] gap-4 sm:grid-cols-2">
            <StatCard
                label="Monthly recurring revenue"
                value="$48,290"
                icon={<DollarSign aria-hidden="true" className="h-4 w-4" />}
                trend={{ value: "+12.5%", direction: "up", label: "vs last month" }}
                description="Active subscriptions across all plans."
                footer="Updated 5 minutes ago"
            />
            <StatCard
                label="Active seats"
                value="1,248"
                icon={<Users aria-hidden="true" className="h-4 w-4" />}
                trend={{ value: "-2.1%", direction: "down", label: "vs last month" }}
            />
        </div>
    ),
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
    args: {
        label: "Churn rate",
        value: "2.4%",
        loading: true,
    },
}`,...M.parameters?.docs?.source}}}})))()}P();export{j as DashboardCards,M as Loading,N as __namedExportsOrder,A as default};