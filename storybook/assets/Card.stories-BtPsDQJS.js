import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{n,t as r}from"./component-meta-D0dPLEYe.js";import{o as i,t as a}from"./Button-Bpbrl9vi.js";import{a as o,c as s,i as c,n as l,o as u,r as d,t as f}from"./Card-Cz4TWXKg.js";import{r as p,t as m}from"./Badge-B5Sr2Q2B.js";var h,g,_,v,y,b;function x(){return(x=e((()=>{n(),p(),i(),s(),h=t(),g={title:`Primitives/Card`,component:f,subcomponents:{CardHeader:o,CardFooter:c,CardTitle:u,CardDescription:d,CardContent:l},parameters:{status:r.status.Card,layout:`centered`},args:{children:`Card content`},argTypes:{variant:{control:`select`,options:[`default`,`outlined`,`elevated`,`ghost`]},padding:{control:`select`,options:[`none`,`sm`,`default`,`lg`]}}},_={render:e=>(0,h.jsxs)(f,{...e,className:`w-80`,children:[(0,h.jsxs)(o,{children:[(0,h.jsx)(u,{children:`Project update`}),(0,h.jsx)(d,{children:`Your weekly summary is ready.`})]}),(0,h.jsx)(l,{className:`pt-4`,children:(0,h.jsx)(`p`,{className:`text-sm text-neutral-600`,children:`Review the latest changes and leave feedback for the team.`})}),(0,h.jsxs)(c,{className:`gap-2 pt-6`,children:[(0,h.jsx)(a,{size:`sm`,children:`Open`}),(0,h.jsx)(a,{size:`sm`,priority:`tertiary`,children:`Dismiss`})]})]})},v={render:()=>(0,h.jsx)(`div`,{className:`flex flex-wrap items-stretch gap-4`,children:[`default`,`outlined`,`elevated`,`ghost`].map(e=>(0,h.jsxs)(f,{variant:e,className:`w-56`,children:[(0,h.jsxs)(o,{children:[(0,h.jsx)(u,{className:`text-base capitalize`,children:e}),(0,h.jsx)(d,{children:`Card variant`})]}),(0,h.jsx)(l,{className:`pt-2`,children:(0,h.jsx)(m,{variant:`secondary`,children:e})})]},e))})},y={render:()=>(0,h.jsx)(`div`,{className:`flex flex-wrap gap-4`,children:[`none`,`sm`,`default`,`lg`].map(e=>(0,h.jsxs)(f,{padding:e,className:`w-48`,children:[(0,h.jsx)(u,{className:`text-base capitalize`,children:e}),(0,h.jsx)(d,{children:`Padding option`})]},e))})},b=[`Basic`,`Variants`,`Padding`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    render: (args) => (
        <Card {...args} className="w-80">
            <CardHeader>
                <CardTitle>Project update</CardTitle>
                <CardDescription>Your weekly summary is ready.</CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
                <p className="text-sm text-neutral-600">
                    Review the latest changes and leave feedback for the team.
                </p>
            </CardContent>
            <CardFooter className="gap-2 pt-6">
                <Button size="sm">Open</Button>
                <Button size="sm" priority="tertiary">
                    Dismiss
                </Button>
            </CardFooter>
        </Card>
    ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="flex flex-wrap items-stretch gap-4">
            {(["default", "outlined", "elevated", "ghost"] as const).map((variant) => (
                <Card key={variant} variant={variant} className="w-56">
                    <CardHeader>
                        <CardTitle className="text-base capitalize">{variant}</CardTitle>
                        <CardDescription>Card variant</CardDescription>
                    </CardHeader>
                    <CardContent className="pt-2">
                        <Badge variant="secondary">{variant}</Badge>
                    </CardContent>
                </Card>
            ))}
        </div>
    ),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="flex flex-wrap gap-4">
            {(["none", "sm", "default", "lg"] as const).map((padding) => (
                <Card key={padding} padding={padding} className="w-48">
                    <CardTitle className="text-base capitalize">{padding}</CardTitle>
                    <CardDescription>Padding option</CardDescription>
                </Card>
            ))}
        </div>
    ),
}`,...y.parameters?.docs?.source}}}})))()}x();export{_ as Basic,y as Padding,v as Variants,b as __namedExportsOrder,g as default};