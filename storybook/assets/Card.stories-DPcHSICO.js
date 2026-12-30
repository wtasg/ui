import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-CKGfaFLx.js";import{n as e,t as d}from"./component-meta-4TWt4MV7.js";import{o,t as s}from"./Button-CH8r3Glx.js";import{a,c,i,n as l,o as u,r,t as f}from"./Card-Choc2Db8.js";import{r as p,t as m}from"./Badge-DbMXRxYv.js";import{i as h,n as g,r as _,t as v}from"./LayerFrame-OrQbrL8A.js";var y,b,x,S,C,w,T,E;function D(){return(D=n((()=>{e(),p(),o(),c(),h(),y=t(),b={title:`Primitives/Card`,component:f,subcomponents:{CardHeader:a,CardFooter:i,CardTitle:u,CardDescription:r,CardContent:l},parameters:{status:d.status.Card,layout:`centered`},args:{children:`Card content`},argTypes:{variant:{control:`select`,options:[`default`,`outlined`,`elevated`,`ghost`]},padding:{control:`select`,options:[`none`,`sm`,`default`,`lg`]}}},x={render:n=>y.jsxs(f,{...n,className:`w-80`,children:[y.jsxs(a,{children:[y.jsx(u,{children:`Project update`}),y.jsx(r,{children:`Your weekly summary is ready.`})]}),y.jsx(l,{className:`pt-4`,children:y.jsx(`p`,{className:`text-sm text-neutral-600`,children:`Review the latest changes and leave feedback for the team.`})}),y.jsxs(i,{className:`gap-2 pt-6`,children:[y.jsx(s,{size:`sm`,children:`Open`}),y.jsx(s,{size:`sm`,priority:`tertiary`,children:`Dismiss`})]})]})},S={render:()=>y.jsx(`div`,{className:`flex flex-wrap items-stretch gap-4`,children:[`default`,`outlined`,`elevated`,`ghost`].map(n=>y.jsxs(f,{variant:n,className:`w-56`,children:[y.jsxs(a,{children:[y.jsx(u,{className:`text-base capitalize`,children:n}),y.jsx(r,{children:`Card variant`})]}),y.jsx(l,{className:`pt-2`,children:y.jsx(m,{variant:`secondary`,children:n})})]},n))})},C={render:()=>y.jsx(`div`,{className:`flex flex-wrap gap-4`,children:[`none`,`sm`,`default`,`lg`].map(n=>y.jsxs(f,{padding:n,className:`w-48`,children:[y.jsx(u,{className:`text-base capitalize`,children:n}),y.jsx(r,{children:`Padding option`})]},n))})},w={render:()=>y.jsxs(f,{panel:{title:`Dockable Card`,floatable:!0,maximizable:!0,minimizable:!0,closeable:!0},className:`w-80 border-0 shadow-none`,children:[y.jsxs(a,{children:[y.jsx(u,{children:`Interactive Card`}),y.jsx(r,{children:`Controlled independently via the panel prop.`})]}),y.jsx(l,{className:`pt-4`,children:y.jsx(`p`,{className:`text-sm text-neutral-600 dark:text-neutral-300`,children:`Try floating, maximizing, minimizing, or closing this card.`})})]})},T={render:()=>y.jsx(v,{title:`Layered Card`,className:`h-56 w-80`,children:y.jsxs(_,{children:[y.jsxs(g,{layerId:`summary`,label:`Summary`,className:`bg-white p-4`,children:[y.jsxs(a,{className:`p-0`,children:[y.jsx(u,{children:`Summary`}),y.jsx(r,{children:`First card layer.`})]}),y.jsx(l,{className:`p-0 pt-3`,children:y.jsx(`p`,{className:`text-sm text-neutral-600`,children:`Use the centered Previous, Drawer, and Next buttons in the top bar.`})})]}),y.jsxs(g,{layerId:`activity`,label:`Activity`,className:`bg-neutral-50 p-4`,children:[y.jsxs(a,{className:`p-0`,children:[y.jsx(u,{children:`Activity`}),y.jsx(r,{children:`Second card layer.`})]}),y.jsx(l,{className:`p-0 pt-3`,children:y.jsx(`p`,{className:`text-sm text-neutral-600`,children:`Promoted above siblings via z-index when active.`})})]})]})})},E=[`Basic`,`Variants`,`Padding`,`WithPanelFlags`,`WithLayers`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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