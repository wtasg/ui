import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{n,t as r}from"./component-meta-CJ1Aa4d6.js";import{o as i,t as a}from"./Button-B4fj5dfb.js";import{i as o,n as s,r as c,t as l}from"./LayerFrame-COyyjAU0.js";import{a as u,c as d,i as f,n as p,o as m,r as h,t as g}from"./Card-Cb8UoVeK.js";import{r as _,t as v}from"./Badge-BuGYEnz7.js";var y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{n(),_(),i(),d(),o(),y=t(),b={title:`Primitives/Card`,component:g,subcomponents:{CardHeader:u,CardFooter:f,CardTitle:m,CardDescription:h,CardContent:p},parameters:{status:r.status.Card,layout:`centered`},args:{children:`Card content`},argTypes:{variant:{control:`select`,options:[`default`,`outlined`,`elevated`,`ghost`]},padding:{control:`select`,options:[`none`,`sm`,`default`,`lg`]}}},x={render:e=>y.jsxs(g,{...e,className:`w-80`,children:[y.jsxs(u,{children:[y.jsx(m,{children:`Project update`}),y.jsx(h,{children:`Your weekly summary is ready.`})]}),y.jsx(p,{className:`pt-4`,children:y.jsx(`p`,{className:`text-sm text-neutral-600`,children:`Review the latest changes and leave feedback for the team.`})}),y.jsxs(f,{className:`gap-2 pt-6`,children:[y.jsx(a,{size:`sm`,children:`Open`}),y.jsx(a,{size:`sm`,priority:`tertiary`,children:`Dismiss`})]})]})},S={render:()=>y.jsx(`div`,{className:`flex flex-wrap items-stretch gap-4`,children:[`default`,`outlined`,`elevated`,`ghost`].map(e=>y.jsxs(g,{variant:e,className:`w-56`,children:[y.jsxs(u,{children:[y.jsx(m,{className:`text-base capitalize`,children:e}),y.jsx(h,{children:`Card variant`})]}),y.jsx(p,{className:`pt-2`,children:y.jsx(v,{variant:`secondary`,children:e})})]},e))})},C={render:()=>y.jsx(`div`,{className:`flex flex-wrap gap-4`,children:[`none`,`sm`,`default`,`lg`].map(e=>y.jsxs(g,{padding:e,className:`w-48`,children:[y.jsx(m,{className:`text-base capitalize`,children:e}),y.jsx(h,{children:`Padding option`})]},e))})},w={render:()=>y.jsxs(g,{panel:{title:`Dockable Card`,floatable:!0,maximizable:!0,minimizable:!0,closeable:!0},className:`w-80 border-0 shadow-none`,children:[y.jsxs(u,{children:[y.jsx(m,{children:`Interactive Card`}),y.jsx(h,{children:`Controlled independently via the panel prop.`})]}),y.jsx(p,{className:`pt-4`,children:y.jsx(`p`,{className:`text-sm text-neutral-600 dark:text-neutral-300`,children:`Try floating, maximizing, minimizing, or closing this card.`})})]})},T={render:()=>y.jsx(l,{title:`Layered Card`,className:`h-56 w-80`,children:y.jsxs(c,{children:[y.jsxs(s,{layerId:`summary`,label:`Summary`,className:`bg-white p-4`,children:[y.jsxs(u,{className:`p-0`,children:[y.jsx(m,{children:`Summary`}),y.jsx(h,{children:`First card layer.`})]}),y.jsx(p,{className:`p-0 pt-3`,children:y.jsx(`p`,{className:`text-sm text-neutral-600`,children:`Use the centered Previous, Drawer, and Next buttons in the top bar.`})})]}),y.jsxs(s,{layerId:`activity`,label:`Activity`,className:`bg-neutral-50 p-4`,children:[y.jsxs(u,{className:`p-0`,children:[y.jsx(m,{children:`Activity`}),y.jsx(h,{children:`Second card layer.`})]}),y.jsx(p,{className:`p-0 pt-3`,children:y.jsx(`p`,{className:`text-sm text-neutral-600`,children:`Promoted above siblings via z-index when active.`})})]})]})})},E=[`Basic`,`Variants`,`Padding`,`WithPanelFlags`,`WithLayers`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
    render: () => (
        <Card
            panel={{
                title: "Dockable Card",
                floatable: true,
                maximizable: true,
                minimizable: true,
                closeable: true,
            }}
            className="w-80 border-0 shadow-none"
        >
            <CardHeader>
                <CardTitle>Interactive Card</CardTitle>
                <CardDescription>Controlled independently via the panel prop.</CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
                <p className="text-sm text-neutral-600 dark:text-neutral-300">
                    Try floating, maximizing, minimizing, or closing this card.
                </p>
            </CardContent>
        </Card>
    ),
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
    render: () => (
        <LayerFrame title="Layered Card" className="h-56 w-80">
            <LayerStack>
                <LayerItem layerId="summary" label="Summary" className="bg-white p-4">
                    <CardHeader className="p-0">
                        <CardTitle>Summary</CardTitle>
                        <CardDescription>First card layer.</CardDescription>
                    </CardHeader>
                    <CardContent className="p-0 pt-3">
                        <p className="text-sm text-neutral-600">
                            Use the centered Previous, Drawer, and Next buttons in the top bar.
                        </p>
                    </CardContent>
                </LayerItem>
                <LayerItem layerId="activity" label="Activity" className="bg-neutral-50 p-4">
                    <CardHeader className="p-0">
                        <CardTitle>Activity</CardTitle>
                        <CardDescription>Second card layer.</CardDescription>
                    </CardHeader>
                    <CardContent className="p-0 pt-3">
                        <p className="text-sm text-neutral-600">
                            Promoted above siblings via z-index when active.
                        </p>
                    </CardContent>
                </LayerItem>
            </LayerStack>
        </LayerFrame>
    ),
}`,...T.parameters?.docs?.source}}}})))()}D();export{x as Basic,C as Padding,S as Variants,T as WithLayers,w as WithPanelFlags,E as __namedExportsOrder,b as default};