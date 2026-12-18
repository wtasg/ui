import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{M as n}from"./iframe-OvqikFhn.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,t as a}from"./component-meta-D0dPLEYe.js";import{n as o,t as s}from"./cn-BfzBdSRY.js";import{i as c,n as l}from"./url-C92gEv0I.js";import{o as u,t as d}from"./Button-Bpbrl9vi.js";import{r as f,t as p}from"./Container-BaKo2dvZ.js";import{r as m,t as h}from"./Avatar-BYQjz8Ap.js";var g,_,v;function y(){return(y=t((()=>{g=e(n(),1),o(),l(),f(),_=r(),v=g.forwardRef(({className:e,logo:t,description:n,columns:r,socialLinks:i,bottomContent:a,children:o,...l},u)=>(0,_.jsx)(`footer`,{ref:u,className:s(`w-full border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900`,e),...l,children:(0,_.jsxs)(p,{children:[(0,_.jsx)(`div`,{className:`py-12 md:py-16`,children:(0,_.jsxs)(`div`,{className:`grid grid-cols-1 gap-8 lg:grid-cols-12`,children:[(0,_.jsxs)(`div`,{className:`lg:col-span-4`,children:[t&&(0,_.jsx)(`div`,{className:`mb-4`,children:t}),n&&(0,_.jsx)(`p`,{className:`text-sm text-neutral-600 dark:text-neutral-300`,children:n}),i&&(0,_.jsx)(`div`,{className:`mt-4`,children:i})]}),r&&r.length>0&&(0,_.jsx)(`div`,{className:`grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8`,children:r.map((e,t)=>(0,_.jsxs)(`div`,{children:[(0,_.jsx)(`h3`,{className:`mb-3 text-sm font-semibold text-neutral-900 dark:text-neutral-100`,children:e.title}),(0,_.jsx)(`ul`,{className:`space-y-2`,children:e.links.map((e,t)=>{let n=c(e.href);return(0,_.jsx)(`li`,{children:n?(0,_.jsx)(`a`,{href:n,className:`text-sm text-neutral-600 dark:text-neutral-300 transition-colors hover:text-neutral-900 dark:hover:text-neutral-100`,children:e.label}):e.onClick?(0,_.jsx)(`button`,{type:`button`,onClick:e.onClick,className:`text-sm text-neutral-600 dark:text-neutral-300 transition-colors hover:text-neutral-900 dark:hover:text-neutral-100`,children:e.label}):(0,_.jsx)(`span`,{className:`text-sm text-neutral-600 dark:text-neutral-300`,children:e.label})},t)})})]},t))})]})}),a&&(0,_.jsx)(`div`,{className:`border-t border-neutral-200 dark:border-neutral-800 py-6`,children:(0,_.jsx)(`div`,{className:`text-center text-sm text-neutral-500 dark:text-neutral-400`,children:a})}),o]})})),v.displayName=`Footer`})))()}var b,x,S;function C(){return(C=t((()=>{b=e(n(),1),o(),l(),f(),x=r(),S=b.forwardRef(({className:e,logo:t,items:n,actions:r,sticky:i=!0,renderNav:a,children:o,...l},u)=>{let[d,f]=b.useState(!1),m=`navbar-menu-${b.useId()}`,h=b.useRef(null),g=b.useRef(null),_=b.useRef(null),v=!!(n&&n.length>0),y=b.useCallback(e=>{h.current=e,typeof u==`function`?u(e):u&&(u.current=e)},[u]),S=b.useCallback((e=!1)=>{f(!1),e&&_.current?.focus()},[]);return b.useEffect(()=>{if(!d||!v)return;let e=document.body.style.overflow;document.body.style.overflow=`hidden`;let t=e=>{e.key===`Escape`&&(e.preventDefault(),S(!0))},n=e=>{let t=e.target;h.current&&t&&!h.current.contains(t)&&S()};return document.addEventListener(`keydown`,t),document.addEventListener(`mousedown`,n),(g.current?.querySelector(`a, button`))?.focus(),()=>{document.removeEventListener(`keydown`,t),document.removeEventListener(`mousedown`,n),document.body.style.overflow=e}},[S,v,d]),(0,x.jsxs)(`header`,{ref:y,className:s(`w-full border-b border-border bg-surface/95 text-foreground backdrop-blur supports-[backdrop-filter]:bg-surface/75`,i&&`sticky top-0 z-50`,e),...l,children:[(0,x.jsxs)(p,{children:[(0,x.jsxs)(`div`,{className:`flex h-16 items-center justify-between`,children:[t&&(0,x.jsx)(`div`,{className:`flex shrink-0 items-center`,children:t}),v&&(0,x.jsx)(`nav`,{className:`hidden md:flex md:items-center md:gap-6`,children:a?a(n??[]):(n??[]).map((e,t)=>(0,x.jsx)(`a`,{href:c(e.href),onClick:e.onClick,className:`text-sm font-medium text-muted-foreground transition-colors hover:text-foreground`,children:e.label},t))}),(0,x.jsxs)(`div`,{className:`flex items-center gap-4`,children:[r&&(0,x.jsx)(`div`,{className:`hidden md:flex md:items-center md:gap-4`,children:r}),(0,x.jsx)(`button`,{ref:_,type:`button`,className:`inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-foreground md:hidden dark:hover:bg-neutral-800`,onClick:()=>f(e=>!e),"aria-expanded":d,"aria-controls":v?m:void 0,"aria-label":`Toggle navigation menu`,children:d?(0,x.jsxs)(`svg`,{"aria-hidden":`true`,xmlns:`http://www.w3.org/2000/svg`,width:`24`,height:`24`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,x.jsx)(`path`,{d:`M18 6 6 18`}),(0,x.jsx)(`path`,{d:`m6 6 12 12`})]}):(0,x.jsxs)(`svg`,{"aria-hidden":`true`,xmlns:`http://www.w3.org/2000/svg`,width:`24`,height:`24`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,x.jsx)(`line`,{x1:`4`,x2:`20`,y1:`12`,y2:`12`}),(0,x.jsx)(`line`,{x1:`4`,x2:`20`,y1:`6`,y2:`6`}),(0,x.jsx)(`line`,{x1:`4`,x2:`20`,y1:`18`,y2:`18`})]})})]})]}),d&&v&&(0,x.jsxs)(`div`,{ref:g,id:m,className:`border-t border-border py-4 md:hidden`,children:[(0,x.jsx)(`nav`,{className:`flex flex-col gap-2`,children:(n??[]).map((e,t)=>(0,x.jsx)(`a`,{href:c(e.href),onClick:t=>{e.onClick&&(t.preventDefault(),e.onClick()),f(!1)},className:`rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-foreground dark:hover:bg-neutral-800`,children:e.label},t))}),r&&(0,x.jsx)(`div`,{className:`mt-4 flex flex-col gap-2 border-t border-border pt-4`,children:r})]})]}),o]})}),S.displayName=`Navbar`})))()}var w,T,E,D,O,k;function A(){return(A=t((()=>{w=e(n(),1),o(),T=r(),E=`rounded-[1.5rem] border border-border bg-surface/90 shadow-soft backdrop-blur supports-[backdrop-filter]:bg-surface/75`,D=`flex min-h-[4.75rem] items-center rounded-[1.25rem] border border-border bg-surface px-5 text-sm text-muted-foreground shadow-subtle`,O=(0,T.jsx)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 16 16`,fill:`none`,className:`h-4 w-4`,children:(0,T.jsx)(`path`,{d:`M5.5 3 10.5 8l-5 5`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`,strokeLinejoin:`round`})}),k=w.forwardRef(({className:e,brand:t,navigation:n,breadcrumbs:r,account:i,collapsedAction:a,collapsed:o,sticky:c=!0,collapseOnScroll:l=!1,scrollThreshold:u=24,onCollapsedChange:d,...f},p)=>{let[m,h]=w.useState(!1),g=o??m,_=w.useRef(g);w.useEffect(()=>{if(!l||o!==void 0)return;let e=()=>{h(window.scrollY>u)};return e(),window.addEventListener(`scroll`,e,{passive:!0}),()=>{window.removeEventListener(`scroll`,e)}},[l,o,u]),w.useEffect(()=>{_.current!==g&&(_.current=g,d?.(g))},[g,d]);let v=a??(0,T.jsx)(`button`,{type:`button`,"aria-label":`Open quick action`,className:`flex h-14 w-14 items-center justify-center rounded-[1.125rem] border border-border bg-surface text-muted-foreground transition-colors hover:text-foreground`,children:O});return(0,T.jsx)(`header`,{ref:p,className:s(`w-full`,c&&`sticky top-0 z-50`,e),"data-collapsed":g||void 0,...f,children:(0,T.jsx)(`div`,{className:s(E,`mx-auto w-full max-w-7xl p-4 transition-[padding] duration-200 sm:p-5`),children:g?(0,T.jsxs)(`div`,{className:`grid gap-4 md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)_auto] md:items-center`,children:[(0,T.jsx)(`div`,{className:s(D,`min-h-[4.25rem] justify-start px-4`),children:t??(0,T.jsx)(`span`,{children:`Brand / Bread / Crumbs`})}),(0,T.jsx)(`div`,{className:s(D,`min-h-[4.25rem] justify-start px-6`),children:n??(0,T.jsx)(`span`,{children:`Navigation`})}),(0,T.jsx)(`div`,{className:`justify-self-start md:justify-self-end`,children:v})]}):(0,T.jsxs)(`div`,{className:`grid gap-5`,children:[(0,T.jsxs)(`div`,{className:`grid gap-5 lg:grid-cols-[minmax(12rem,15rem)_minmax(0,1fr)] lg:items-start`,children:[(0,T.jsx)(`div`,{className:s(D,`justify-center px-6 text-base`),children:t??(0,T.jsx)(`span`,{children:`BRAND`})}),(0,T.jsx)(`div`,{className:s(D,`min-h-[8rem] flex-col items-stretch gap-5 px-6 py-5`),children:n??(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(`div`,{className:`text-center text-lg text-muted-foreground`,children:`Primary Navigation`}),(0,T.jsx)(`div`,{className:`grid grid-cols-2 gap-4 sm:grid-cols-4`,children:Array.from({length:4}).map((e,t)=>(0,T.jsx)(`span`,{className:`h-px rounded-full bg-neutral-300 dark:bg-neutral-700 dark:bg-neutral-700`},t))})]})})]}),(0,T.jsxs)(`div`,{className:`grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(16rem,22rem)] lg:items-center`,children:[(0,T.jsx)(`div`,{className:s(D,`justify-start px-6 text-base`),children:r??(0,T.jsx)(`span`,{children:`/ Bread / Crumbs /`})}),(0,T.jsxs)(`div`,{className:s(D,`justify-between gap-3 px-4 text-base`),children:[(0,T.jsx)(`span`,{className:`truncate`,children:i??`Dropdown account and settings`}),(0,T.jsx)(`span`,{className:`shrink-0 text-muted-foreground`,children:O})]})]})]})})})}),k.displayName=`StickyHeader`})))()}var j,M,N,P,F,I,L,R,z;function B(){return(B=t((()=>{j=e(n(),1),o(),M=r(),N=[`desktop`,`tablet`,`mobile`],P={mobile:`max-w-full`,tablet:`max-w-3xl`,desktop:`max-w-6xl`},F={mobile:`px-4`,tablet:`px-6`,desktop:`px-8`},I={mobile:`max-w-[375px]`,tablet:`max-w-[768px]`,desktop:`max-w-[1280px]`},L={desktop:`Desktop`,tablet:`Tablet`,mobile:`Mobile`},R=e=>`${e.mobile} md:${e.tablet} lg:${e.desktop}`,z=j.forwardRef(({children:e,className:t,containerClassName:n,maxWidthOverrides:r,paddingOverrides:i,layoutMode:a,defaultLayoutMode:o=`desktop`,onLayoutModeChange:c,preview:l=!1,previewLabel:u=`Responsive layout preview`,...d},f)=>{let[p,m]=j.useState(o),h=a??p,g={...P,...r},_={...F,...i},v=e=>{a===void 0&&m(e),c?.(e)},y=l?r?.[h]??I[h]:R(g),b=l?_[h]:R(_);return(0,M.jsxs)(`section`,{ref:f,className:s(`w-full`,t),...d,children:[l&&(0,M.jsx)(`div`,{role:`toolbar`,"aria-label":u,className:`mb-4 flex w-full flex-wrap items-center gap-2`,children:N.map(e=>{let t=h===e;return(0,M.jsx)(`button`,{type:`button`,onClick:()=>v(e),"aria-pressed":t,"aria-label":`Preview ${L[e]} layout`,className:s(`rounded-md border px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500`,t?`border-primary-600 bg-primary-600 text-white`:`border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 hover:border-neutral-400 dark:hover:border-neutral-500`),children:L[e]},e)})}),(0,M.jsx)(`div`,{"data-testid":`responsive-wrapper-container`,className:s(`mx-auto w-full`,y,b,l&&`transition-[max-width,padding] duration-200`,n),children:e})]})}),z.displayName=`ResponsiveWrapper`})))()}var V,H,U,W,G,K,q,J,Y,X,Z;function Q(){return(Q=t((()=>{i(),m(),u(),y(),C(),B(),A(),V=r(),H={title:`Layouts/Page chrome`,component:S,subcomponents:{Footer:v,StickyHeader:k,ResponsiveWrapper:z},parameters:{status:a.status.Navbar,layout:`fullscreen`}},U=[{label:`Products`,href:`#products`},{label:`Resources`,href:`#resources`},{label:`Pricing`,href:`#pricing`},{label:`About`,href:`#about`}],W=[{title:`Product`,links:[{label:`Components`,href:`#components`},{label:`Templates`,href:`#templates`},{label:`Changelog`,href:`#changelog`}]},{title:`Resources`,links:[{label:`Documentation`,href:`#docs`},{label:`Guides`,href:`#guides`},{label:`Storybook`,href:`#storybook`}]},{title:`Company`,links:[{label:`About`,href:`#about`},{label:`Careers`,href:`#careers`},{label:`Contact`,href:`#contact`}]}],G={render:()=>(0,V.jsx)(S,{logo:(0,V.jsx)(`span`,{className:`text-lg font-bold tracking-tight`,children:`Acme UI`}),items:U,actions:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(d,{priority:`ghost`,size:`sm`,children:`Sign in`}),(0,V.jsx)(d,{size:`sm`,children:`Get started`})]})})},K={render:()=>(0,V.jsx)(S,{logo:(0,V.jsx)(`span`,{className:`text-lg font-bold tracking-tight`,children:`Acme UI`}),items:U,renderNav:e=>(0,V.jsx)(`div`,{className:`flex items-center gap-4 text-sm font-medium text-neutral-600`,children:e.map(e=>(0,V.jsx)(`a`,{href:e.href,className:`hover:text-neutral-900`,children:e.label},String(e.label)))}),actions:(0,V.jsx)(h,{size:`sm`,fallback:`AL`})})},q={render:()=>(0,V.jsx)(k,{brand:(0,V.jsx)(`span`,{className:`font-semibold`,children:`Acme UI`}),navigation:(0,V.jsx)(`div`,{className:`text-center text-sm text-neutral-500`,children:`Primary navigation with breadcrumbs and account controls`}),breadcrumbs:(0,V.jsx)(`span`,{children:`/ Components / Layouts`}),account:`Ada Lovelace`})},J={render:()=>(0,V.jsx)(k,{collapsed:!0,brand:(0,V.jsx)(`span`,{className:`font-semibold`,children:`Acme UI`}),navigation:(0,V.jsx)(`span`,{children:`Components`}),collapsedAction:(0,V.jsx)(d,{size:`sm`,children:`New`})})},Y={render:()=>(0,V.jsx)(z,{preview:!0,defaultLayoutMode:`desktop`,className:`p-6`,children:(0,V.jsxs)(`div`,{className:`rounded-lg border border-dashed border-neutral-300 bg-neutral-50 p-6`,children:[(0,V.jsx)(`h2`,{className:`text-xl font-semibold`,children:`Responsive container`}),(0,V.jsx)(`p`,{className:`mt-2 text-neutral-600`,children:`Toggle the preview width to inspect mobile, tablet, and desktop layouts.`})]})})},X={render:()=>(0,V.jsx)(v,{logo:(0,V.jsx)(`span`,{className:`text-lg font-bold tracking-tight`,children:`Acme UI`}),description:`A component library for building accessible product interfaces.`,columns:W,socialLinks:(0,V.jsxs)(`div`,{className:`flex gap-3 text-sm text-neutral-500`,children:[(0,V.jsx)(`a`,{href:`#github`,className:`hover:text-neutral-900`,children:`GitHub`}),(0,V.jsx)(`a`,{href:`#x`,className:`hover:text-neutral-900`,children:`X`}),(0,V.jsx)(`a`,{href:`#linkedin`,className:`hover:text-neutral-900`,children:`LinkedIn`})]}),bottomContent:`© 2026 Acme UI. All rights reserved.`})},Z=[`NavbarDefault`,`NavbarWithCustomNav`,`StickyHeaderExpanded`,`StickyHeaderCollapsed`,`ResponsivePreview`,`FooterDefault`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
    render: () => (
        <Navbar
            logo={<span className="text-lg font-bold tracking-tight">Acme UI</span>}
            items={navItems}
            actions={
                <>
                    <Button priority="ghost" size="sm">
                        Sign in
                    </Button>
                    <Button size="sm">Get started</Button>
                </>
            }
        />
    ),
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
    render: () => (
        <Navbar
            logo={<span className="text-lg font-bold tracking-tight">Acme UI</span>}
            items={navItems}
            renderNav={(items) => (
                <div className="flex items-center gap-4 text-sm font-medium text-neutral-600">
                    {items.map((item) => (
                        <a
                            key={String(item.label)}
                            href={item.href}
                            className="hover:text-neutral-900"
                        >
                            {item.label}
                        </a>
                    ))}
                </div>
            )}
            actions={<Avatar size="sm" fallback="AL" />}
        />
    ),
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
    render: () => (
        <StickyHeader
            brand={<span className="font-semibold">Acme UI</span>}
            navigation={
                <div className="text-center text-sm text-neutral-500">
                    Primary navigation with breadcrumbs and account controls
                </div>
            }
            breadcrumbs={<span>/ Components / Layouts</span>}
            account="Ada Lovelace"
        />
    ),
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
    render: () => (
        <StickyHeader
            collapsed
            brand={<span className="font-semibold">Acme UI</span>}
            navigation={<span>Components</span>}
            collapsedAction={<Button size="sm">New</Button>}
        />
    ),
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
    render: () => (
        <ResponsiveWrapper preview defaultLayoutMode="desktop" className="p-6">
            <div className="rounded-lg border border-dashed border-neutral-300 bg-neutral-50 p-6">
                <h2 className="text-xl font-semibold">Responsive container</h2>
                <p className="mt-2 text-neutral-600">
                    Toggle the preview width to inspect mobile, tablet, and desktop layouts.
                </p>
            </div>
        </ResponsiveWrapper>
    ),
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
    render: () => (
        <Footer
            logo={<span className="text-lg font-bold tracking-tight">Acme UI</span>}
            description="A component library for building accessible product interfaces."
            columns={footerColumns}
            socialLinks={
                <div className="flex gap-3 text-sm text-neutral-500">
                    <a href="#github" className="hover:text-neutral-900">
                        GitHub
                    </a>
                    <a href="#x" className="hover:text-neutral-900">
                        X
                    </a>
                    <a href="#linkedin" className="hover:text-neutral-900">
                        LinkedIn
                    </a>
                </div>
            }
            bottomContent="© 2026 Acme UI. All rights reserved."
        />
    ),
}`,...X.parameters?.docs?.source}}}})))()}Q();export{X as FooterDefault,G as NavbarDefault,K as NavbarWithCustomNav,Y as ResponsivePreview,J as StickyHeaderCollapsed,q as StickyHeaderExpanded,Z as __namedExportsOrder,H as default};