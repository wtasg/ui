import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{M as n,N as r,P as i}from"./iframe-Dpyg3pUJ.js";import{t as a}from"./jsx-runtime-tLXMZmm6.js";import{n as o,t as s}from"./component-meta-CJ1Aa4d6.js";import{a as c,o as l}from"./dist-CDVT9nsf.js";import{n as u,t as d}from"./cn-Cz78dBHe.js";import{a as f,n as ee}from"./PanelFrame-xPLl2Qp0.js";import{d as te,f as ne,n as re,t as ie}from"./dist-HkoOBVqi.js";import{a as ae,i as oe,r as se,t as ce}from"./dist-XhZMJ8EL.js";import{n as le,t as ue}from"./dist-BB3SJyOL.js";import{n as de,r as et}from"./dist-CJigwwC3.js";import{n as tt,r as nt}from"./dist-5Uau8a0s.js";import{a as rt,i as p,n as it,r as at,t as ot}from"./dist-tOjsQXf8.js";function m(e){return e?`open`:`closed`}var h,g,st,_,ct,v,lt,y,ut,b,dt,x,S,en,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,tn,nn,R,z,rn,B;function an(){return(an=t((()=>{h=e(n(),1),ae(),et(),c(),ne(),ie(),se(),rt(),ue(),tt(),g=a(),st=Object.defineProperty,_=(e,t)=>st(e,`name`,{value:t,configurable:!0}),ct={Single:`single`,Multiple:`multiple`},v={Vertical:`vertical`,Horizontal:`horizontal`},lt={LTR:`ltr`,RTL:`rtl`},y=`Accordion`,ut=[`Home`,`End`,`ArrowDown`,`ArrowUp`,`ArrowLeft`,`ArrowRight`],[b,{useGetCollection:dt,createCollectionScope:x}]=de(y),[S,en]=oe(y,[x,p]),C=p(),w=h.forwardRef(_(function(e,t){let{type:n,...r}=e,i=r,a=r;return g.jsx(b.Provider,{scope:e.__scopeAccordion,children:n===ct.Multiple?g.jsx(A,{...a,ref:t}):g.jsx(k,{...i,ref:t})})},`Accordion`)),[T,E]=S(y),[D,O]=S(y,{collapsible:!1}),k=h.forwardRef(_(function(e,t){let{value:n,defaultValue:r,onValueChange:i=_(()=>{},`onValueChange`),collapsible:a=!1,...o}=e,[s,c]=re({prop:n,defaultProp:r??``,onChange:i,caller:y});return g.jsx(T,{scope:e.__scopeAccordion,value:h.useMemo(()=>s?[s]:[],[s]),onItemOpen:c,onItemClose:h.useCallback(()=>a&&c(``),[a,c]),children:g.jsx(D,{scope:e.__scopeAccordion,collapsible:a,children:g.jsx(N,{...o,ref:t})})})},`AccordionImplSingle`)),A=h.forwardRef(_(function(e,t){let{value:n,defaultValue:r,onValueChange:i=_(()=>{},`onValueChange`),...a}=e,[o,s]=re({prop:n,defaultProp:r??[],onChange:i,caller:y}),c=h.useCallback(e=>s((t=[])=>[...t,e]),[s]),l=h.useCallback(e=>s((t=[])=>t.filter(t=>t!==e)),[s]);return g.jsx(T,{scope:e.__scopeAccordion,value:o,onItemOpen:c,onItemClose:l,children:g.jsx(D,{scope:e.__scopeAccordion,collapsible:!0,children:g.jsx(N,{...a,ref:t})})})},`AccordionImplMultiple`)),[j,M]=S(y),N=h.forwardRef(_(function(e,t){let{__scopeAccordion:n,disabled:r,dir:i,orientation:a=v.Vertical,...o}=e,s=h.useRef(null),c=l(s,t),u=dt(n),d=nt(i)===lt.LTR,f=te(e.onKeyDown,e=>{if(!ut.includes(e.key))return;let t=u(),n=e.target,r=t.filter(([,e])=>!e.element.disabled),i=r.findIndex(([,e])=>e.element===n),o=r.size;if(i===-1)return;e.preventDefault();let s=i,c=o-1,l=_(()=>{(s=i+1)>c&&(s=0)},`moveNext`),f=_(()=>{(s=i-1)<0&&(s=c)},`movePrev`);switch(e.key){case`Home`:s=0;break;case`End`:s=c;break;case`ArrowRight`:a===v.Horizontal&&(d?l():f());break;case`ArrowDown`:a===v.Vertical&&l();break;case`ArrowLeft`:a===v.Horizontal&&(d?f():l());break;case`ArrowUp`:a===v.Vertical&&f()}let ee=s%o;r.at(ee)?.element.focus()});return g.jsx(j,{scope:n,disabled:r,direction:i,orientation:a,children:g.jsx(b.Slot,{scope:n,children:g.jsx(ce.div,{...o,"data-orientation":a,ref:c,onKeyDown:r?void 0:f})})})},`AccordionImpl`)),P=`AccordionItem`,[F,I]=S(P),L=h.forwardRef(_(function(e,t){let{__scopeAccordion:n,value:r,...i}=e,a=M(P,n),o=E(P,n),s=C(n),c=le(),l=r&&o.value.includes(r)||!1,u=a.disabled||e.disabled;return g.jsx(F,{scope:n,open:l,disabled:u,triggerId:c,children:g.jsx(ot,{"data-orientation":a.orientation,"data-state":m(l),...s,...i,ref:t,disabled:u,open:l,onOpenChange:e=>{e?o.onItemOpen(r):o.onItemClose(r)}})})},`AccordionItem`)),tn=`AccordionHeader`,nn=h.forwardRef(_(function(e,t){let{__scopeAccordion:n,...r}=e,i=M(y,n),a=I(tn,n);return g.jsx(ce.h3,{"data-orientation":i.orientation,"data-state":m(a.open),"data-disabled":a.disabled?``:void 0,...r,ref:t})},`AccordionHeader`)),R=`AccordionTrigger`,z=h.forwardRef(_(function(e,t){let{__scopeAccordion:n,...r}=e,i=M(y,n),a=I(R,n),o=O(R,n),s=C(n);return g.jsx(b.ItemSlot,{scope:n,children:g.jsx(at,{"aria-disabled":a.open&&!o.collapsible||void 0,"data-orientation":i.orientation,id:a.triggerId,...s,...r,ref:t})})},`AccordionTrigger`)),rn=`AccordionContent`,B=h.forwardRef(_(function(e,t){let{__scopeAccordion:n,...r}=e,i=M(y,n),a=I(rn,n),o=C(n);return g.jsx(it,{role:`region`,"aria-labelledby":a.triggerId,"data-orientation":i.orientation,...o,...r,ref:t,style:{"--radix-accordion-content-height":`var(--radix-collapsible-content-height)`,"--radix-accordion-content-width":`var(--radix-collapsible-content-width)`,...e.style}})},`AccordionContent`)),_(m,`getState`)})))()}var V,H,U,W,G,K;function on(){return(on=t((()=>{V=e(n(),1),an(),u(),ee(),H=a(),U=V.forwardRef(({panel:e,...t},n)=>f(e,H.jsx(w,{ref:n,...t}))),U.displayName=`Accordion`,W=V.forwardRef(({className:e,...t},n)=>H.jsx(L,{ref:n,className:d(`border-b border-border`,e),...t})),W.displayName=`AccordionItem`,G=V.forwardRef(({className:e,children:t,...n},r)=>H.jsx(nn,{className:`flex`,children:H.jsxs(z,{ref:r,className:d(`flex flex-1 items-center justify-between py-4 text-start font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180`,e),...n,children:[t,H.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,className:`shrink-0 transition-transform duration-200`,children:H.jsx(`path`,{d:`m6 9 6 6 6-6`})})]})})),G.displayName=z.displayName,K=V.forwardRef(({className:e,children:t,...n},r)=>H.jsx(B,{ref:r,className:`overflow-hidden text-sm transition-all data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down`,...n,children:H.jsx(`div`,{className:d(`pb-4 pt-0`,e),children:t})})),K.displayName=B.displayName})))()}var q,J,Y,sn,X,Z,Q,$,cn;function ln(){return(ln=t((()=>{r(),o(),on(),q=a(),i(),{expect:J,userEvent:Y,within:sn}=__STORYBOOK_MODULE_TEST__,X={title:`Components/Accordion`,component:U,subcomponents:{AccordionItem:W,AccordionTrigger:G,AccordionContent:K},parameters:{status:s.status.Accordion,layout:`centered`},args:{type:`single`}},Z={render:()=>q.jsxs(U,{type:`single`,collapsible:!0,className:`w-96`,children:[q.jsxs(W,{value:`shipping`,children:[q.jsx(G,{children:`How long does shipping take?`}),q.jsx(K,{children:`Standard orders arrive within two to four business days.`})]}),q.jsxs(W,{value:`returns`,children:[q.jsx(G,{children:`What is your return policy?`}),q.jsx(K,{children:`Returns are accepted within 30 days of delivery in original condition.`})]}),q.jsxs(W,{value:`support`,children:[q.jsx(G,{children:`How do I contact support?`}),q.jsx(K,{children:`Reach the support team through the contact form or by email.`})]})]})},Q={render:()=>q.jsx(U,{type:`single`,collapsible:!0,className:`w-96`,children:q.jsxs(W,{value:`shipping`,children:[q.jsx(G,{children:`How long does shipping take?`}),q.jsx(K,{children:`Standard orders arrive within two to four business days.`})]})}),play:async({canvasElement:e})=>{let t=sn(e),n=t.getByRole(`button`,{name:`How long does shipping take?`});await Y.click(n),await J(t.getByText(`Standard orders arrive within two to four business days.`)).toBeVisible(),await Y.click(n),await J(n).toHaveAttribute(`aria-expanded`,`false`)}},$={args:{type:`multiple`},render:()=>q.jsxs(U,{type:`multiple`,defaultValue:[`first`,`third`],className:`w-96`,children:[q.jsxs(W,{value:`first`,children:[q.jsx(G,{children:`First section`}),q.jsx(K,{children:`This section starts expanded.`})]}),q.jsxs(W,{value:`second`,children:[q.jsx(G,{children:`Second section`}),q.jsx(K,{children:`This section starts collapsed.`})]}),q.jsxs(W,{value:`third`,children:[q.jsx(G,{children:`Third section`}),q.jsx(K,{children:`This section also starts expanded.`})]})]})},cn=[`Single`,`Interactive`,`Multiple`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
    render: () => (
        <Accordion type="single" collapsible className="w-96">
            <AccordionItem value="shipping">
                <AccordionTrigger>How long does shipping take?</AccordionTrigger>
                <AccordionContent>
                    Standard orders arrive within two to four business days.
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="returns">
                <AccordionTrigger>What is your return policy?</AccordionTrigger>
                <AccordionContent>
                    Returns are accepted within 30 days of delivery in original condition.
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="support">
                <AccordionTrigger>How do I contact support?</AccordionTrigger>
                <AccordionContent>
                    Reach the support team through the contact form or by email.
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    ),
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
    render: () => (
        <Accordion type="single" collapsible className="w-96">
            <AccordionItem value="shipping">
                <AccordionTrigger>How long does shipping take?</AccordionTrigger>
                <AccordionContent>
                    Standard orders arrive within two to four business days.
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const trigger = canvas.getByRole("button", { name: "How long does shipping take?" });

        await userEvent.click(trigger);
        await expect(
            canvas.getByText("Standard orders arrive within two to four business days."),
        ).toBeVisible();

        await userEvent.click(trigger);
        await expect(trigger).toHaveAttribute("aria-expanded", "false");
    },
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
    args: {
        type: "multiple",
    },
    render: () => (
        <Accordion type="multiple" defaultValue={["first", "third"]} className="w-96">
            <AccordionItem value="first">
                <AccordionTrigger>First section</AccordionTrigger>
                <AccordionContent>This section starts expanded.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="second">
                <AccordionTrigger>Second section</AccordionTrigger>
                <AccordionContent>This section starts collapsed.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="third">
                <AccordionTrigger>Third section</AccordionTrigger>
                <AccordionContent>This section also starts expanded.</AccordionContent>
            </AccordionItem>
        </Accordion>
    ),
}`,...$.parameters?.docs?.source}}}})))()}ln();export{Q as Interactive,$ as Multiple,Z as Single,cn as __namedExportsOrder,X as default};