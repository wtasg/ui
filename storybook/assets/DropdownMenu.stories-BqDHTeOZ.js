import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,P as n}from"./iframe-Dpyg3pUJ.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,t as a}from"./component-meta-CJ1Aa4d6.js";import{o,t as s}from"./Button-B4fj5dfb.js";import{a as c,c as l,d as u,f as d,g as f,h as p,i as m,l as h,m as g,n as _,o as v,p as y,r as b,s as x,t as S,u as C}from"./DropdownMenu-Cek1_R8_.js";var w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{t(),i(),o(),f(),w=r(),n(),{expect:T,screen:E,userEvent:D,waitFor:O,within:k}=__STORYBOOK_MODULE_TEST__,A={title:`Components/Dropdown menu`,component:S,subcomponents:{DropdownMenuTrigger:p,DropdownMenuContent:b,DropdownMenuItem:c,DropdownMenuCheckboxItem:_,DropdownMenuRadioItem:h,DropdownMenuLabel:v,DropdownMenuSeparator:C,DropdownMenuShortcut:u,DropdownMenuGroup:m,DropdownMenuPortal:x,DropdownMenuSub:d,DropdownMenuSubContent:y,DropdownMenuSubTrigger:g,DropdownMenuRadioGroup:l},parameters:{status:a.status.DropdownMenu,layout:`centered`}},j={render:()=>w.jsxs(S,{children:[w.jsx(p,{asChild:!0,children:w.jsx(s,{priority:`tertiary`,children:`Open menu`})}),w.jsxs(b,{align:`start`,className:`w-56`,children:[w.jsx(v,{children:`My account`}),w.jsx(C,{}),w.jsxs(m,{children:[w.jsxs(c,{children:[`Profile`,w.jsx(u,{children:`⇧⌘P`})]}),w.jsxs(c,{children:[`Billing`,w.jsx(u,{children:`⌘B`})]}),w.jsxs(c,{children:[`Settings`,w.jsx(u,{children:`⌘S`})]})]}),w.jsx(C,{}),w.jsxs(d,{children:[w.jsx(g,{children:`Invite users`}),w.jsxs(y,{children:[w.jsx(c,{children:`Email invite`}),w.jsx(c,{children:`Copy link`})]})]}),w.jsx(C,{}),w.jsx(c,{disabled:!0,children:`API access`})]})]})},M={render:()=>w.jsxs(S,{children:[w.jsx(p,{asChild:!0,children:w.jsx(s,{priority:`tertiary`,children:`Open menu`})}),w.jsxs(b,{align:`start`,className:`w-56`,children:[w.jsx(v,{children:`My account`}),w.jsx(C,{}),w.jsx(c,{children:`Profile`}),w.jsx(c,{children:`Billing`})]})]}),play:async({canvasElement:e})=>{let t=k(e);await D.click(t.getByRole(`button`,{name:`Open menu`})),await O(()=>T(E.getByRole(`menu`)).toBeVisible()),await O(()=>T(E.getByRole(`menuitem`,{name:`Profile`})).toBeVisible()),await D.keyboard(`{Escape}`),await O(()=>T(E.queryByRole(`menu`)).not.toBeInTheDocument())}},N={render:()=>w.jsxs(S,{defaultOpen:!0,children:[w.jsx(p,{asChild:!0,children:w.jsx(s,{priority:`tertiary`,children:`View options`})}),w.jsxs(b,{className:`w-56`,children:[w.jsx(v,{children:`Display`}),w.jsx(_,{checked:!0,children:`Show sidebar`}),w.jsx(_,{children:`Show status bar`}),w.jsx(C,{}),w.jsx(v,{children:`Density`}),w.jsxs(l,{value:`comfortable`,children:[w.jsx(h,{value:`compact`,children:`Compact`}),w.jsx(h,{value:`comfortable`,children:`Comfortable`}),w.jsx(h,{value:`spacious`,children:`Spacious`})]})]})]})},P=[`Default`,`Interactive`,`SelectionControls`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
}`,...N.parameters?.docs?.source}}}})))()}F();export{j as Default,M as Interactive,N as SelectionControls,P as __namedExportsOrder,A as default};