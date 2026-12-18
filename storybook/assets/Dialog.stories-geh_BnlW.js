import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{M as n,N as r,P as i}from"./iframe-OvqikFhn.js";import{t as a}from"./jsx-runtime-tLXMZmm6.js";import{n as o,t as s}from"./component-meta-D0dPLEYe.js";import{n as c,t as l}from"./cn-BfzBdSRY.js";import{o as u,t as d}from"./Button-Bpbrl9vi.js";import{n as f,r as p}from"./PortalContainer-DgHt78XV.js";import{a as m,c as h,i as g,l as _,n as v,o as y,r as b,s as x,t as S}from"./dist-BU4MtG-h.js";var C,w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=t((()=>{C=e(n(),1),_(),c(),p(),w=a(),T=S,E=h,D=v,O=e=>(0,w.jsx)(f,{portal:y,...e}),O.displayName=y.displayName,k=C.forwardRef(({className:e,...t},n)=>(0,w.jsx)(m,{ref:n,className:l(`fixed inset-0 z-50 bg-black/50 data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out`,e),...t})),k.displayName=m.displayName,A=C.forwardRef(({className:e,children:t,...n},r)=>(0,w.jsxs)(O,{children:[(0,w.jsx)(k,{}),(0,w.jsxs)(b,{ref:r,className:l(`fixed start-1/2 top-1/2 z-50 grid w-full max-w-lg -translate-x-1/2 -translate-y-1/2 rtl:translate-x-1/2 gap-4 rounded-lg border border-border bg-surface p-6 text-foreground shadow-heavy duration-200 data-[state=open]:animate-scale-in`,e),...n,children:[t,(0,w.jsxs)(v,{className:`absolute end-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:pointer-events-none`,"aria-label":`Close`,children:[(0,w.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,w.jsx)(`path`,{d:`M18 6 6 18`}),(0,w.jsx)(`path`,{d:`m6 6 12 12`})]}),(0,w.jsx)(`span`,{className:`sr-only`,children:`Close`})]})]})]})),A.displayName=b.displayName,j=({className:e,...t})=>(0,w.jsx)(`div`,{className:l(`flex flex-col gap-1.5 text-center sm:text-start`,e),...t}),j.displayName=`DialogHeader`,M=({className:e,...t})=>(0,w.jsx)(`div`,{className:l(`flex flex-col-reverse gap-2 sm:flex-row sm:justify-end`,e),...t}),M.displayName=`DialogFooter`,N=C.forwardRef(({className:e,...t},n)=>(0,w.jsx)(x,{ref:n,className:l(`text-lg font-semibold leading-none tracking-tight`,e),...t})),N.displayName=x.displayName,P=C.forwardRef(({className:e,...t},n)=>(0,w.jsx)(g,{ref:n,className:l(`text-sm text-muted-foreground`,e),...t})),P.displayName=g.displayName})))()}var I,L,R,z,B,V,H,U,W,G,K;function q(){return(q=t((()=>{r(),o(),u(),F(),I=a(),i(),{expect:L,screen:R,userEvent:z,waitFor:B,within:V}=__STORYBOOK_MODULE_TEST__,H={title:`Components/Dialog`,component:T,subcomponents:{DialogPortal:O,DialogOverlay:k,DialogClose:D,DialogTrigger:E,DialogContent:A,DialogHeader:j,DialogFooter:M,DialogTitle:N,DialogDescription:P},parameters:{status:s.status.Dialog,layout:`centered`}},U={render:()=>(0,I.jsxs)(T,{children:[(0,I.jsx)(E,{asChild:!0,children:(0,I.jsx)(d,{children:`Open dialog`})}),(0,I.jsxs)(A,{children:[(0,I.jsxs)(j,{children:[(0,I.jsx)(N,{children:`Invite teammates`}),(0,I.jsx)(P,{children:`Share this workspace with people who need access to the project.`})]}),(0,I.jsx)(`div`,{className:`space-y-3 text-sm text-neutral-600`,children:(0,I.jsx)(`p`,{children:`Invited teammates can view builds, docs, and component previews.`})}),(0,I.jsxs)(M,{children:[(0,I.jsx)(D,{asChild:!0,children:(0,I.jsx)(d,{priority:`tertiary`,children:`Cancel`})}),(0,I.jsx)(d,{children:`Send invite`})]})]})]})},W={render:()=>(0,I.jsxs)(T,{children:[(0,I.jsx)(E,{asChild:!0,children:(0,I.jsx)(d,{children:`Open dialog`})}),(0,I.jsxs)(A,{children:[(0,I.jsxs)(j,{children:[(0,I.jsx)(N,{children:`Invite teammates`}),(0,I.jsx)(P,{children:`Share this workspace with people who need access to the project.`})]}),(0,I.jsxs)(M,{children:[(0,I.jsx)(D,{asChild:!0,children:(0,I.jsx)(d,{priority:`tertiary`,children:`Cancel`})}),(0,I.jsx)(d,{children:`Send invite`})]})]})]}),play:async({canvasElement:e})=>{let t=V(e);await z.click(t.getByRole(`button`,{name:`Open dialog`})),await B(()=>L(R.getByRole(`dialog`)).toBeVisible()),await B(()=>L(R.getByRole(`heading`,{name:`Invite teammates`})).toBeVisible()),await z.click(R.getByRole(`button`,{name:`Cancel`})),await B(()=>L(R.queryByRole(`dialog`)).not.toBeInTheDocument())}},G={render:()=>(0,I.jsx)(T,{open:!0,children:(0,I.jsxs)(A,{children:[(0,I.jsxs)(j,{children:[(0,I.jsx)(N,{children:`Delete project`}),(0,I.jsx)(P,{children:`This action cannot be undone. All project data will be permanently removed.`})]}),(0,I.jsxs)(M,{children:[(0,I.jsx)(D,{asChild:!0,children:(0,I.jsx)(d,{priority:`tertiary`,children:`Cancel`})}),(0,I.jsx)(d,{priority:`danger`,children:`Delete project`})]})]})})},K=[`Default`,`Interactive`,`Open`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source}}}})))()}q();export{U as Default,W as Interactive,G as Open,K as __namedExportsOrder,H as default};