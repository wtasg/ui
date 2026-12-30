import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{N as f,P as e}from"./iframe-CZsiiij6.js";import{t}from"./jsx-runtime-CKGfaFLx.js";import{n as p,t as d}from"./component-meta-4TWt4MV7.js";import{a,c,i,l,n as u,o,r,s,t as m}from"./NavigationMenu-BSas3eh3.js";var h,g,_,v,y,b,x,S,C,w;function T(){return(T=n((()=>{f(),p(),l(),h=t(),e(),{expect:g,screen:_,userEvent:v,waitFor:y}=__STORYBOOK_MODULE_TEST__,b={title:`Components/Navigation menu`,component:m,subcomponents:{NavigationMenuList:o,NavigationMenuItem:i,NavigationMenuContent:u,NavigationMenuTrigger:s,NavigationMenuLink:a,NavigationMenuIndicator:r,NavigationMenuViewport:c},parameters:{status:d.status.NavigationMenu,layout:`centered`}},x=`block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-neutral-100`,S={render:()=>h.jsx(m,{children:h.jsxs(o,{children:[h.jsxs(i,{children:[h.jsx(s,{children:`Products`}),h.jsx(u,{children:h.jsxs(`ul`,{className:`grid w-72 gap-1 p-2`,children:[h.jsx(`li`,{children:h.jsxs(a,{className:x,href:`/analytics`,children:[h.jsx(`div`,{className:`text-sm font-medium`,children:`Analytics`}),h.jsx(`p`,{className:`text-sm text-neutral-500`,children:`Understand product usage.`})]})}),h.jsx(`li`,{children:h.jsxs(a,{className:x,href:`/automation`,children:[h.jsx(`div`,{className:`text-sm font-medium`,children:`Automation`}),h.jsx(`p`,{className:`text-sm text-neutral-500`,children:`Remove repetitive work.`})]})})]})})]}),h.jsxs(i,{children:[h.jsx(s,{children:`Resources`}),h.jsx(u,{children:h.jsxs(`ul`,{className:`grid w-64 gap-1 p-2`,children:[h.jsx(`li`,{children:h.jsx(a,{className:x,href:`/docs`,children:`Documentation`})}),h.jsx(`li`,{children:h.jsx(a,{className:x,href:`/guides`,children:`Guides`})})]})})]}),h.jsx(i,{children:h.jsx(a,{className:`px-4 py-2 text-sm font-medium`,href:`/pricing`,children:`Pricing`})}),h.jsx(r,{})]})})},C={render:()=>h.jsx(m,{children:h.jsxs(o,{children:[h.jsxs(i,{children:[h.jsx(s,{children:`Products`}),h.jsx(u,{children:h.jsx(`ul`,{className:`grid w-72 gap-1 p-2`,children:h.jsx(`li`,{children:h.jsxs(a,{className:x,href:`/analytics`,children:[h.jsx(`div`,{className:`text-sm font-medium`,children:`Analytics`}),h.jsx(`p`,{className:`text-sm text-neutral-500`,children:`Understand product usage.`})]})})})})]}),h.jsxs(i,{children:[h.jsx(s,{children:`Resources`}),h.jsx(u,{children:h.jsx(`ul`,{className:`grid w-64 gap-1 p-2`,children:h.jsx(`li`,{children:h.jsx(a,{className:x,href:`/docs`,children:`Documentation`})})})})]})]})}),play:async()=>{await v.click(_.getByRole(`button`,{name:`Products`})),await y(()=>g(_.getByRole(`link`,{name:/Analytics/})).toBeVisible()),await v.hover(_.getByRole(`button`,{name:`Resources`})),await y(()=>g(_.getByRole(`link`,{name:/Documentation/})).toBeVisible())}},w=[`Default`,`Interactive`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
    render: () => (
        <NavigationMenu>
            <NavigationMenuList>
                <NavigationMenuItem>
                    <NavigationMenuTrigger>Products</NavigationMenuTrigger>
                    <NavigationMenuContent>
                        <ul className="grid w-72 gap-1 p-2">
                            <li>
                                <NavigationMenuLink className={linkClass} href="/analytics">
                                    <div className="text-sm font-medium">Analytics</div>
                                    <p className="text-sm text-neutral-500">
                                        Understand product usage.
                                    </p>
                                </NavigationMenuLink>
                            </li>
                            <li>
                                <NavigationMenuLink className={linkClass} href="/automation">
                                    <div className="text-sm font-medium">Automation</div>
                                    <p className="text-sm text-neutral-500">
                                        Remove repetitive work.
                                    </p>
                                </NavigationMenuLink>
                            </li>
                        </ul>
                    </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                    <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
                    <NavigationMenuContent>
                        <ul className="grid w-64 gap-1 p-2">
                            <li>
                                <NavigationMenuLink className={linkClass} href="/docs">
                                    Documentation
                                </NavigationMenuLink>
                            </li>
                            <li>
                                <NavigationMenuLink className={linkClass} href="/guides">
                                    Guides
                                </NavigationMenuLink>
                            </li>
                        </ul>
                    </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                    <NavigationMenuLink className="px-4 py-2 text-sm font-medium" href="/pricing">
                        Pricing
                    </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuIndicator />
            </NavigationMenuList>
        </NavigationMenu>
    ),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
    render: () => (
        <NavigationMenu>
            <NavigationMenuList>
                <NavigationMenuItem>
                    <NavigationMenuTrigger>Products</NavigationMenuTrigger>
                    <NavigationMenuContent>
                        <ul className="grid w-72 gap-1 p-2">
                            <li>
                                <NavigationMenuLink className={linkClass} href="/analytics">
                                    <div className="text-sm font-medium">Analytics</div>
                                    <p className="text-sm text-neutral-500">
                                        Understand product usage.
                                    </p>
                                </NavigationMenuLink>
                            </li>
                        </ul>
                    </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                    <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
                    <NavigationMenuContent>
                        <ul className="grid w-64 gap-1 p-2">
                            <li>
                                <NavigationMenuLink className={linkClass} href="/docs">
                                    Documentation
                                </NavigationMenuLink>
                            </li>
                        </ul>
                    </NavigationMenuContent>
                </NavigationMenuItem>
            </NavigationMenuList>
        </NavigationMenu>
    ),
    play: async () => {
        await userEvent.click(screen.getByRole("button", { name: "Products" }));
        await waitFor(() => expect(screen.getByRole("link", { name: /Analytics/ })).toBeVisible());

        await userEvent.hover(screen.getByRole("button", { name: "Resources" }));
        await waitFor(() =>
            expect(screen.getByRole("link", { name: /Documentation/ })).toBeVisible(),
        );
    },
}`,...C.parameters?.docs?.source}}}})))()}T();export{S as Default,C as Interactive,w as __namedExportsOrder,b as default};