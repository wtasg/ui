import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{M as n,N as r,P as i}from"./iframe-Dpyg3pUJ.js";import{t as a}from"./jsx-runtime-tLXMZmm6.js";import{n as o,t as s}from"./component-meta-CJ1Aa4d6.js";import{n as c,t as l}from"./cn-Cz78dBHe.js";import{o as u,t as d}from"./Button-B4fj5dfb.js";import{n as ee,t as te}from"./dist--2ocSjr0.js";import{n as ne,t as re}from"./check-B-dtOjRs.js";import{n as ie,t as ae}from"./info-Bl4-0cOF.js";import{c as oe,t as se}from"./Card-Cb8UoVeK.js";import{r as ce,t as le}from"./Container-CK5iypN2.js";import{n as ue,t as de}from"./Section-BBHA84cQ.js";import{r as f,t as p}from"./Heading-F9QOiuPN.js";import{n as et,t as m}from"./Text-BdWUpMGS.js";import{r as tt,t as h}from"./Badge-BuGYEnz7.js";import{a as nt,d as rt,i as it,l as at,n as ot,o as st,r as ct,t as lt}from"./Dialog-Bc1rxvAx.js";import{n as g,t as _}from"./Icon-DhYwd5lU.js";var v,y,b,x,S,C,w,T,E;function D(){return(D=t((()=>{v=e(n(),1),ie(),ee(),c(),u(),oe(),f(),g(),y=a(),b=te(``,{variants:{height:{short:`[--offering-card-min-height:500px]`,normal:`[--offering-card-min-height:700px]`,long:`[--offering-card-min-height:900px]`}},defaultVariants:{height:`normal`}}),x=v.forwardRef(({title:e,headingAs:t=`h2`,height:n=`normal`,scrollLabel:r=`Offering comparison`,className:i,children:a,...o},s)=>{let c=v.useId();return y.jsxs(`section`,{ref:s,"data-height":n,className:l(`flex min-w-0 flex-col gap-6`,b({height:n}),i),...o,children:[e?y.jsx(p,{id:c,as:t,className:`break-words text-balance text-5xl leading-[0.95] font-black tracking-tighter sm:text-7xl lg:text-8xl`,children:e}):null,y.jsx(`div`,{role:`region`,tabIndex:0,"aria-labelledby":e?c:void 0,"aria-label":e?void 0:r,className:`grid snap-x snap-mandatory auto-cols-[minmax(min(15rem,80vw),1fr)] grid-flow-col items-stretch justify-center-safe gap-5 overflow-x-auto overflow-y-hidden overscroll-x-contain p-2 [scrollbar-width:thin] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2 [&>*]:min-h-[var(--offering-card-min-height,700px)] [&>*]:snap-start`,children:a})]})}),x.displayName=`OfferingComparison`,S=v.forwardRef(({className:e,variant:t,recommended:n=!1,recommendedLabel:r=`Recommended`,children:i,...a},o)=>y.jsxs(se,{ref:o,variant:t,padding:`none`,"data-recommended":n?`true`:void 0,className:l(`relative flex min-w-0 flex-col overflow-hidden`,n&&`outline-2 -outline-offset-2 outline-primary-600`,e),...a,children:[n&&r?y.jsx(`span`,{className:`sr-only`,children:r}):null,i]})),S.displayName=`OfferingCard`,C=v.forwardRef(({className:e,...t},n)=>y.jsx(`div`,{ref:n,className:l(`w-full shrink-0 overflow-hidden`,e),...t})),C.displayName=`OfferingCardMedia`,w=v.forwardRef(({className:e,...t},n)=>y.jsx(`div`,{ref:n,className:l(`flex min-w-0 flex-1 flex-col gap-4 p-6`,e),...t})),w.displayName=`OfferingCardBody`,T=v.forwardRef(({className:e,...t},n)=>y.jsx(`div`,{ref:n,className:l(`mt-auto flex flex-wrap items-center gap-3 p-6 pt-0`,e),...t})),T.displayName=`OfferingCardFooter`,E=v.forwardRef(({actions:e,className:t,...n},r)=>e.length===0?null:y.jsx(`div`,{ref:r,className:l(`flex flex-wrap items-center gap-3`,t),...n,children:e.map(e=>{let t={priority:e.emphasis??`secondary`,disabled:e.disabled,loading:e.loading};return e.kind===`link`?y.jsx(d,{...t,href:e.href,children:e.label},e.id):e.kind===`popup`?y.jsx(d,{...t,type:`button`,"aria-haspopup":`dialog`,rightIcon:y.jsx(_,{icon:ae}),onClick:e.onSelect,children:e.label},e.id):y.jsx(d,{...t,type:`button`,onClick:e.onSelect,children:e.label},e.id)})})),E.displayName=`OfferingCardActions`})))()}function O(e){return{title:e.title,headingAs:e.headingAs,height:e.height,scrollLabel:e.scrollLabel}}function k({items:e,height:t=`normal`,title:n=`Find the right plan for your team`,headingAs:r,scrollLabel:i,minimal:a=!1,showOverlays:o=!1}){let[s,c]=A.useState(null),[l,u]=A.useState(null);return j.jsxs(de,{spacing:`lg`,background:`muted`,className:`flex min-h-screen items-center justify-center`,children:[j.jsxs(le,{size:`xl`,className:`space-y-8 py-8`,children:[j.jsx(x,{title:n,headingAs:r,height:t,scrollLabel:a?i??`Compare add-ons`:i,children:e.map(e=>{let t=a?[{id:`${e.id}-guide`,kind:`link`,label:`Read the guide`,href:`#offering-comparison-guide`},{id:`${e.id}-accept`,kind:`action`,label:`Add to workspace`,emphasis:`primary`,onSelect:()=>u(e.name)}]:[{id:`${e.id}-details`,kind:`popup`,label:`Learn more`,onSelect:()=>c(e)},{id:`${e.id}-accept`,kind:`action`,label:`Accept plan`,emphasis:`primary`,onSelect:()=>u(e.name)}];return j.jsxs(S,{recommended:e.recommended,recommendedLabel:e.recommendedLabel,children:[o&&e.tag?j.jsx(h,{className:`absolute start-4 top-4 z-10`,children:e.tag}):null,o&&e.sale?j.jsx(`div`,{className:`pointer-events-none absolute -end-12 top-5 z-10 w-44 rotate-45 bg-red-600 py-1 text-center text-xs font-semibold tracking-wide text-white uppercase shadow-soft`,children:e.sale}):null,e.media?j.jsx(C,{children:j.jsx(`img`,{src:`/sample.png`,alt:``,className:`h-40 w-full bg-primary-50 object-cover dark:bg-primary-950`})}):null,j.jsxs(w,{children:[!a&&e.tag&&!o?j.jsx(h,{size:`sm`,className:`w-fit`,children:e.tag}):null,j.jsxs(`div`,{className:`space-y-1.5`,children:[j.jsx(p,{as:`h3`,size:`sm`,className:`text-2xl font-semibold`,children:e.name}),!a||e.id!==`nonprofit`?j.jsx(m,{color:`muted`,size:`sm`,children:e.subtitle}):null]}),j.jsxs(`div`,{className:`flex items-baseline gap-1.5`,children:[j.jsx(`span`,{className:`text-4xl font-bold tracking-tight`,children:e.price}),e.cadence?j.jsx(m,{as:`span`,color:`muted`,size:`sm`,children:e.cadence}):null]}),a?e.sale?j.jsx(m,{color:`muted`,size:`sm`,children:e.sale}):null:j.jsx(`ul`,{className:`space-y-2.5`,children:e.features.map(e=>j.jsxs(`li`,{className:`flex items-start gap-2.5 text-sm text-neutral-700 dark:text-neutral-300`,children:[j.jsx(_,{icon:re,className:`mt-0.5 h-4 w-4 text-primary-600 dark:text-primary-400`}),j.jsx(`span`,{children:e})]},e))})]}),j.jsx(T,{children:j.jsx(E,{actions:t})})]},e.id)})}),a?null:j.jsx(`p`,{role:`status`,className:`text-sm text-neutral-600 dark:text-neutral-300`,children:l?`${l} is now the selected plan.`:`No plan selected yet.`})]}),j.jsx(lt,{open:s!==null,onOpenChange:e=>{e||c(null)},children:j.jsxs(ct,{children:[j.jsxs(st,{children:[j.jsxs(at,{children:[s?.name,` plan details`]}),j.jsx(it,{children:`This dialog is owned by the consumer. The card action only supplies the trigger and the info cue.`})]}),j.jsx(`ul`,{className:`space-y-2 text-sm`,children:s?.features.map(e=>j.jsx(`li`,{children:e},e))}),j.jsx(nt,{children:j.jsx(ot,{asChild:!0,children:j.jsx(d,{priority:`secondary`,children:`Close details`})})})]})})]})}var A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=t((()=>{r(),A=e(n(),1),ne(),o(),tt(),u(),ce(),rt(),f(),g(),D(),ue(),et(),j=a(),i(),{expect:M,screen:N,userEvent:P,waitFor:F,within:I}=__STORYBOOK_MODULE_TEST__,L={title:`Features/Offering Comparison`,component:x,subcomponents:{OfferingCard:S,OfferingCardMedia:C,OfferingCardBody:w,OfferingCardFooter:T,OfferingCardActions:E},parameters:{status:s.status.OfferingComparison,layout:`fullscreen`},args:{title:`Find the right plan for your team`,height:`normal`},argTypes:{title:{control:`text`},headingAs:{control:`select`,options:[`h1`,`h2`,`h3`,`h4`,`h5`,`h6`]},height:{control:`select`,options:[`short`,`normal`,`long`]},scrollLabel:{control:`text`}}},R={id:`starter`,name:`Starter`,subtitle:`For individuals getting started.`,price:`$0`,cadence:`/ month`,features:[`One workspace`,`Community support`,`14-day activity history`]},z={id:`team`,name:`Team`,subtitle:`For growing teams that need to move together.`,price:`$24`,cadence:`/ seat / month`,features:[`Unlimited workspaces`,`Priority support`,`Unlimited activity history`,`Shared templates and approvals`],recommended:!0,tag:`Most popular`},B={id:`scale`,name:`Scale`,subtitle:`For organizations with advanced controls.`,price:`Custom`,features:[`Everything in Team`,`SAML SSO and SCIM`,`Audit logs and retention controls`,`Dedicated success manager`]},V={id:`enterprise`,name:`Enterprise`,subtitle:`For global deployments and procurement.`,price:`Custom`,features:[`Everything in Scale`,`Custom data residency`,`99.99% uptime SLA`]},H={id:`nonprofit`,name:`Nonprofit`,subtitle:`For mission-driven organizations.`,price:`$12`,cadence:`/ seat / month`,features:[`Everything in Team`,`Discounted seats`,`Grant application assistance`]},U=[R,z,B,V,H],W={render:e=>j.jsx(k,{items:[R,z,B],...O(e)}),play:async({canvasElement:e})=>{let t=I(e),n=t.getByRole(`region`,{name:`Find the right plan for your team`}),r=n.querySelector(`[data-recommended="true"]`);if(await M(I(n).getByText(`Recommended`)).toBeInTheDocument(),await M(r).not.toBeNull(),!r)return;let i=I(r),a=i.getByRole(`button`,{name:`Learn more`});await M(a).toHaveAttribute(`aria-haspopup`,`dialog`),await P.click(a),await F(()=>M(N.getByRole(`dialog`)).toBeVisible()),await M(N.getByRole(`heading`,{name:`Team plan details`})).toBeVisible(),await P.click(N.getByRole(`button`,{name:`Close details`})),await F(()=>M(N.queryByRole(`dialog`)).not.toBeInTheDocument()),await P.click(i.getByRole(`button`,{name:`Accept plan`})),await M(t.getByRole(`status`)).toHaveTextContent(`Team is now the selected plan.`)}},G={args:{height:`short`},render:e=>j.jsx(k,{items:[R,z,B],...O(e)})},K={args:{height:`long`},render:e=>j.jsx(k,{items:[{...R,media:!0},{...z,media:!0},{...B,media:!0}],...O(e)})},q={args:{title:`Pick a workspace`},render:e=>j.jsx(k,{items:[R,z],...O(e)})},J={args:{title:`Compare every plan`,height:`short`},render:e=>j.jsx(k,{items:U,...O(e)})},Y={args:{title:`Plans for every stage`},render:e=>j.jsx(k,{items:[R,{...z,media:!0,sale:`Save 20%`},{...B,media:!0}],showOverlays:!0,...O(e)}),play:async({canvasElement:e})=>{let t=I(e);await M(t.getByText(`Most popular`)).toBeVisible(),await M(t.getByText(`Recommended`)).toBeInTheDocument()}},X={args:{title:`Wählen Sie den passenden Tarif`},render:e=>j.jsx(k,{items:[R,{...z,recommendedLabel:`Empfohlen`,tag:`Beliebt`},B],...O(e)}),play:async({canvasElement:e})=>{await M(I(e).getByText(`Empfohlen`)).toBeInTheDocument()}},Z={args:{title:`Add-ons`,height:`short`},render:e=>j.jsx(k,{items:[{...R,media:!0},{...z,sale:`Includes a dedicated onboarding session.`},H],minimal:!0,...O(e)})},Q=[`Default`,`Short`,`Long`,`TwoOfferings`,`FiveOfferings`,`OverlaysAndMedia`,`LocalizedRecommendedLabel`,`MinimalCards`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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