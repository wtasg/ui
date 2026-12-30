import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{M,N,P}from"./iframe-CZsiiij6.js";import{t as a}from"./jsx-runtime-CKGfaFLx.js";import{n,t as s}from"./component-meta-4TWt4MV7.js";import{o,t as l}from"./Button-CH8r3Glx.js";import{n as u,t as d}from"./cn-7byXUgN7.js";import{n as ee,t as te}from"./dist-BLXcxQif.js";import{c as ne,t as re}from"./Card-Choc2Db8.js";import{r as ie,t as ae}from"./Container-D9Ji71ln.js";import{n as oe,t as se}from"./Section-DNq2OmP5.js";import{r,t as p}from"./Heading-Bzm_fphj.js";import{n as ce,t as m}from"./Text-B8Q2XSWi.js";import{r as le,t as h}from"./Badge-DbMXRxYv.js";import{n as ue,t as de}from"./check-BMKqOKJD.js";import{n as et,t as tt}from"./info-DbhZD4KW.js";import{a as nt,d as rt,i as it,l as at,n as ot,o as st,r as ct,t as lt}from"./Dialog-DwBaWlV-.js";import{n as g,t as _}from"./Icon-Dp1T3oAj.js";var v,y,b,x,S,C,w,T,E;function D(){return(D=t((()=>{v=e(M(),1),et(),ee(),u(),o(),ne(),r(),g(),y=a(),b=te(``,{variants:{height:{short:`[--offering-card-min-height:500px]`,normal:`[--offering-card-min-height:700px]`,long:`[--offering-card-min-height:900px]`}},defaultVariants:{height:`normal`}}),x=v.forwardRef(({title:e,headingAs:t=`h2`,height:M=`normal`,scrollLabel:N=`Offering comparison`,className:P,children:a,...n},s)=>{let o=v.useId();return y.jsxs(`section`,{ref:s,"data-height":M,className:d(`flex min-w-0 flex-col gap-6`,b({height:M}),P),...n,children:[e?y.jsx(p,{id:o,as:t,className:`break-words text-balance text-5xl leading-[0.95] font-black tracking-tighter sm:text-7xl lg:text-8xl`,children:e}):null,y.jsx(`div`,{role:`region`,tabIndex:0,"aria-labelledby":e?o:void 0,"aria-label":e?void 0:N,className:`grid snap-x snap-mandatory auto-cols-[minmax(min(15rem,80vw),1fr)] grid-flow-col items-stretch justify-center-safe gap-5 overflow-x-auto overflow-y-hidden overscroll-x-contain p-2 [scrollbar-width:thin] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2 [&>*]:min-h-[var(--offering-card-min-height,700px)] [&>*]:snap-start`,children:a})]})}),x.displayName=`OfferingComparison`,S=v.forwardRef(({className:e,variant:t,recommended:M=!1,recommendedLabel:N=`Recommended`,children:P,...a},n)=>y.jsxs(re,{ref:n,variant:t,padding:`none`,"data-recommended":M?`true`:void 0,className:d(`relative flex min-w-0 flex-col overflow-hidden`,M&&`outline-2 -outline-offset-2 outline-primary-600`,e),...a,children:[M&&N?y.jsx(`span`,{className:`sr-only`,children:N}):null,P]})),S.displayName=`OfferingCard`,C=v.forwardRef(({className:e,...t},M)=>y.jsx(`div`,{ref:M,className:d(`w-full shrink-0 overflow-hidden`,e),...t})),C.displayName=`OfferingCardMedia`,w=v.forwardRef(({className:e,...t},M)=>y.jsx(`div`,{ref:M,className:d(`flex min-w-0 flex-1 flex-col gap-4 p-6`,e),...t})),w.displayName=`OfferingCardBody`,T=v.forwardRef(({className:e,...t},M)=>y.jsx(`div`,{ref:M,className:d(`mt-auto flex flex-wrap items-center gap-3 p-6 pt-0`,e),...t})),T.displayName=`OfferingCardFooter`,E=v.forwardRef(({actions:e,className:t,...M},N)=>e.length===0?null:y.jsx(`div`,{ref:N,className:d(`flex flex-wrap items-center gap-3`,t),...M,children:e.map(e=>{let t={priority:e.emphasis??`secondary`,disabled:e.disabled,loading:e.loading};return e.kind===`link`?y.jsx(l,{...t,href:e.href,children:e.label},e.id):e.kind===`popup`?y.jsx(l,{...t,type:`button`,"aria-haspopup":`dialog`,rightIcon:y.jsx(_,{icon:tt}),onClick:e.onSelect,children:e.label},e.id):y.jsx(l,{...t,type:`button`,onClick:e.onSelect,children:e.label},e.id)})})),E.displayName=`OfferingCardActions`})))()}function O(e){return{title:e.title,headingAs:e.headingAs,height:e.height,scrollLabel:e.scrollLabel}}function k({items:e,height:t=`normal`,title:M=`Find the right plan for your team`,headingAs:N,scrollLabel:P,minimal:a=!1,showOverlays:n=!1}){let[s,o]=A.useState(null),[u,d]=A.useState(null);return j.jsxs(se,{spacing:`lg`,background:`muted`,className:`flex min-h-screen items-center justify-center`,children:[j.jsxs(ae,{size:`xl`,className:`space-y-8 py-8`,children:[j.jsx(x,{title:M,headingAs:N,height:t,scrollLabel:a?P??`Compare add-ons`:P,children:e.map(e=>{let t=a?[{id:`${e.id}-guide`,kind:`link`,label:`Read the guide`,href:`#offering-comparison-guide`},{id:`${e.id}-accept`,kind:`action`,label:`Add to workspace`,emphasis:`primary`,onSelect:()=>d(e.name)}]:[{id:`${e.id}-details`,kind:`popup`,label:`Learn more`,onSelect:()=>o(e)},{id:`${e.id}-accept`,kind:`action`,label:`Accept plan`,emphasis:`primary`,onSelect:()=>d(e.name)}];return j.jsxs(S,{recommended:e.recommended,recommendedLabel:e.recommendedLabel,children:[n&&e.tag?j.jsx(h,{className:`absolute start-4 top-4 z-10`,children:e.tag}):null,n&&e.sale?j.jsx(`div`,{className:`pointer-events-none absolute -end-12 top-5 z-10 w-44 rotate-45 bg-red-600 py-1 text-center text-xs font-semibold tracking-wide text-white uppercase shadow-soft`,children:e.sale}):null,e.media?j.jsx(C,{children:j.jsx(`img`,{src:`/sample.png`,alt:``,className:`h-40 w-full bg-primary-50 object-cover dark:bg-primary-950`})}):null,j.jsxs(w,{children:[!a&&e.tag&&!n?j.jsx(h,{size:`sm`,className:`w-fit`,children:e.tag}):null,j.jsxs(`div`,{className:`space-y-1.5`,children:[j.jsx(p,{as:`h3`,size:`sm`,className:`text-2xl font-semibold`,children:e.name}),!a||e.id!==`nonprofit`?j.jsx(m,{color:`muted`,size:`sm`,children:e.subtitle}):null]}),j.jsxs(`div`,{className:`flex items-baseline gap-1.5`,children:[j.jsx(`span`,{className:`text-4xl font-bold tracking-tight`,children:e.price}),e.cadence?j.jsx(m,{as:`span`,color:`muted`,size:`sm`,children:e.cadence}):null]}),a?e.sale?j.jsx(m,{color:`muted`,size:`sm`,children:e.sale}):null:j.jsx(`ul`,{className:`space-y-2.5`,children:e.features.map(e=>j.jsxs(`li`,{className:`flex items-start gap-2.5 text-sm text-neutral-700 dark:text-neutral-300`,children:[j.jsx(_,{icon:de,className:`mt-0.5 h-4 w-4 text-primary-600 dark:text-primary-400`}),j.jsx(`span`,{children:e})]},e))})]}),j.jsx(T,{children:j.jsx(E,{actions:t})})]},e.id)})}),a?null:j.jsx(`p`,{role:`status`,className:`text-sm text-neutral-600 dark:text-neutral-300`,children:u?`${u} is now the selected plan.`:`No plan selected yet.`})]}),j.jsx(lt,{open:s!==null,onOpenChange:e=>{e||o(null)},children:j.jsxs(ct,{children:[j.jsxs(st,{children:[j.jsxs(at,{children:[s?.name,` plan details`]}),j.jsx(it,{children:`This dialog is owned by the consumer. The card action only supplies the trigger and the info cue.`})]}),j.jsx(`ul`,{className:`space-y-2 text-sm`,children:s?.features.map(e=>j.jsx(`li`,{children:e},e))}),j.jsx(nt,{children:j.jsx(ot,{asChild:!0,children:j.jsx(l,{priority:`secondary`,children:`Close details`})})})]})})]})}var A,j,c,f,i,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=t((()=>{N(),A=e(M(),1),ue(),n(),le(),o(),ie(),rt(),r(),g(),D(),oe(),ce(),j=a(),P(),{expect:c,screen:f,userEvent:i,waitFor:F,within:I}=__STORYBOOK_MODULE_TEST__,L={title:`Features/Offering Comparison`,component:x,subcomponents:{OfferingCard:S,OfferingCardMedia:C,OfferingCardBody:w,OfferingCardFooter:T,OfferingCardActions:E},parameters:{status:s.status.OfferingComparison,layout:`fullscreen`},args:{title:`Find the right plan for your team`,height:`normal`},argTypes:{title:{control:`text`},headingAs:{control:`select`,options:[`h1`,`h2`,`h3`,`h4`,`h5`,`h6`]},height:{control:`select`,options:[`short`,`normal`,`long`]},scrollLabel:{control:`text`}}},R={id:`starter`,name:`Starter`,subtitle:`For individuals getting started.`,price:`$0`,cadence:`/ month`,features:[`One workspace`,`Community support`,`14-day activity history`]},z={id:`team`,name:`Team`,subtitle:`For growing teams that need to move together.`,price:`$24`,cadence:`/ seat / month`,features:[`Unlimited workspaces`,`Priority support`,`Unlimited activity history`,`Shared templates and approvals`],recommended:!0,tag:`Most popular`},B={id:`scale`,name:`Scale`,subtitle:`For organizations with advanced controls.`,price:`Custom`,features:[`Everything in Team`,`SAML SSO and SCIM`,`Audit logs and retention controls`,`Dedicated success manager`]},V={id:`enterprise`,name:`Enterprise`,subtitle:`For global deployments and procurement.`,price:`Custom`,features:[`Everything in Scale`,`Custom data residency`,`99.99% uptime SLA`]},H={id:`nonprofit`,name:`Nonprofit`,subtitle:`For mission-driven organizations.`,price:`$12`,cadence:`/ seat / month`,features:[`Everything in Team`,`Discounted seats`,`Grant application assistance`]},U=[R,z,B,V,H],W={render:e=>j.jsx(k,{items:[R,z,B],...O(e)}),play:async({canvasElement:e})=>{let t=I(e),M=t.getByRole(`region`,{name:`Find the right plan for your team`}),N=M.querySelector(`[data-recommended="true"]`);if(await c(I(M).getByText(`Recommended`)).toBeInTheDocument(),await c(N).not.toBeNull(),!N)return;let P=I(N),a=P.getByRole(`button`,{name:`Learn more`});await c(a).toHaveAttribute(`aria-haspopup`,`dialog`),await i.click(a),await F(()=>c(f.getByRole(`dialog`)).toBeVisible()),await c(f.getByRole(`heading`,{name:`Team plan details`})).toBeVisible(),await i.click(f.getByRole(`button`,{name:`Close details`})),await F(()=>c(f.queryByRole(`dialog`)).not.toBeInTheDocument()),await i.click(P.getByRole(`button`,{name:`Accept plan`})),await c(t.getByRole(`status`)).toHaveTextContent(`Team is now the selected plan.`)}},G={args:{height:`short`},render:e=>j.jsx(k,{items:[R,z,B],...O(e)})},K={args:{height:`long`},render:e=>j.jsx(k,{items:[{...R,media:!0},{...z,media:!0},{...B,media:!0}],...O(e)})},q={args:{title:`Pick a workspace`},render:e=>j.jsx(k,{items:[R,z],...O(e)})},J={args:{title:`Compare every plan`,height:`short`},render:e=>j.jsx(k,{items:U,...O(e)})},Y={args:{title:`Plans for every stage`},render:e=>j.jsx(k,{items:[R,{...z,media:!0,sale:`Save 20%`},{...B,media:!0}],showOverlays:!0,...O(e)}),play:async({canvasElement:e})=>{let t=I(e);await c(t.getByText(`Most popular`)).toBeVisible(),await c(t.getByText(`Recommended`)).toBeInTheDocument()}},X={args:{title:`Wählen Sie den passenden Tarif`},render:e=>j.jsx(k,{items:[R,{...z,recommendedLabel:`Empfohlen`,tag:`Beliebt`},B],...O(e)}),play:async({canvasElement:e})=>{await c(I(e).getByText(`Empfohlen`)).toBeInTheDocument()}},Z={args:{title:`Add-ons`,height:`short`},render:e=>j.jsx(k,{items:[{...R,media:!0},{...z,sale:`Includes a dedicated onboarding session.`},H],minimal:!0,...O(e)})},Q=[`Default`,`Short`,`Long`,`TwoOfferings`,`FiveOfferings`,`OverlaysAndMedia`,`LocalizedRecommendedLabel`,`MinimalCards`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
    render: (args) => (
        <PlanShowcase items={[starterPlan, teamPlan, scalePlan]} {...showcaseArgs(args)} />
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const region = canvas.getByRole("region", {
            name: "Find the right plan for your team",
        });
        const recommendedCard = region.querySelector<HTMLElement>('[data-recommended="true"]');

        await expect(within(region).getByText("Recommended")).toBeInTheDocument();
        await expect(recommendedCard).not.toBeNull();
        if (!recommendedCard) {
            return;
        }

        const recommended = within(recommendedCard);
        const learnMore = recommended.getByRole("button", { name: "Learn more" });

        await expect(learnMore).toHaveAttribute("aria-haspopup", "dialog");
        await userEvent.click(learnMore);
        await waitFor(() => expect(screen.getByRole("dialog")).toBeVisible());
        await expect(screen.getByRole("heading", { name: "Team plan details" })).toBeVisible();

        await userEvent.click(screen.getByRole("button", { name: "Close details" }));
        await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());

        await userEvent.click(recommended.getByRole("button", { name: "Accept plan" }));
        await expect(canvas.getByRole("status")).toHaveTextContent(
            "Team is now the selected plan.",
        );
    },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
    args: { height: "short" },
    render: (args) => (
        <PlanShowcase items={[starterPlan, teamPlan, scalePlan]} {...showcaseArgs(args)} />
    ),
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
    args: { height: "long" },
    render: (args) => (
        <PlanShowcase
            items={[
                { ...starterPlan, media: true },
                { ...teamPlan, media: true },
                { ...scalePlan, media: true },
            ]}
            {...showcaseArgs(args)}
        />
    ),
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
    args: { title: "Pick a workspace" },
    render: (args) => <PlanShowcase items={[starterPlan, teamPlan]} {...showcaseArgs(args)} />,
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
    args: { title: "Compare every plan", height: "short" },
    render: (args) => <PlanShowcase items={plans} {...showcaseArgs(args)} />,
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
    args: { title: "Plans for every stage" },
    render: (args) => (
        <PlanShowcase
            items={[
                starterPlan,
                { ...teamPlan, media: true, sale: "Save 20%" },
                { ...scalePlan, media: true },
            ]}
            showOverlays
            {...showcaseArgs(args)}
        />
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText("Most popular")).toBeVisible();
        await expect(canvas.getByText("Recommended")).toBeInTheDocument();
    },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
    args: { title: "Wählen Sie den passenden Tarif" },
    render: (args) => (
        <PlanShowcase
            items={[
                starterPlan,
                { ...teamPlan, recommendedLabel: "Empfohlen", tag: "Beliebt" },
                scalePlan,
            ]}
            {...showcaseArgs(args)}
        />
    ),
    play: async ({ canvasElement }) => {
        await expect(within(canvasElement).getByText("Empfohlen")).toBeInTheDocument();
    },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
    args: { title: "Add-ons", height: "short" },
    render: (args) => (
        <PlanShowcase
            items={[
                { ...starterPlan, media: true },
                { ...teamPlan, sale: "Includes a dedicated onboarding session." },
                nonprofitPlan,
            ]}
            minimal
            {...showcaseArgs(args)}
        />
    ),
}`,...Z.parameters?.docs?.source}}}})))()}$();export{W as Default,J as FiveOfferings,X as LocalizedRecommendedLabel,K as Long,Z as MinimalCards,Y as OverlaysAndMedia,G as Short,q as TwoOfferings,Q as __namedExportsOrder,L as default};