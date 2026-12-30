import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{N,P}from"./iframe-CZsiiij6.js";import{t}from"./jsx-runtime-CKGfaFLx.js";import{n as C,t as y}from"./component-meta-4TWt4MV7.js";import{o,t as x}from"./Button-CH8r3Glx.js";import{a,c,d,f,g,h,i,l,m,n as _,o as v,p,r,s,t as S,u}from"./DropdownMenu-DNlm6kQo.js";var w,T,E,D,O,k,A,j,M,b,e;function F(){return(F=n((()=>{N(),C(),o(),g(),w=t(),P(),{expect:T,screen:E,userEvent:D,waitFor:O,within:k}=__STORYBOOK_MODULE_TEST__,A={title:`Components/Dropdown menu`,component:S,subcomponents:{DropdownMenuTrigger:h,DropdownMenuContent:r,DropdownMenuItem:a,DropdownMenuCheckboxItem:_,DropdownMenuRadioItem:l,DropdownMenuLabel:v,DropdownMenuSeparator:u,DropdownMenuShortcut:d,DropdownMenuGroup:i,DropdownMenuPortal:s,DropdownMenuSub:f,DropdownMenuSubContent:p,DropdownMenuSubTrigger:m,DropdownMenuRadioGroup:c},parameters:{status:y.status.DropdownMenu,layout:`centered`}},j={render:()=>w.jsxs(S,{children:[w.jsx(h,{asChild:!0,children:w.jsx(x,{priority:`tertiary`,children:`Open menu`})}),w.jsxs(r,{align:`start`,className:`w-56`,children:[w.jsx(v,{children:`My account`}),w.jsx(u,{}),w.jsxs(i,{children:[w.jsxs(a,{children:[`Profile`,w.jsx(d,{children:`⇧⌘P`})]}),w.jsxs(a,{children:[`Billing`,w.jsx(d,{children:`⌘B`})]}),w.jsxs(a,{children:[`Settings`,w.jsx(d,{children:`⌘S`})]})]}),w.jsx(u,{}),w.jsxs(f,{children:[w.jsx(m,{children:`Invite users`}),w.jsxs(p,{children:[w.jsx(a,{children:`Email invite`}),w.jsx(a,{children:`Copy link`})]})]}),w.jsx(u,{}),w.jsx(a,{disabled:!0,children:`API access`})]})]})},M={render:()=>w.jsxs(S,{children:[w.jsx(h,{asChild:!0,children:w.jsx(x,{priority:`tertiary`,children:`Open menu`})}),w.jsxs(r,{align:`start`,className:`w-56`,children:[w.jsx(v,{children:`My account`}),w.jsx(u,{}),w.jsx(a,{children:`Profile`}),w.jsx(a,{children:`Billing`})]})]}),play:async({canvasElement:n})=>{let N=k(n);await D.click(N.getByRole(`button`,{name:`Open menu`})),await O(()=>T(E.getByRole(`menu`)).toBeVisible()),await O(()=>T(E.getByRole(`menuitem`,{name:`Profile`})).toBeVisible()),await D.keyboard(`{Escape}`),await O(()=>T(E.queryByRole(`menu`)).not.toBeInTheDocument())}},b={render:()=>w.jsxs(S,{defaultOpen:!0,children:[w.jsx(h,{asChild:!0,children:w.jsx(x,{priority:`tertiary`,children:`View options`})}),w.jsxs(r,{className:`w-56`,children:[w.jsx(v,{children:`Display`}),w.jsx(_,{checked:!0,children:`Show sidebar`}),w.jsx(_,{children:`Show status bar`}),w.jsx(u,{}),w.jsx(v,{children:`Density`}),w.jsxs(c,{value:`comfortable`,children:[w.jsx(l,{value:`compact`,children:`Compact`}),w.jsx(l,{value:`comfortable`,children:`Comfortable`}),w.jsx(l,{value:`spacious`,children:`Spacious`})]})]})]})},e=[`Default`,`Interactive`,`SelectionControls`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
    render: () => (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button priority="tertiary">Open menu</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
                <DropdownMenuLabel>My account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                    <DropdownMenuItem>
                        Profile
                        <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                        Billing
                        <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                        Settings
                        <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
                    </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuSub>
                    <DropdownMenuSubTrigger>Invite users</DropdownMenuSubTrigger>
                    <DropdownMenuSubContent>
                        <DropdownMenuItem>Email invite</DropdownMenuItem>
                        <DropdownMenuItem>Copy link</DropdownMenuItem>
                    </DropdownMenuSubContent>
                </DropdownMenuSub>
                <DropdownMenuSeparator />
                <DropdownMenuItem disabled>API access</DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    ),
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
    render: () => (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button priority="tertiary">Open menu</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
                <DropdownMenuLabel>My account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>Billing</DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole("button", { name: "Open menu" }));
        await waitFor(() => expect(screen.getByRole("menu")).toBeVisible());
        await waitFor(() =>
            expect(screen.getByRole("menuitem", { name: "Profile" })).toBeVisible(),
        );

        await userEvent.keyboard("{Escape}");
        await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());
    },
}`,...M.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
    render: () => (
        <DropdownMenu defaultOpen>
            <DropdownMenuTrigger asChild>
                <Button priority="tertiary">View options</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
                <DropdownMenuLabel>Display</DropdownMenuLabel>
                <DropdownMenuCheckboxItem checked>Show sidebar</DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem>Show status bar</DropdownMenuCheckboxItem>
                <DropdownMenuSeparator />
                <DropdownMenuLabel>Density</DropdownMenuLabel>
                <DropdownMenuRadioGroup value="comfortable">
                    <DropdownMenuRadioItem value="compact">Compact</DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="comfortable">Comfortable</DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="spacious">Spacious</DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    ),
}`,...b.parameters?.docs?.source}}}})))()}F();export{j as Default,M as Interactive,b as SelectionControls,e as __namedExportsOrder,A as default};