import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{n,t as r}from"./component-meta-CJ1Aa4d6.js";import{n as i,t as a}from"./PanelFrame-xPLl2Qp0.js";import{i as o,n as s,r as c,t as l}from"./LayerFrame-COyyjAU0.js";import{r as u,t as d}from"./Container-CK5iypN2.js";var f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),u(),o(),i(),f=t(),p={title:`Primitives/Container`,component:d,parameters:{status:r.status.Container,layout:`fullscreen`},argTypes:{size:{control:`select`,options:[`sm`,`md`,`lg`,`xl`,`2xl`,`full`]}}},m={args:{children:f.jsx(`div`,{className:`rounded-md border border-dashed border-neutral-400 bg-white p-6 text-center text-sm text-neutral-600`,children:`Container content`})}},h={render:()=>f.jsx(`div`,{className:`space-y-4 bg-neutral-100 py-8`,children:[`sm`,`md`,`lg`,`xl`,`2xl`,`full`].map(e=>f.jsx(d,{size:e,children:f.jsxs(`div`,{className:`rounded-md border border-dashed border-neutral-400 bg-white p-4 text-center text-sm text-neutral-600`,children:[`Container `,e]})},e))})},g={render:()=>f.jsx(d,{size:`md`,className:`py-8`,children:f.jsx(a,{title:`Container Panel`,floatable:!0,maximizable:!0,minimizable:!0,closeable:!0,children:f.jsx(`div`,{className:`p-6 text-sm text-neutral-600`,children:`Container wrapped in PanelFrame for float, dock, maximize, minimize, and close.`})})})},_={render:()=>f.jsx(d,{size:`md`,className:`py-8`,children:f.jsx(l,{title:`Layered Container`,className:`h-52`,children:f.jsxs(c,{children:[f.jsx(s,{layerId:`base`,label:`Base`,className:`bg-white p-6`,children:f.jsx(`p`,{className:`text-sm text-neutral-700`,children:`Base container layer inside an isolated z-index stack.`})}),f.jsx(s,{layerId:`overlay`,label:`Overlay`,className:`bg-neutral-50 p-6`,children:f.jsx(`p`,{className:`text-sm text-neutral-700`,children:`Second container layer cycled via Next, Previous, or the Drawer.`})})]})})})},v=[`Default`,`Sizes`,`WithPanel`,`WithLayers`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    args: {
        children: (
            <div className="rounded-md border border-dashed border-neutral-400 bg-white p-6 text-center text-sm text-neutral-600">
                Container content
            </div>
        ),
    },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="space-y-4 bg-neutral-100 py-8">
            {(["sm", "md", "lg", "xl", "2xl", "full"] as const).map((size) => (
                <Container key={size} size={size}>
                    <div className="rounded-md border border-dashed border-neutral-400 bg-white p-4 text-center text-sm text-neutral-600">
                        Container {size}
                    </div>
                </Container>
            ))}
        </div>
    ),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    render: () => (
        <Container size="md" className="py-8">
            <PanelFrame title="Container Panel" floatable maximizable minimizable closeable>
                <div className="p-6 text-sm text-neutral-600">
                    Container wrapped in PanelFrame for float, dock, maximize, minimize, and close.
                </div>
            </PanelFrame>
        </Container>
    ),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    render: () => (
        <Container size="md" className="py-8">
            <LayerFrame title="Layered Container" className="h-52">
                <LayerStack>
                    <LayerItem layerId="base" label="Base" className="bg-white p-6">
                        <p className="text-sm text-neutral-700">
                            Base container layer inside an isolated z-index stack.
                        </p>
                    </LayerItem>
                    <LayerItem layerId="overlay" label="Overlay" className="bg-neutral-50 p-6">
                        <p className="text-sm text-neutral-700">
                            Second container layer cycled via Next, Previous, or the Drawer.
                        </p>
                    </LayerItem>
                </LayerStack>
            </LayerFrame>
        </Container>
    ),
}`,..._.parameters?.docs?.source}}}})))()}y();export{m as Default,h as Sizes,_ as WithLayers,g as WithPanel,v as __namedExportsOrder,p as default};