import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{N as r,P as e}from"./iframe-CZsiiij6.js";import{t}from"./jsx-runtime-CKGfaFLx.js";import{n as l,t as c}from"./component-meta-4TWt4MV7.js";import{o,t as s}from"./Button-CH8r3Glx.js";import{a,i,n as u,o as d}from"./usePanelState-EX0i24pN.js";function f(){let n=d({floatable:!0,fixed:`right`,maximizable:!0,minimizable:!0,closeable:!0,defaultPlacement:`normal`}),r=u({x:9999,y:-20},320,40),e=i({floatable:!0});return p.jsxs(`div`,{className:`w-96 space-y-3 rounded-lg border border-neutral-200 p-4 dark:border-neutral-800`,children:[p.jsxs(`div`,{className:`space-y-1 text-sm text-neutral-700 dark:text-neutral-300`,children:[p.jsxs(`p`,{children:[`placement: `,n.placement]}),p.jsxs(`p`,{children:[`maximized: `,String(n.maximized)]}),p.jsxs(`p`,{children:[`minimized: `,String(n.minimized)]}),p.jsxs(`p`,{children:[`closed: `,String(n.closed)]}),p.jsxs(`p`,{children:[`hasAnyPanelFlag: `,String(e)]}),p.jsxs(`p`,{children:[`clamped sample: (`,r.x,`, `,r.y,`)`]})]}),p.jsxs(`div`,{className:`flex flex-wrap gap-2`,children:[p.jsx(s,{size:`xs`,onClick:n.toggleFloat,children:`Toggle Float`}),p.jsx(s,{size:`xs`,priority:`secondary`,onClick:()=>n.dock(`right`),children:`Toggle Right`}),p.jsx(s,{size:`xs`,priority:`secondary`,onClick:n.toggleMaximize,children:`Toggle Maximize`}),p.jsx(s,{size:`xs`,priority:`tertiary`,onClick:n.toggleMinimize,children:`Toggle Minimize`}),p.jsx(s,{size:`xs`,priority:`danger`,onClick:n.close,children:`Close`}),p.jsx(s,{size:`xs`,priority:`ghost`,onClick:n.restore,children:`Restore`})]})]})}var p,m,h,g,_,v,y;function b(){return(b=n((()=>{r(),l(),o(),a(),p=t(),e(),{expect:m,userEvent:h,within:g}=__STORYBOOK_MODULE_TEST__,_={title:`Hooks/usePanelState`,component:f,parameters:{status:c.status.usePanelState,layout:`centered`}},v={play:async({canvasElement:n})=>{let r=g(n);await m(r.getByText(`placement: normal`)).toBeVisible(),await h.click(r.getByRole(`button`,{name:`Toggle Float`})),await m(r.getByText(`placement: floating`)).toBeVisible(),await h.click(r.getByRole(`button`,{name:`Toggle Maximize`})),await m(r.getByText(`maximized: true`)).toBeVisible(),await h.click(r.getByRole(`button`,{name:`Close`})),await m(r.getByText(`closed: true`)).toBeVisible(),await h.click(r.getByRole(`button`,{name:`Restore`})),await m(r.getByText(`closed: false`)).toBeVisible()}},y=[`Default`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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