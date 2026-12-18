import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{M as n,N as r,P as i}from"./iframe-OvqikFhn.js";import{t as a}from"./jsx-runtime-tLXMZmm6.js";import{n as o,t as s}from"./component-meta-D0dPLEYe.js";import{n as c,t as l}from"./cn-BfzBdSRY.js";import{a as u,o as d}from"./dist-CpdXOPvH.js";import{n as f,r as ee}from"./dist-CQ1bwhDK.js";import{a as te,c as p,l as ne,n as m,o as re,r as h,s as ie,t as ae}from"./dist-w6o2FtiW.js";import{n as oe,t as se}from"./dist-BBpdm4IY.js";import{i as ce,n as le,r as g,t as ue}from"./dist-CjQ469My.js";function _(e,t){return`${e}-trigger-${t}`}function v(e,t){return`${e}-content-${t}`}var y,b,x,S,C,w,T,de,E,D,O,k,A,j,M,N,P,F;function I(){return(I=t((()=>{y=e(n(),1),ne(),d(),ce(),m(),te(),f(),re(),se(),b=a(),x=Object.defineProperty,S=(e,t)=>x(e,`name`,{value:t,configurable:!0}),C={Automatic:`automatic`,Manual:`manual`},w=`Tabs`,[T,de]=u(w,[g]),E=g(),[D,O]=T(w),k=y.forwardRef(S(function(e,t){let{__scopeTabs:n,value:r,onValueChange:i,defaultValue:a,orientation:o=`horizontal`,dir:s,activationMode:c=C.Automatic,...l}=e,u=ee(s),[d,f]=ie({prop:r,onChange:i,defaultProp:a??``,caller:w});return(0,b.jsx)(D,{scope:n,baseId:oe(),value:d,onValueChange:f,orientation:o,dir:u,activationMode:c,children:(0,b.jsx)(h.div,{dir:u,"data-orientation":o,...l,ref:t})})},`Tabs`)),A=`TabsList`,j=y.forwardRef(S(function(e,t){let{__scopeTabs:n,loop:r=!0,...i}=e,a=O(A,n),o=E(n);return(0,b.jsx)(ue,{asChild:!0,...o,orientation:a.orientation,dir:a.dir,loop:r,children:(0,b.jsx)(h.div,{role:`tablist`,"aria-orientation":a.orientation,...i,ref:t})})},`TabsList`)),M=`TabsTrigger`,N=y.forwardRef(S(function(e,t){let{__scopeTabs:n,value:r,disabled:i=!1,...a}=e,o=O(M,n),s=E(n),c=_(o.baseId,r),l=v(o.baseId,r),u=r===o.value;return(0,b.jsx)(le,{asChild:!0,...s,focusable:!i,active:u,children:(0,b.jsx)(h.button,{type:`button`,role:`tab`,"aria-selected":u,"aria-controls":l,"data-state":u?`active`:`inactive`,"data-disabled":i?``:void 0,disabled:i,id:c,...a,ref:t,onMouseDown:p(e.onMouseDown,e=>{!i&&e.button===0&&e.ctrlKey===!1?(e.currentTarget.focus(),o.onValueChange(r)):e.preventDefault()}),onKeyDown:p(e.onKeyDown,e=>{i||e.target!==e.currentTarget||[` `,`Enter`].includes(e.key)&&o.onValueChange(r)}),onFocus:p(e.onFocus,()=>{let e=o.activationMode!==C.Manual;!u&&!i&&e&&o.onValueChange(r)})})})},`TabsTrigger`)),P=`TabsContent`,F=y.forwardRef(S(function(e,t){let{__scopeTabs:n,value:r,forceMount:i,children:a,...o}=e,s=O(P,n),c=_(s.baseId,r),l=v(s.baseId,r),u=r===s.value,d=y.useRef(u);return y.useEffect(()=>{let e=requestAnimationFrame(()=>d.current=!1);return()=>cancelAnimationFrame(e)},[]),(0,b.jsx)(ae,{present:i||u,children:({present:n})=>(0,b.jsx)(h.div,{"data-state":u?`active`:`inactive`,"data-orientation":s.orientation,role:`tabpanel`,"aria-labelledby":c,hidden:!n,id:l,tabIndex:0,...o,ref:t,style:{...e.style,animationDuration:d.current?`0s`:void 0},children:n&&a})})},`TabsContent`)),S(_,`makeTriggerId`),S(v,`makeContentId`)})))()}var L,R,z,B,V,H;function U(){return(U=t((()=>{L=e(n(),1),I(),c(),R=a(),z=k,B=L.forwardRef(({className:e,...t},n)=>(0,R.jsx)(j,{ref:n,className:l(`inline-flex h-10 items-center justify-center rounded-md bg-surface-muted p-1 text-muted-foreground`,e),...t})),B.displayName=j.displayName,V=L.forwardRef(({className:e,...t},n)=>(0,R.jsx)(N,{ref:n,className:l(`inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-surface data-[state=active]:text-foreground data-[state=active]:shadow-sm`,e),...t})),V.displayName=N.displayName,H=L.forwardRef(({className:e,...t},n)=>(0,R.jsx)(F,{ref:n,className:l(`mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2`,e),...t})),H.displayName=F.displayName})))()}var W,G,K,q,J,Y,X,Z,Q;function $(){return($=t((()=>{r(),o(),U(),W=a(),i(),{expect:G,userEvent:K,within:q}=__STORYBOOK_MODULE_TEST__,J={title:`Components/Tabs`,component:z,subcomponents:{TabsList:B,TabsTrigger:V,TabsContent:H},parameters:{status:s.status.Tabs,layout:`centered`}},Y={render:()=>(0,W.jsxs)(z,{defaultValue:`preview`,className:`w-96`,children:[(0,W.jsxs)(B,{className:`grid w-full grid-cols-3`,children:[(0,W.jsx)(V,{value:`preview`,children:`Preview`}),(0,W.jsx)(V,{value:`code`,children:`Code`}),(0,W.jsx)(V,{value:`notes`,children:`Notes`})]}),(0,W.jsx)(H,{value:`preview`,className:`rounded-md border border-neutral-200 p-4`,children:(0,W.jsx)(`div`,{className:`flex h-32 items-center justify-center rounded bg-neutral-50 text-sm text-neutral-500`,children:`Component preview`})}),(0,W.jsx)(H,{value:`code`,className:`rounded-md border border-neutral-200 p-4`,children:(0,W.jsx)(`pre`,{className:`text-sm text-neutral-700`,children:(0,W.jsx)(`code`,{children:`<Button>Save changes</Button>`})})}),(0,W.jsx)(H,{value:`notes`,className:`rounded-md border border-neutral-200 p-4 text-sm text-neutral-600`,children:`Use tabs to switch between related views without leaving the page.`})]})},X={render:()=>(0,W.jsxs)(z,{defaultValue:`preview`,className:`w-96`,children:[(0,W.jsxs)(B,{className:`grid w-full grid-cols-2`,children:[(0,W.jsx)(V,{value:`preview`,children:`Preview`}),(0,W.jsx)(V,{value:`code`,children:`Code`})]}),(0,W.jsx)(H,{value:`preview`,className:`p-4 text-sm`,children:`Preview content`}),(0,W.jsx)(H,{value:`code`,className:`p-4 text-sm`,children:`<Button>Save changes</Button>`})]}),play:async({canvasElement:e})=>{let t=q(e);await K.click(t.getByRole(`tab`,{name:`Code`})),await G(t.getByRole(`tab`,{name:`Code`})).toHaveAttribute(`aria-selected`,`true`),await G(t.getByText(`<Button>Save changes</Button>`)).toBeVisible()}},Z={render:()=>(0,W.jsxs)(z,{defaultValue:`active`,className:`w-80`,children:[(0,W.jsxs)(B,{children:[(0,W.jsx)(V,{value:`active`,children:`Active`}),(0,W.jsx)(V,{value:`disabled`,disabled:!0,children:`Disabled`})]}),(0,W.jsx)(H,{value:`active`,className:`p-4 text-sm`,children:`The disabled tab cannot be selected.`})]})},Q=[`Default`,`Interactive`,`DisabledTab`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
    render: () => (
        <Tabs defaultValue="preview" className="w-96">
            <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="preview">Preview</TabsTrigger>
                <TabsTrigger value="code">Code</TabsTrigger>
                <TabsTrigger value="notes">Notes</TabsTrigger>
            </TabsList>
            <TabsContent value="preview" className="rounded-md border border-neutral-200 p-4">
                <div className="flex h-32 items-center justify-center rounded bg-neutral-50 text-sm text-neutral-500">
                    Component preview
                </div>
            </TabsContent>
            <TabsContent value="code" className="rounded-md border border-neutral-200 p-4">
                <pre className="text-sm text-neutral-700">
                    <code>{"<Button>Save changes</Button>"}</code>
                </pre>
            </TabsContent>
            <TabsContent
                value="notes"
                className="rounded-md border border-neutral-200 p-4 text-sm text-neutral-600"
            >
                Use tabs to switch between related views without leaving the page.
            </TabsContent>
        </Tabs>
    ),
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
    render: () => (
        <Tabs defaultValue="preview" className="w-96">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="preview">Preview</TabsTrigger>
                <TabsTrigger value="code">Code</TabsTrigger>
            </TabsList>
            <TabsContent value="preview" className="p-4 text-sm">
                Preview content
            </TabsContent>
            <TabsContent value="code" className="p-4 text-sm">
                {"<Button>Save changes</Button>"}
            </TabsContent>
        </Tabs>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole("tab", { name: "Code" }));
        await expect(canvas.getByRole("tab", { name: "Code" })).toHaveAttribute(
            "aria-selected",
            "true",
        );
        await expect(canvas.getByText("<Button>Save changes</Button>")).toBeVisible();
    },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
    render: () => (
        <Tabs defaultValue="active" className="w-80">
            <TabsList>
                <TabsTrigger value="active">Active</TabsTrigger>
                <TabsTrigger value="disabled" disabled>
                    Disabled
                </TabsTrigger>
            </TabsList>
            <TabsContent value="active" className="p-4 text-sm">
                The disabled tab cannot be selected.
            </TabsContent>
        </Tabs>
    ),
}`,...Z.parameters?.docs?.source}}}})))()}$();export{Y as Default,Z as DisabledTab,X as Interactive,Q as __namedExportsOrder,J as default};