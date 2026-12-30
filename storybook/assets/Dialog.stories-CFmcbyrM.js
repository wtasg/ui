import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{N as h,P as e}from"./iframe-CZsiiij6.js";import{t}from"./jsx-runtime-CKGfaFLx.js";import{n as v,t as f}from"./component-meta-4TWt4MV7.js";import{o,t as g}from"./Button-CH8r3Glx.js";import{a,c,d,i,l,n as p,o as m,r,s,t as _,u}from"./Dialog-DwBaWlV-.js";var y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=n((()=>{h(),v(),o(),d(),y=t(),e(),{expect:b,screen:x,userEvent:S,waitFor:C,within:w}=__STORYBOOK_MODULE_TEST__,T={title:`Components/Dialog`,component:_,subcomponents:{DialogPortal:c,DialogOverlay:s,DialogClose:p,DialogTrigger:u,DialogContent:r,DialogHeader:m,DialogFooter:a,DialogTitle:l,DialogDescription:i},parameters:{status:f.status.Dialog,layout:`centered`}},E={render:()=>y.jsxs(_,{children:[y.jsx(u,{asChild:!0,children:y.jsx(g,{children:`Open dialog`})}),y.jsxs(r,{children:[y.jsxs(m,{children:[y.jsx(l,{children:`Invite teammates`}),y.jsx(i,{children:`Share this workspace with people who need access to the project.`})]}),y.jsx(`div`,{className:`space-y-3 text-sm text-neutral-600`,children:y.jsx(`p`,{children:`Invited teammates can view builds, docs, and component previews.`})}),y.jsxs(a,{children:[y.jsx(p,{asChild:!0,children:y.jsx(g,{priority:`tertiary`,children:`Cancel`})}),y.jsx(g,{children:`Send invite`})]})]})]})},D={render:()=>y.jsxs(_,{children:[y.jsx(u,{asChild:!0,children:y.jsx(g,{children:`Open dialog`})}),y.jsxs(r,{children:[y.jsxs(m,{children:[y.jsx(l,{children:`Invite teammates`}),y.jsx(i,{children:`Share this workspace with people who need access to the project.`})]}),y.jsxs(a,{children:[y.jsx(p,{asChild:!0,children:y.jsx(g,{priority:`tertiary`,children:`Cancel`})}),y.jsx(g,{children:`Send invite`})]})]})]}),play:async({canvasElement:n})=>{let h=w(n);await S.click(h.getByRole(`button`,{name:`Open dialog`})),await C(()=>b(x.getByRole(`dialog`)).toBeVisible()),await C(()=>b(x.getByRole(`heading`,{name:`Invite teammates`})).toBeVisible()),await S.click(x.getByRole(`button`,{name:`Cancel`})),await C(()=>b(x.queryByRole(`dialog`)).not.toBeInTheDocument())}},O={render:()=>y.jsx(_,{open:!0,children:y.jsxs(r,{children:[y.jsxs(m,{children:[y.jsx(l,{children:`Delete project`}),y.jsx(i,{children:`This action cannot be undone. All project data will be permanently removed.`})]}),y.jsxs(a,{children:[y.jsx(p,{asChild:!0,children:y.jsx(g,{priority:`tertiary`,children:`Cancel`})}),y.jsx(g,{priority:`danger`,children:`Delete project`})]})]})})},k=[`Default`,`Interactive`,`Open`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
    render: () => (
        <Dialog>
            <DialogTrigger asChild>
                <Button>Open dialog</Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Invite teammates</DialogTitle>
                    <DialogDescription>
                        Share this workspace with people who need access to the project.
                    </DialogDescription>
                </DialogHeader>
                <div className="space-y-3 text-sm text-neutral-600">
                    <p>Invited teammates can view builds, docs, and component previews.</p>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button priority="tertiary">Cancel</Button>
                    </DialogClose>
                    <Button>Send invite</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    ),
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
    render: () => (
        <Dialog>
            <DialogTrigger asChild>
                <Button>Open dialog</Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Invite teammates</DialogTitle>
                    <DialogDescription>
                        Share this workspace with people who need access to the project.
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button priority="tertiary">Cancel</Button>
                    </DialogClose>
                    <Button>Send invite</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole("button", { name: "Open dialog" }));
        await waitFor(() => expect(screen.getByRole("dialog")).toBeVisible());
        await waitFor(() =>
            expect(screen.getByRole("heading", { name: "Invite teammates" })).toBeVisible(),
        );

        await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
        await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
    render: () => (
        <Dialog open>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Delete project</DialogTitle>
                    <DialogDescription>
                        This action cannot be undone. All project data will be permanently removed.
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button priority="tertiary">Cancel</Button>
                    </DialogClose>
                    <Button priority="danger">Delete project</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    ),
}`,...O.parameters?.docs?.source}}}})))()}A();export{E as Default,D as Interactive,O as Open,k as __namedExportsOrder,T as default};