import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{N as d,P as e}from"./iframe-CZsiiij6.js";import{t}from"./jsx-runtime-CKGfaFLx.js";import{n as l,t as c}from"./component-meta-4TWt4MV7.js";import{o,t as s}from"./Button-CH8r3Glx.js";import{a,i,n as u,r,t as f}from"./Tooltip-CSlWLDB4.js";var p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=n((()=>{d(),l(),o(),a(),p=t(),e(),{expect:m,screen:h,userEvent:g,within:_}=__STORYBOOK_MODULE_TEST__,v={title:`Components/Tooltip`,component:f,subcomponents:{TooltipProvider:r,TooltipTrigger:i,TooltipContent:u},parameters:{status:c.status.Tooltip,layout:`centered`},decorators:[n=>p.jsx(r,{delayDuration:0,children:p.jsx(n,{})})]},y={render:()=>p.jsxs(f,{children:[p.jsx(i,{asChild:!0,children:p.jsx(s,{priority:`tertiary`,children:`Hover for details`})}),p.jsx(u,{children:`Saved changes sync automatically.`})]})},b={render:()=>p.jsxs(f,{children:[p.jsx(i,{asChild:!0,children:p.jsx(s,{priority:`tertiary`,children:`Hover for details`})}),p.jsx(u,{children:`Saved changes sync automatically.`})]}),play:async({canvasElement:n})=>{let d=_(n);await g.hover(d.getByRole(`button`,{name:`Hover for details`})),await m(await h.findByRole(`tooltip`)).toHaveTextContent(`Saved changes sync automatically.`)}},x={render:()=>p.jsx(`div`,{className:`flex items-center gap-4`,children:[`top`,`right`,`bottom`,`left`].map(n=>p.jsxs(f,{children:[p.jsx(i,{asChild:!0,children:p.jsx(s,{size:`sm`,priority:`tertiary`,children:n})}),p.jsxs(u,{side:n,children:[`Tooltip on `,n]})]},n))})},S={render:()=>p.jsxs(f,{children:[p.jsx(i,{asChild:!0,children:p.jsx(s,{children:`Keyboard shortcuts`})}),p.jsx(u,{className:`max-w-xs`,children:`Press Command + K to open the command palette, or Command + Shift + P to run a command directly.`})]})},C=[`Default`,`Interactive`,`Sides`,`WithLongContent`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
    render: () => (
        <Tooltip>
            <TooltipTrigger asChild>
                <Button priority="tertiary">Hover for details</Button>
            </TooltipTrigger>
            <TooltipContent>Saved changes sync automatically.</TooltipContent>
        </Tooltip>
    ),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
    render: () => (
        <Tooltip>
            <TooltipTrigger asChild>
                <Button priority="tertiary">Hover for details</Button>
            </TooltipTrigger>
            <TooltipContent>Saved changes sync automatically.</TooltipContent>
        </Tooltip>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.hover(canvas.getByRole("button", { name: "Hover for details" }));
        await expect(await screen.findByRole("tooltip")).toHaveTextContent(
            "Saved changes sync automatically.",
        );
    },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="flex items-center gap-4">
            {(["top", "right", "bottom", "left"] as const).map((side) => (
                <Tooltip key={side}>
                    <TooltipTrigger asChild>
                        <Button size="sm" priority="tertiary">
                            {side}
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent side={side}>Tooltip on {side}</TooltipContent>
                </Tooltip>
            ))}
        </div>
    ),
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
    render: () => (
        <Tooltip>
            <TooltipTrigger asChild>
                <Button>Keyboard shortcuts</Button>
            </TooltipTrigger>
            <TooltipContent className="max-w-xs">
                Press Command + K to open the command palette, or Command + Shift + P to run a
                command directly.
            </TooltipContent>
        </Tooltip>
    ),
}`,...S.parameters?.docs?.source}}}})))()}w();export{y as Default,b as Interactive,x as Sides,S as WithLongContent,C as __namedExportsOrder,v as default};