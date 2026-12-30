import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{M}from"./iframe-CZsiiij6.js";import{t}from"./jsx-runtime-CKGfaFLx.js";import{n as i,t as e}from"./component-meta-4TWt4MV7.js";import{n as o,t as s}from"./cn-7byXUgN7.js";import{n as c,t as l}from"./createLucideIcon-D9ztmpdm.js";import{n as u,t as d}from"./minus-Dp0b1nE2.js";import{n as f,t as p}from"./users-B8lPzB-A.js";var m,h;function g(){return(g=n((()=>{c(),(m={name:`arrow-down-right`,size:24,node:[[`path`,{d:`m7 7 10 10`,key:`1fmybs`}],[`path`,{d:`M17 7v10H7`,key:`6fjiku`}]]}).node,h=l(m)})))()}var _,v;function y(){return(y=n((()=>{c(),(_={name:`arrow-up-right`,size:24,node:[[`path`,{d:`M7 7h10v10`,key:`1tivn9`}],[`path`,{d:`M7 17 17 7`,key:`1vkiza`}]]}).node,v=l(_)})))()}var b,x;function S(){return(S=n((()=>{c(),(b={name:`dollar-sign`,size:24,node:[[`path`,{d:`M12 3v18`,key:`108xh3`}],[`path`,{d:`M17 5H9.5a1 1 0 0 0 0 7h5a1 1 0 0 1 0 7H6`,key:`1q08p3`}]]}).node,x=l(b)})))()}var C,w,T,E,D;function O(){return(O=n((()=>{C=a(M(),1),g(),y(),u(),o(),w=t(),T={positive:`text-ui-success-text`,negative:`text-ui-danger-text`,neutral:`text-muted-foreground`},E={up:v,down:h,flat:d},D=C.forwardRef(({label:a,value:n,icon:M,description:t,trend:i,loading:e=!1,footer:o,className:c,...l},u)=>{let d=i?.direction??`flat`,f=function(a,n){return n||(a===`up`?`positive`:a===`down`?`negative`:`neutral`)}(d,i?.sentiment),p=E[d];return w.jsxs(`div`,{ref:u,"aria-busy":e||void 0,className:s(`flex h-full flex-col gap-4 rounded-lg border border-border bg-surface p-5 text-foreground shadow-subtle`,c),...l,children:[w.jsxs(`div`,{className:`flex items-start justify-between gap-4`,children:[w.jsx(`p`,{className:`text-sm font-medium text-muted-foreground`,children:a}),M?w.jsx(`span`,{className:`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-muted text-muted-foreground`,children:M}):null]}),e?w.jsxs(`div`,{className:`space-y-2`,role:`status`,children:[w.jsx(`span`,{className:`sr-only`,children:`Loading metric`}),w.jsx(`div`,{className:`h-8 w-28 animate-pulse rounded bg-surface-muted`}),w.jsx(`div`,{className:`h-4 w-20 animate-pulse rounded bg-surface-muted`})]}):w.jsxs(w.Fragment,{children:[w.jsxs(`div`,{className:`flex flex-wrap items-baseline gap-2`,children:[w.jsx(`p`,{className:`text-3xl font-semibold tracking-tight`,children:n}),i?w.jsxs(`span`,{className:s(`inline-flex items-center gap-1 text-xs font-medium`,T[f]),children:[w.jsx(p,{"aria-hidden":`true`,className:`h-3.5 w-3.5`}),i.value,i.label?w.jsx(`span`,{className:`font-normal text-muted-foreground`,children:i.label}):null]}):null]}),t?w.jsx(`p`,{className:`text-xs text-muted-foreground`,children:t}):null]}),o?w.jsx(`div`,{className:`mt-auto border-t border-border pt-4 text-xs text-muted-foreground`,children:o}):null]})}),D.displayName=`StatCard`})))()}var k,A,j,r,N;function P(){return(P=n((()=>{S(),f(),i(),O(),k=t(),A={title:`Primitives/StatCard`,component:D,parameters:{status:e.status.StatCard,layout:`centered`},args:{label:`Metric`,value:`0`}},j={render:()=>k.jsxs(`div`,{className:`grid w-[42rem] gap-4 sm:grid-cols-2`,children:[k.jsx(D,{label:`Monthly recurring revenue`,value:`$48,290`,icon:k.jsx(x,{"aria-hidden":`true`,className:`h-4 w-4`}),trend:{value:`+12.5%`,direction:`up`,label:`vs last month`},description:`Active subscriptions across all plans.`,footer:`Updated 5 minutes ago`}),k.jsx(D,{label:`Active seats`,value:`1,248`,icon:k.jsx(p,{"aria-hidden":`true`,className:`h-4 w-4`}),trend:{value:`-2.1%`,direction:`down`,label:`vs last month`}})]})},r={args:{label:`Churn rate`,value:`2.4%`,loading:!0}},N=[`DashboardCards`,`Loading`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source}}},r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
    args: {
        label: "Churn rate",
        value: "2.4%",
        loading: true,
    },
}`,...r.parameters?.docs?.source}}}})))()}P();export{j as DashboardCards,r as Loading,N as __namedExportsOrder,A as default};