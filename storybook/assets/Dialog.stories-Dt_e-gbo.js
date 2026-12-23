import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,P as n}from"./iframe-Dpyg3pUJ.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,t as a}from"./component-meta-CJ1Aa4d6.js";import{o,t as s}from"./Button-B4fj5dfb.js";import{a as c,c as l,d as u,i as d,l as f,n as p,o as m,r as h,s as g,t as _,u as v}from"./Dialog-Bc1rxvAx.js";var y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{t(),i(),o(),u(),y=r(),n(),{expect:b,screen:x,userEvent:S,waitFor:C,within:w}=__STORYBOOK_MODULE_TEST__,T={title:`Components/Dialog`,component:_,subcomponents:{DialogPortal:l,DialogOverlay:g,DialogClose:p,DialogTrigger:v,DialogContent:h,DialogHeader:m,DialogFooter:c,DialogTitle:f,DialogDescription:d},parameters:{status:a.status.Dialog,layout:`centered`}},E={render:()=>y.jsxs(_,{children:[y.jsx(v,{asChild:!0,children:y.jsx(s,{children:`Open dialog`})}),y.jsxs(h,{children:[y.jsxs(m,{children:[y.jsx(f,{children:`Invite teammates`}),y.jsx(d,{children:`Share this workspace with people who need access to the project.`})]}),y.jsx(`div`,{className:`space-y-3 text-sm text-neutral-600`,children:y.jsx(`p`,{children:`Invited teammates can view builds, docs, and component previews.`})}),y.jsxs(c,{children:[y.jsx(p,{asChild:!0,children:y.jsx(s,{priority:`tertiary`,children:`Cancel`})}),y.jsx(s,{children:`Send invite`})]})]})]})},D={render:()=>y.jsxs(_,{children:[y.jsx(v,{asChild:!0,children:y.jsx(s,{children:`Open dialog`})}),y.jsxs(h,{children:[y.jsxs(m,{children:[y.jsx(f,{children:`Invite teammates`}),y.jsx(d,{children:`Share this workspace with people who need access to the project.`})]}),y.jsxs(c,{children:[y.jsx(p,{asChild:!0,children:y.jsx(s,{priority:`tertiary`,children:`Cancel`})}),y.jsx(s,{children:`Send invite`})]})]})]}),play:async({canvasElement:e})=>{let t=w(e);await S.click(t.getByRole(`button`,{name:`Open dialog`})),await C(()=>b(x.getByRole(`dialog`)).toBeVisible()),await C(()=>b(x.getByRole(`heading`,{name:`Invite teammates`})).toBeVisible()),await S.click(x.getByRole(`button`,{name:`Cancel`})),await C(()=>b(x.queryByRole(`dialog`)).not.toBeInTheDocument())}},O={render:()=>y.jsx(_,{open:!0,children:y.jsxs(h,{children:[y.jsxs(m,{children:[y.jsx(f,{children:`Delete project`}),y.jsx(d,{children:`This action cannot be undone. All project data will be permanently removed.`})]}),y.jsxs(c,{children:[y.jsx(p,{asChild:!0,children:y.jsx(s,{priority:`tertiary`,children:`Cancel`})}),y.jsx(s,{priority:`danger`,children:`Delete project`})]})]})})},k=[`Default`,`Interactive`,`Open`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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