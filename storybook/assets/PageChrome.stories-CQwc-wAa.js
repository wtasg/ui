import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{M as n}from"./iframe-CZsiiij6.js";import{t as f}from"./jsx-runtime-CKGfaFLx.js";import{n as c,t as a}from"./component-meta-4TWt4MV7.js";import{o,t as s}from"./Button-CH8r3Glx.js";import{i,n as l}from"./url-BSduec8U.js";import{n as u,t as d}from"./cn-7byXUgN7.js";import{r,t as p}from"./Container-D9Ji71ln.js";import{r as m,t as h}from"./Avatar-BhPKqU_5.js";var g,_,v;function y(){return(y=t((()=>{g=e(n(),1),u(),l(),r(),_=f(),v=g.forwardRef(({className:e,logo:t,description:n,columns:f,socialLinks:c,bottomContent:a,children:o,...s},l)=>_.jsx(`footer`,{ref:l,className:d(`w-full border-t border-ui-neutral-200 dark:border-ui-neutral-800 bg-white dark:bg-ui-neutral-900`,e),...s,children:_.jsxs(p,{children:[_.jsx(`div`,{className:`py-12 md:py-16`,children:_.jsxs(`div`,{className:`grid grid-cols-1 gap-8 lg:grid-cols-12`,children:[_.jsxs(`div`,{className:`lg:col-span-4`,children:[t&&_.jsx(`div`,{className:`mb-4`,children:t}),n&&_.jsx(`p`,{className:`text-sm text-ui-neutral-600 dark:text-ui-neutral-300`,children:n}),c&&_.jsx(`div`,{className:`mt-4`,children:c})]}),f&&f.length>0&&_.jsx(`div`,{className:`grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8`,children:f.map((e,t)=>_.jsxs(`div`,{children:[_.jsx(`h3`,{className:`mb-3 text-sm font-semibold text-ui-neutral-900 dark:text-ui-neutral-100`,children:e.title}),_.jsx(`ul`,{className:`space-y-2`,children:e.links.map((e,t)=>{let n=i(e.href);return _.jsx(`li`,{children:n?_.jsx(`a`,{href:n,className:`text-sm text-ui-neutral-600 dark:text-ui-neutral-300 transition-colors hover:text-ui-neutral-900 dark:hover:text-ui-neutral-100`,children:e.label}):e.onClick?_.jsx(`button`,{type:`button`,onClick:e.onClick,className:`text-sm text-ui-neutral-600 dark:text-ui-neutral-300 transition-colors hover:text-ui-neutral-900 dark:hover:text-ui-neutral-100`,children:e.label}):_.jsx(`span`,{className:`text-sm text-ui-neutral-600 dark:text-ui-neutral-300`,children:e.label})},t)})})]},t))})]})}),a&&_.jsx(`div`,{className:`border-t border-ui-neutral-200 dark:border-ui-neutral-800 py-6`,children:_.jsx(`div`,{className:`text-center text-sm text-ui-neutral-500 dark:text-ui-neutral-400`,children:a})}),o]})})),v.displayName=`Footer`})))()}var b,x,S;function C(){return(C=t((()=>{b=e(n(),1),u(),l(),r(),x=f(),S=b.forwardRef(({className:e,logo:t,items:n,actions:f,sticky:c=!0,renderNav:a,children:o,...s},l)=>{let[u,r]=b.useState(!1),m=`navbar-menu-${b.useId()}`,h=b.useRef(null),g=b.useRef(null),_=b.useRef(null),v=!!(n&&n.length>0),y=b.useCallback(e=>{h.current=e,typeof l==`function`?l(e):l&&(l.current=e)},[l]),S=b.useCallback((e=!1)=>{r(!1),e&&_.current?.focus()},[]);return b.useEffect(()=>{if(!u||!v)return;let e=document.body.style.overflow;document.body.style.overflow=`hidden`;let t=e=>{e.key===`Escape`&&(e.preventDefault(),S(!0))},n=e=>{let t=e.target;h.current&&t&&!h.current.contains(t)&&S()};return document.addEventListener(`keydown`,t),document.addEventListener(`mousedown`,n),(g.current?.querySelector(`a, button`))?.focus(),()=>{document.removeEventListener(`keydown`,t),document.removeEventListener(`mousedown`,n),document.body.style.overflow=e}},[S,v,u]),x.jsxs(`header`,{ref:y,className:d(`w-full border-b border-border bg-surface/95 text-foreground backdrop-blur supports-[backdrop-filter]:bg-surface/75`,c&&`sticky top-0 z-50`,e),...s,children:[x.jsxs(p,{children:[x.jsxs(`div`,{className:`flex h-16 items-center justify-between`,children:[t&&x.jsx(`div`,{className:`flex shrink-0 items-center`,children:t}),v&&x.jsx(`nav`,{className:`hidden md:flex md:items-center md:gap-6`,children:a?a(n??[]):(n??[]).map((e,t)=>x.jsx(`a`,{href:i(e.href),onClick:e.onClick,className:`text-sm font-medium text-muted-foreground transition-colors hover:text-foreground`,children:e.label},t))}),x.jsxs(`div`,{className:`flex items-center gap-4`,children:[f&&x.jsx(`div`,{className:`hidden md:flex md:items-center md:gap-4`,children:f}),x.jsx(`button`,{ref:_,type:`button`,className:`inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:bg-ui-neutral-100 dark:hover:bg-ui-neutral-800 hover:text-foreground md:hidden dark:hover:bg-ui-neutral-800`,onClick:()=>r(e=>!e),"aria-expanded":u,"aria-controls":v?m:void 0,"aria-label":`Toggle navigation menu`,children:u?x.jsxs(`svg`,{"aria-hidden":`true`,xmlns:`http://www.w3.org/2000/svg`,width:`24`,height:`24`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[x.jsx(`path`,{d:`M18 6 6 18`}),x.jsx(`path`,{d:`m6 6 12 12`})]}):x.jsxs(`svg`,{"aria-hidden":`true`,xmlns:`http://www.w3.org/2000/svg`,width:`24`,height:`24`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[x.jsx(`line`,{x1:`4`,x2:`20`,y1:`12`,y2:`12`}),x.jsx(`line`,{x1:`4`,x2:`20`,y1:`6`,y2:`6`}),x.jsx(`line`,{x1:`4`,x2:`20`,y1:`18`,y2:`18`})]})})]})]}),u&&v&&x.jsxs(`div`,{ref:g,id:m,className:`border-t border-border py-4 md:hidden`,children:[x.jsx(`nav`,{className:`flex flex-col gap-2`,children:(n??[]).map((e,t)=>x.jsx(`a`,{href:i(e.href),onClick:t=>{e.onClick&&(t.preventDefault(),e.onClick()),r(!1)},className:`rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-ui-neutral-100 dark:hover:bg-ui-neutral-800 hover:text-foreground dark:hover:bg-ui-neutral-800`,children:e.label},t))}),f&&x.jsx(`div`,{className:`mt-4 flex flex-col gap-2 border-t border-border pt-4`,children:f})]})]}),o]})}),S.displayName=`Navbar`})))()}var w,T,E,D,O,k;function A(){return(A=t((()=>{w=e(n(),1),u(),T=f(),E=`rounded-[1.5rem] border border-border bg-surface/90 shadow-soft backdrop-blur supports-[backdrop-filter]:bg-surface/75`,D=`flex min-h-[4.75rem] items-center rounded-[1.25rem] border border-border bg-surface px-5 text-sm text-muted-foreground shadow-subtle`,O=T.jsx(`svg`,{"aria-hidden":`true`,viewBox:`0 0 16 16`,fill:`none`,className:`h-4 w-4`,children:T.jsx(`path`,{d:`M5.5 3 10.5 8l-5 5`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`,strokeLinejoin:`round`})}),k=w.forwardRef(({className:e,brand:t,navigation:n,breadcrumbs:f,account:c,collapsedAction:a,collapsed:o,sticky:s=!0,collapseOnScroll:i=!1,scrollThreshold:l=24,onCollapsedChange:u,...r},p)=>{let[m,h]=w.useState(!1),g=o??m,_=w.useRef(g);w.useEffect(()=>{if(!i||o!==void 0)return;let e=()=>{h(window.scrollY>l)};return e(),window.addEventListener(`scroll`,e,{passive:!0}),()=>{window.removeEventListener(`scroll`,e)}},[i,o,l]),w.useEffect(()=>{_.current!==g&&(_.current=g,u?.(g))},[g,u]);let v=a??T.jsx(`button`,{type:`button`,"aria-label":`Open quick action`,className:`flex h-14 w-14 items-center justify-center rounded-[1.125rem] border border-border bg-surface text-muted-foreground transition-colors hover:text-foreground`,children:O});return T.jsx(`header`,{ref:p,className:d(`w-full`,s&&`sticky top-0 z-50`,e),"data-collapsed":g||void 0,...r,children:T.jsx(`div`,{className:d(E,`mx-auto w-full max-w-7xl p-4 transition-[padding] duration-200 sm:p-5`),children:g?T.jsxs(`div`,{className:`grid gap-4 md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)_auto] md:items-center`,children:[T.jsx(`div`,{className:d(D,`min-h-[4.25rem] justify-start px-4`),children:t??T.jsx(`span`,{children:`Brand / Bread / Crumbs`})}),T.jsx(`div`,{className:d(D,`min-h-[4.25rem] justify-start px-6`),children:n??T.jsx(`span`,{children:`Navigation`})}),T.jsx(`div`,{className:`justify-self-start md:justify-self-end`,children:v})]}):T.jsxs(`div`,{className:`grid gap-5`,children:[T.jsxs(`div`,{className:`grid gap-5 lg:grid-cols-[minmax(12rem,15rem)_minmax(0,1fr)] lg:items-start`,children:[T.jsx(`div`,{className:d(D,`justify-center px-6 text-base`),children:t??T.jsx(`span`,{children:`BRAND`})}),T.jsx(`div`,{className:d(D,`min-h-[8rem] flex-col items-stretch gap-5 px-6 py-5`),children:n??T.jsxs(T.Fragment,{children:[T.jsx(`div`,{className:`text-center text-lg text-muted-foreground`,children:`Primary Navigation`}),T.jsx(`div`,{className:`grid grid-cols-2 gap-4 sm:grid-cols-4`,children:Array.from({length:4}).map((e,t)=>T.jsx(`span`,{className:`h-px rounded-full bg-ui-neutral-300 dark:bg-ui-neutral-700 dark:bg-ui-neutral-700`},t))})]})})]}),T.jsxs(`div`,{className:`grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(16rem,22rem)] lg:items-center`,children:[T.jsx(`div`,{className:d(D,`justify-start px-6 text-base`),children:f??T.jsx(`span`,{children:`/ Bread / Crumbs /`})}),T.jsxs(`div`,{className:d(D,`justify-between gap-3 px-4 text-base`),children:[T.jsx(`span`,{className:`truncate`,children:c??`Dropdown account and settings`}),T.jsx(`span`,{className:`shrink-0 text-muted-foreground`,children:O})]})]})]})})})}),k.displayName=`StickyHeader`})))()}var j,M,N,P,F,I,L,R,z;function B(){return(B=t((()=>{j=e(n(),1),u(),M=f(),N=[`desktop`,`tablet`,`mobile`],P={mobile:`max-w-full`,tablet:`max-w-3xl`,desktop:`max-w-6xl`},F={mobile:`px-4`,tablet:`px-6`,desktop:`px-8`},I={mobile:`max-w-[375px]`,tablet:`max-w-[768px]`,desktop:`max-w-[1280px]`},L={desktop:`Desktop`,tablet:`Tablet`,mobile:`Mobile`},R=e=>`${e.mobile} md:${e.tablet} lg:${e.desktop}`,z=j.forwardRef(({children:e,className:t,containerClassName:n,maxWidthOverrides:f,paddingOverrides:c,layoutMode:a,defaultLayoutMode:o=`desktop`,onLayoutModeChange:s,preview:i=!1,previewLabel:l=`Responsive layout preview`,...u},r)=>{let[p,m]=j.useState(o),h=a??p,g={...P,...f},_={...F,...c},v=e=>{a===void 0&&m(e),s?.(e)},y=i?f?.[h]??I[h]:R(g),b=i?_[h]:R(_);return M.jsxs(`section`,{ref:r,className:d(`w-full`,t),...u,children:[i&&M.jsx(`div`,{role:`toolbar`,"aria-label":l,className:`mb-4 flex w-full flex-wrap items-center gap-2`,children:N.map(e=>{let t=h===e;return M.jsx(`button`,{type:`button`,onClick:()=>v(e),"aria-pressed":t,"aria-label":`Preview ${L[e]} layout`,className:d(`rounded-md border px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500`,t?`border-primary-600 bg-primary-600 text-white`:`border-ui-neutral-300 dark:border-ui-neutral-700 bg-white dark:bg-ui-neutral-900 text-ui-neutral-700 dark:text-ui-neutral-300 hover:border-ui-neutral-400 dark:hover:border-ui-neutral-500`),children:L[e]},e)})}),M.jsx(`div`,{"data-testid":`responsive-wrapper-container`,className:d(`mx-auto w-full`,y,b,i&&`transition-[max-width,padding] duration-200`,n),children:e})]})}),z.displayName=`ResponsiveWrapper`})))()}var V,H,U,W,G,K,q,J,Y,X,Z;function Q(){return(Q=t((()=>{c(),m(),o(),y(),C(),B(),A(),V=f(),H={title:`Layouts/Page chrome`,component:S,subcomponents:{Footer:v,StickyHeader:k,ResponsiveWrapper:z},parameters:{status:a.status.Navbar,layout:`fullscreen`}},U=[{label:`Products`,href:`#products`},{label:`Resources`,href:`#resources`},{label:`Pricing`,href:`#pricing`},{label:`About`,href:`#about`}],W=[{title:`Product`,links:[{label:`Components`,href:`#components`},{label:`Templates`,href:`#templates`},{label:`Changelog`,href:`#changelog`}]},{title:`Resources`,links:[{label:`Documentation`,href:`#docs`},{label:`Guides`,href:`#guides`},{label:`Storybook`,href:`#storybook`}]},{title:`Company`,links:[{label:`About`,href:`#about`},{label:`Careers`,href:`#careers`},{label:`Contact`,href:`#contact`}]}],G={render:()=>V.jsx(S,{logo:V.jsx(`span`,{className:`text-lg font-bold tracking-tight`,children:`Acme UI`}),items:U,actions:V.jsxs(V.Fragment,{children:[V.jsx(s,{priority:`ghost`,size:`sm`,children:`Sign in`}),V.jsx(s,{size:`sm`,children:`Get started`})]})})},K={render:()=>V.jsx(S,{logo:V.jsx(`span`,{className:`text-lg font-bold tracking-tight`,children:`Acme UI`}),items:U,renderNav:e=>V.jsx(`div`,{className:`flex items-center gap-4 text-sm font-medium text-neutral-600`,children:e.map(e=>V.jsx(`a`,{href:e.href,className:`hover:text-neutral-900`,children:e.label},String(e.label)))}),actions:V.jsx(h,{size:`sm`,fallback:`AL`})})},q={render:()=>V.jsx(k,{brand:V.jsx(`span`,{className:`font-semibold`,children:`Acme UI`}),navigation:V.jsx(`div`,{className:`text-center text-sm text-neutral-500`,children:`Primary navigation with breadcrumbs and account controls`}),breadcrumbs:V.jsx(`span`,{children:`/ Components / Layouts`}),account:`Ada Lovelace`})},J={render:()=>V.jsx(k,{collapsed:!0,brand:V.jsx(`span`,{className:`font-semibold`,children:`Acme UI`}),navigation:V.jsx(`span`,{children:`Components`}),collapsedAction:V.jsx(s,{size:`sm`,children:`New`})})},Y={render:()=>V.jsx(z,{preview:!0,defaultLayoutMode:`desktop`,className:`p-6`,children:V.jsxs(`div`,{className:`rounded-lg border border-dashed border-neutral-300 bg-neutral-50 p-6`,children:[V.jsx(`h2`,{className:`text-xl font-semibold`,children:`Responsive container`}),V.jsx(`p`,{className:`mt-2 text-neutral-600`,children:`Toggle the preview width to inspect mobile, tablet, and desktop layouts.`})]})})},X={render:()=>V.jsx(v,{logo:V.jsx(`span`,{className:`text-lg font-bold tracking-tight`,children:`Acme UI`}),description:`A component library for building accessible product interfaces.`,columns:W,socialLinks:V.jsxs(`div`,{className:`flex gap-3 text-sm text-neutral-500`,children:[V.jsx(`a`,{href:`#github`,className:`hover:text-neutral-900`,children:`GitHub`}),V.jsx(`a`,{href:`#x`,className:`hover:text-neutral-900`,children:`X`}),V.jsx(`a`,{href:`#linkedin`,className:`hover:text-neutral-900`,children:`LinkedIn`})]}),bottomContent:`© 2026 Acme UI. All rights reserved.`})},Z=[`NavbarDefault`,`NavbarWithCustomNav`,`StickyHeaderExpanded`,`StickyHeaderCollapsed`,`ResponsivePreview`,`FooterDefault`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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