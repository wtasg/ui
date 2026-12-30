import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-CKGfaFLx.js";import{n as e,t as o}from"./component-meta-4TWt4MV7.js";import{r,t as a}from"./Container-D9Ji71ln.js";import{i,n as s,r as c,t as l}from"./LayerFrame-OrQbrL8A.js";import{r as u,t as d}from"./PanelFrame-CD6-FvDQ.js";var f,p,m,h,g,_,v;function y(){return(y=n((()=>{e(),r(),i(),u(),f=t(),p={title:`Primitives/Container`,component:a,parameters:{status:o.status.Container,layout:`fullscreen`},argTypes:{size:{control:`select`,options:[`sm`,`md`,`lg`,`xl`,`2xl`,`full`]}}},m={args:{children:f.jsx(`div`,{className:`rounded-md border border-dashed border-neutral-400 bg-white p-6 text-center text-sm text-neutral-600`,children:`Container content`})}},h={render:()=>f.jsx(`div`,{className:`space-y-4 bg-neutral-100 py-8`,children:[`sm`,`md`,`lg`,`xl`,`2xl`,`full`].map(n=>f.jsx(a,{size:n,children:f.jsxs(`div`,{className:`rounded-md border border-dashed border-neutral-400 bg-white p-4 text-center text-sm text-neutral-600`,children:[`Container `,n]})},n))})},g={render:()=>f.jsx(a,{size:`md`,className:`py-8`,children:f.jsx(d,{title:`Container Panel`,floatable:!0,maximizable:!0,minimizable:!0,closeable:!0,children:f.jsx(`div`,{className:`p-6 text-sm text-neutral-600`,children:`Container wrapped in PanelFrame for float, dock, maximize, minimize, and close.`})})})},_={render:()=>f.jsx(a,{size:`md`,className:`py-8`,children:f.jsx(l,{title:`Layered Container`,className:`h-52`,children:f.jsxs(c,{children:[f.jsx(s,{layerId:`base`,label:`Base`,className:`bg-white p-6`,children:f.jsx(`p`,{className:`text-sm text-neutral-700`,children:`Base container layer inside an isolated z-index stack.`})}),f.jsx(s,{layerId:`overlay`,label:`Overlay`,className:`bg-neutral-50 p-6`,children:f.jsx(`p`,{className:`text-sm text-neutral-700`,children:`Second container layer cycled via Next, Previous, or the Drawer.`})})]})})})},v=[`Default`,`Sizes`,`WithPanel`,`WithLayers`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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