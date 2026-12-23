import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,P as n}from"./iframe-Dpyg3pUJ.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,t as a}from"./component-meta-CJ1Aa4d6.js";import{o,t as s}from"./Button-B4fj5dfb.js";import{a as c,i as l,n as u,o as d}from"./usePanelState-KeKKGfLw.js";function f(){let e=d({floatable:!0,fixed:`right`,maximizable:!0,minimizable:!0,closeable:!0,defaultPlacement:`normal`}),t=u({x:9999,y:-20},320,40),n=l({floatable:!0});return p.jsxs(`div`,{className:`w-96 space-y-3 rounded-lg border border-neutral-200 p-4 dark:border-neutral-800`,children:[p.jsxs(`div`,{className:`space-y-1 text-sm text-neutral-700 dark:text-neutral-300`,children:[p.jsxs(`p`,{children:[`placement: `,e.placement]}),p.jsxs(`p`,{children:[`maximized: `,String(e.maximized)]}),p.jsxs(`p`,{children:[`minimized: `,String(e.minimized)]}),p.jsxs(`p`,{children:[`closed: `,String(e.closed)]}),p.jsxs(`p`,{children:[`hasAnyPanelFlag: `,String(n)]}),p.jsxs(`p`,{children:[`clamped sample: (`,t.x,`, `,t.y,`)`]})]}),p.jsxs(`div`,{className:`flex flex-wrap gap-2`,children:[p.jsx(s,{size:`xs`,onClick:e.toggleFloat,children:`Toggle Float`}),p.jsx(s,{size:`xs`,priority:`secondary`,onClick:()=>e.dock(`right`),children:`Toggle Right`}),p.jsx(s,{size:`xs`,priority:`secondary`,onClick:e.toggleMaximize,children:`Toggle Maximize`}),p.jsx(s,{size:`xs`,priority:`tertiary`,onClick:e.toggleMinimize,children:`Toggle Minimize`}),p.jsx(s,{size:`xs`,priority:`danger`,onClick:e.close,children:`Close`}),p.jsx(s,{size:`xs`,priority:`ghost`,onClick:e.restore,children:`Restore`})]})]})}var p,m,h,g,_,v,y;function b(){return(b=e((()=>{t(),i(),o(),c(),p=r(),n(),{expect:m,userEvent:h,within:g}=__STORYBOOK_MODULE_TEST__,_={title:`Hooks/usePanelState`,component:f,parameters:{status:a.status.usePanelState,layout:`centered`}},v={play:async({canvasElement:e})=>{let t=g(e);await m(t.getByText(`placement: normal`)).toBeVisible(),await h.click(t.getByRole(`button`,{name:`Toggle Float`})),await m(t.getByText(`placement: floating`)).toBeVisible(),await h.click(t.getByRole(`button`,{name:`Toggle Maximize`})),await m(t.getByText(`maximized: true`)).toBeVisible(),await h.click(t.getByRole(`button`,{name:`Close`})),await m(t.getByText(`closed: true`)).toBeVisible(),await h.click(t.getByRole(`button`,{name:`Restore`})),await m(t.getByText(`closed: false`)).toBeVisible()}},y=[`Default`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText("placement: normal")).toBeVisible();
        await userEvent.click(canvas.getByRole("button", { name: "Toggle Float" }));
        await expect(canvas.getByText("placement: floating")).toBeVisible();

        await userEvent.click(canvas.getByRole("button", { name: "Toggle Maximize" }));
        await expect(canvas.getByText("maximized: true")).toBeVisible();

        await userEvent.click(canvas.getByRole("button", { name: "Close" }));
        await expect(canvas.getByText("closed: true")).toBeVisible();

        await userEvent.click(canvas.getByRole("button", { name: "Restore" }));
        await expect(canvas.getByText("closed: false")).toBeVisible();
    },
}`,...v.parameters?.docs?.source}}}})))()}b();export{v as Default,y as __namedExportsOrder,_ as default};