import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{M}from"./iframe-CZsiiij6.js";import{t}from"./jsx-runtime-CKGfaFLx.js";import{n as T,t as e}from"./component-meta-4TWt4MV7.js";import{o,t as s}from"./Button-CH8r3Glx.js";import{n as w,r}from"./url-BSduec8U.js";import{a as u,c,i,n as p,o as O,t as h}from"./Card-Choc2Db8.js";import{r as g,t as _}from"./Container-D9Ji71ln.js";import{n as v,t as y}from"./Section-DNq2OmP5.js";import{n as b,t as x}from"./Text-B8Q2XSWi.js";import{a as S,c as C,d,f,i as E,l,m,o as k,r as A,t as j}from"./BeverageHeroFeature-1NecbvWH.js";import{n as D,t as N}from"./ContactForm-L60IWkPY.js";var P,F,I;function L(){return(L=n((()=>{P=a(M(),1),v(),g(),c(),b(),o(),m(),d(),w(),C(),F=t(),I=P.forwardRef(({heading:a=`Our Popular Products`,subtitle:n,categories:M,activeCategory:t,onCategoryChange:T,items:e,onViewDetails:o,className:w,...c},g)=>F.jsx(y,{ref:g,spacing:`lg`,className:w,...c,children:F.jsx(_,{children:F.jsxs(`div`,{className:`space-y-6`,children:[F.jsx(f,{heading:a,subtitle:n}),M&&M.length>0&&F.jsx(`div`,{className:`flex flex-wrap gap-2`,children:M.map(a=>F.jsx(l,{variant:t===a?`active`:`default`,onClick:()=>T?.(a),children:a},a))}),F.jsx(E,{children:F.jsx(k,{children:e.map(a=>{let n=r(a.imageSrc);return F.jsx(S,{className:`min-w-[260px] sm:min-w-[280px]`,children:F.jsxs(h,{variant:`default`,className:`h-full`,padding:`none`,children:[F.jsx(u,{className:`p-4 pb-0`,children:F.jsx(`div`,{className:`aspect-square overflow-hidden rounded-md bg-ui-neutral-100 dark:bg-ui-neutral-800`,children:n?F.jsx(`img`,{src:n,alt:a.imageAlt??a.name,className:`h-full w-full object-cover`}):F.jsx(`div`,{className:`flex h-full w-full items-center justify-center text-ui-neutral-400 dark:text-ui-neutral-500`,children:F.jsx(x,{as:`span`,color:`muted`,size:`sm`,children:`No image`})})})}),F.jsxs(p,{className:`p-4`,children:[F.jsx(O,{className:`text-lg`,children:a.name}),F.jsx(x,{weight:`semibold`,color:`primary`,className:`mt-2`,children:a.price})]}),F.jsx(i,{className:`p-4 pt-0`,children:F.jsx(s,{variant:`outline`,size:`sm`,onClick:()=>o?.(a),children:`View Details`})})]})},a.id)})})})]})})})),I.displayName=`ProductSideScrollFeature`})))()}var R,z,B;function V(){return(V=n((()=>{R=a(M(),1),v(),g(),c(),b(),m(),D(),z=t(),B=R.forwardRef(({heading:a=`Contact Us`,subtitle:n=`Have a question or partnership inquiry? Send us a message.`,submitLabel:M=`Send Message`,onFormSubmit:t,onSubmitData:T,className:e,...o},s)=>z.jsx(y,{ref:s,spacing:`lg`,background:`muted`,className:e,...o,children:z.jsx(_,{size:`lg`,children:z.jsxs(`div`,{className:`space-y-6`,children:[z.jsx(f,{heading:a,subtitle:n}),z.jsxs(h,{children:[z.jsxs(u,{children:[z.jsx(O,{children:`Get in touch`}),z.jsx(x,{color:`muted`,size:`sm`,children:`We usually respond within one business day.`})]}),z.jsx(p,{children:z.jsx(N,{submitLabel:M,onSubmit:T,onSubmitEvent:t})})]})]})})})),B.displayName=`ContactUsFeature`})))()}var H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=n((()=>{T(),A(),o(),V(),d(),m(),C(),L(),H=t(),U={title:`Features/Compositions`,component:f,subcomponents:{FeatureChip:l,HorizontalScroller:E,HorizontalScrollerTrack:k,HorizontalScrollerItem:S,BeverageHeroFeature:j,ProductSideScrollFeature:I,ContactUsFeature:B},parameters:{status:e.status.FeatureSectionHeader,layout:`fullscreen`},args:{heading:`Section heading`}},W=[{id:`spark`,name:`Sparkling Citrus`,price:`$4.50`,imageSrc:`/sample.png`,imageAlt:`Sparkling citrus can`},{id:`berry`,name:`Wild Berry`,price:`$4.50`,imageSrc:`/sample.png`,imageAlt:`Wild berry can`},{id:`mint`,name:`Cool Mint`,price:`$4.50`,imageSrc:`/sample.png`,imageAlt:`Cool mint can`},{id:`mango`,name:`Mango Sunset`,price:`$4.50`}],G={render:()=>H.jsx(`div`,{className:`p-6`,children:H.jsx(f,{heading:`Section heading`,subtitle:`A shared header with optional supporting copy and trailing actions.`,actions:H.jsx(s,{size:`sm`,children:`View all`})})})},K={render:()=>H.jsxs(`div`,{className:`flex flex-wrap gap-2 p-6`,children:[H.jsx(l,{children:`All`}),H.jsx(l,{variant:`active`,children:`Sparkling`}),H.jsx(l,{children:`Juice`}),H.jsx(l,{children:`Tea`})]})},q={render:()=>H.jsx(`div`,{className:`p-6`,children:H.jsx(E,{children:H.jsx(k,{snap:`mandatory`,children:Array.from({length:6}).map((a,n)=>H.jsx(S,{children:H.jsxs(`div`,{className:`flex h-40 items-center justify-center rounded-lg border border-neutral-200 bg-white text-sm text-neutral-500`,children:[`Card `,n+1]})},n))})})})},J={render:()=>H.jsx(j,{heading:`Refresh your everyday`,description:`Bright, low-sugar drinks made with real fruit and nothing artificial.`})},Y={render:()=>H.jsx(j,{background:`muted`,eyebrow:`New flavor`,heading:`Mango Sunset is here`,description:`A tropical blend of mango, passion fruit, and a hint of lime.`,primaryActionLabel:`Shop now`,secondaryActionLabel:`Learn more`})},X={render:()=>H.jsx(I,{heading:`Our popular products`,subtitle:`Browse the latest flavors in a horizontally scrolling shelf.`,categories:[`All`,`Sparkling`,`Juice`,`Tea`],activeCategory:`All`,items:W})},Z={render:()=>H.jsx(B,{heading:`Contact us`,subtitle:`Questions about products, partnerships, or support? Send a message.`,onSubmitData:async()=>{await new Promise(a=>setTimeout(a,400))}})},Q=[`SectionHeader`,`Chips`,`HorizontalScrolling`,`BeverageHero`,`BeverageHeroMuted`,`ProductSideScroll`,`ContactUs`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="p-6">
            <FeatureSectionHeader
                heading="Section heading"
                subtitle="A shared header with optional supporting copy and trailing actions."
                actions={<Button size="sm">View all</Button>}
            />
        </div>
    ),
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="flex flex-wrap gap-2 p-6">
            <FeatureChip>All</FeatureChip>
            <FeatureChip variant="active">Sparkling</FeatureChip>
            <FeatureChip>Juice</FeatureChip>
            <FeatureChip>Tea</FeatureChip>
        </div>
    ),
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="p-6">
            <HorizontalScroller>
                <HorizontalScrollerTrack snap="mandatory">
                    {Array.from({ length: 6 }).map((_, index) => (
                        <HorizontalScrollerItem key={index}>
                            <div className="flex h-40 items-center justify-center rounded-lg border border-neutral-200 bg-white text-sm text-neutral-500">
                                Card {index + 1}
                            </div>
                        </HorizontalScrollerItem>
                    ))}
                </HorizontalScrollerTrack>
            </HorizontalScroller>
        </div>
    ),
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
    render: () => (
        <BeverageHeroFeature
            heading="Refresh your everyday"
            description="Bright, low-sugar drinks made with real fruit and nothing artificial."
        />
    ),
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
    render: () => (
        <BeverageHeroFeature
            background="muted"
            eyebrow="New flavor"
            heading="Mango Sunset is here"
            description="A tropical blend of mango, passion fruit, and a hint of lime."
            primaryActionLabel="Shop now"
            secondaryActionLabel="Learn more"
        />
    ),
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
    render: () => (
        <ProductSideScrollFeature
            heading="Our popular products"
            subtitle="Browse the latest flavors in a horizontally scrolling shelf."
            categories={["All", "Sparkling", "Juice", "Tea"]}
            activeCategory="All"
            items={products}
        />
    ),
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
    render: () => (
        <ContactUsFeature
            heading="Contact us"
            subtitle="Questions about products, partnerships, or support? Send a message."
            onSubmitData={async () => {
                await new Promise((resolve) => setTimeout(resolve, 400));
            }}
        />
    ),
}`,...Z.parameters?.docs?.source}}}})))()}$();export{J as BeverageHero,Y as BeverageHeroMuted,K as Chips,Z as ContactUs,q as HorizontalScrolling,X as ProductSideScroll,G as SectionHeader,Q as __namedExportsOrder,U as default};