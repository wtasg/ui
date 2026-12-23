import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{M as n}from"./iframe-Dpyg3pUJ.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,t as a}from"./component-meta-CJ1Aa4d6.js";import{n as o,t as s}from"./cn-Cz78dBHe.js";import{n as c,t as l}from"./createLucideIcon-HBUN_n5a.js";import{h as u,m as d,p as f,u as p}from"./PanelFrame-xPLl2Qp0.js";import{n as m,t as h}from"./chevron-down-DVQmZdAU.js";import{n as g,t as _}from"./x-UU1SvAxP.js";import{n as v,t as y}from"./CommandPalette-D1sMyTup.js";import{n as b,t as x}from"./Calendar-D06PrJRS.js";var S,C;function w(){return(w=t((()=>{c(),(S={name:`calendar`,size:24,node:[[`path`,{d:`M8 2v3`,key:`1ioesn`}],[`path`,{d:`M16 2v3`,key:`otl347`}],[`rect`,{x:`3`,y:`3`,width:`18`,height:`18`,rx:`2`,key:`h1oib`}],[`path`,{d:`M3 9h18`,key:`1pudct`}]]}).node,C=l(S)})))()}function T(e){return e.toLocaleDateString(`en-US`,{year:`numeric`,month:`short`,day:`numeric`})}var E,D,O;function k(){return(k=t((()=>{E=e(n(),1),w(),g(),o(),b(),u(),D=r(),O=E.forwardRef(({value:e,defaultValue:t,onChange:n,placeholder:r=`Pick a date`,disabled:i=!1,minDate:a,maxDate:o,formatDate:c=T,label:l,id:u,className:m},h)=>{let g=E.useId(),v=u??g,[y,b]=E.useState(t??null),[S,w]=E.useState(!1),O=e===void 0?y:e;return D.jsxs(`div`,{className:s(`grid gap-1.5`,m),children:[l?D.jsx(`label`,{htmlFor:v,className:`text-sm font-medium text-foreground`,children:l}):null,D.jsxs(`div`,{className:`flex items-center gap-2`,children:[D.jsxs(p,{open:S,onOpenChange:w,children:[D.jsx(d,{asChild:!0,children:D.jsxs(`button`,{ref:h,id:v,type:`button`,disabled:i,className:`inline-flex h-10 min-w-52 items-center gap-2 rounded-md border border-border bg-surface px-3 py-2 text-start text-sm text-foreground transition-colors hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:hover:bg-neutral-800`,children:[D.jsx(C,{"aria-hidden":`true`,className:`h-4 w-4 text-muted-foreground`}),D.jsx(`span`,{className:s(!O&&`text-muted-foreground`),children:O?c(O):r})]})}),D.jsx(f,{className:`w-auto p-0`,align:`start`,children:D.jsx(x,{value:O,defaultMonth:O??void 0,onChange:t=>{e===void 0&&b(t),n?.(t),w(!1)},minDate:a,maxDate:o})})]}),O&&!i?D.jsx(`button`,{type:`button`,"aria-label":`Clear date`,onClick:()=>{e===void 0&&b(null),n?.(null),w(!1)},className:`inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500`,children:D.jsx(_,{"aria-hidden":`true`,className:`h-4 w-4`})}):null]})]})}),O.displayName=`DatePicker`})))()}var A,j,M;function N(){return(N=t((()=>{A=e(n(),1),m(),g(),o(),j=r(),M=A.forwardRef(({options:e,value:t,defaultValue:n,onChange:r,inputValue:i,defaultInputValue:a,onInputChange:o,placeholder:c=`Select an option`,inputLabel:l,emptyMessage:u=`No options found.`,disabled:d=!1,allowClear:f=!1,name:p,id:m,className:g,...v},y)=>{let b=A.useId(),x=m??b,S=`${x}-listbox`,[C,w]=A.useState(n??null),T=t===void 0?C:t,E=e.find(e=>e.value===T),[D,O]=A.useState(a??E?.label??``),k=i??D,[M,N]=A.useState(!1),[P,F]=A.useState(0),I=A.useMemo(()=>{let t=k.trim().toLowerCase();return t?e.filter(e=>[e.label,e.description,e.value].filter(Boolean).join(` `).toLowerCase().includes(t)):e},[k,e]),L=Math.min(P,Math.max(I.length-1,0)),R=I[L],z=e=>{i===void 0&&O(e),o?.(e),N(!0),F(0)},B=e=>{e.disabled||(t===void 0&&w(e.value),i===void 0&&O(e.label),r?.(e.value),o?.(e.label),N(!1),F(0))},V=()=>{t===void 0&&w(null),i===void 0&&O(``),r?.(null),o?.(``),N(!1)},H=e=>{e.key===`ArrowDown`?(e.preventDefault(),N(!0),I.length>0&&F((L+1)%I.length)):e.key===`ArrowUp`?(e.preventDefault(),N(!0),I.length>0&&F((L-1+I.length)%I.length)):e.key===`Enter`?(e.preventDefault(),M&&R&&B(R)):e.key===`Escape`&&(e.preventDefault(),N(!1))};return j.jsxs(`div`,{ref:y,className:s(`relative`,g),onBlur:e=>{e.currentTarget.contains(e.relatedTarget)||N(!1)},...v,children:[j.jsxs(`div`,{className:`relative flex items-center`,children:[j.jsx(`input`,{id:x,name:p,role:`combobox`,"aria-label":l??c,autoComplete:`off`,"aria-expanded":M,"aria-controls":S,"aria-autocomplete":`list`,"aria-activedescendant":M&&R?`${S}-option-${L}`:void 0,disabled:d,value:k,onChange:e=>z(e.target.value),onFocus:()=>!d&&N(!0),onKeyDown:H,placeholder:c,className:s(`flex h-10 w-full rounded-md border border-border bg-surface px-3 py-2 pe-16 text-sm text-foreground ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50`)}),f&&T?j.jsx(`button`,{type:`button`,"aria-label":`Clear selection`,disabled:d,onClick:V,className:`absolute end-8 inline-flex h-6 w-6 items-center justify-center rounded text-muted-foreground hover:text-foreground disabled:pointer-events-none`,children:j.jsx(_,{"aria-hidden":`true`,className:`h-4 w-4`})}):null,j.jsx(h,{"aria-hidden":`true`,className:`pointer-events-none absolute end-3 h-4 w-4 text-muted-foreground`})]}),M&&!d?j.jsx(`ul`,{id:S,role:`listbox`,className:`absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-md border border-border bg-surface p-1 text-foreground shadow-medium`,children:I.length===0?j.jsx(`li`,{className:`px-2 py-3 text-center text-sm text-muted-foreground`,children:u}):I.map((e,t)=>{let n=t===L,r=e.value===T;return j.jsxs(`li`,{id:`${S}-option-${t}`,role:`option`,"aria-selected":r,"aria-disabled":e.disabled||void 0,onMouseDown:e=>e.preventDefault(),onMouseEnter:()=>F(t),onClick:()=>B(e),className:s(`cursor-pointer rounded-sm px-2 py-1.5 text-sm`,n&&`bg-neutral-100 dark:bg-neutral-800`,e.disabled&&`cursor-not-allowed opacity-50`),children:[j.jsx(`span`,{className:`block`,children:e.label}),e.description?j.jsx(`span`,{className:`block text-xs text-muted-foreground`,children:e.description}):null]},e.value)})}):null]})}),M.displayName=`Combobox`})))()}var P,F,I,L,R,z,B;function V(){return(V=t((()=>{i(),b(),N(),v(),k(),P=r(),F={title:`Components/Date and command`,component:x,parameters:{status:a.status.Calendar,layout:`centered`}},I={args:{defaultValue:new Date(2027,0,15),defaultMonth:new Date(2027,0,1)}},L={render:()=>P.jsx(`div`,{className:`w-80`,children:P.jsx(O,{label:`Due date`,defaultValue:new Date(2027,0,15),minDate:new Date(2027,0,1),maxDate:new Date(2027,11,31)})})},R={render:()=>P.jsx(`div`,{className:`w-80`,children:P.jsx(M,{allowClear:!0,defaultValue:`design`,placeholder:`Select a team`,options:[{value:`design`,label:`Design`,description:`Product and brand design`},{value:`engineering`,label:`Engineering`,description:`Platform teams`},{value:`support`,label:`Support`,description:`Customer support`}]})})},z={render:()=>P.jsx(y,{defaultOpen:!0,items:[{id:`docs`,label:`Open documentation`,group:`Navigate`,shortcut:`⌘D`,keywords:[`help`,`guide`]},{id:`new`,label:`Create project`,group:`Actions`,shortcut:`⌘N`},{id:`disabled`,label:`Archived workspace`,group:`Actions`,disabled:!0}]})},B=[`CalendarDefault`,`DatePickerDefault`,`ComboboxDefault`,`CommandPaletteDefault`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
    args: {
        defaultValue: new Date(2027, 0, 15),
        defaultMonth: new Date(2027, 0, 1),
    },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="w-80">
            <DatePicker
                label="Due date"
                defaultValue={new Date(2027, 0, 15)}
                minDate={new Date(2027, 0, 1)}
                maxDate={new Date(2027, 11, 31)}
            />
        </div>
    ),
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="w-80">
            <Combobox
                allowClear
                defaultValue="design"
                placeholder="Select a team"
                options={[
                    { value: "design", label: "Design", description: "Product and brand design" },
                    { value: "engineering", label: "Engineering", description: "Platform teams" },
                    { value: "support", label: "Support", description: "Customer support" },
                ]}
            />
        </div>
    ),
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
    render: () => (
        <CommandPalette
            defaultOpen
            items={[
                {
                    id: "docs",
                    label: "Open documentation",
                    group: "Navigate",
                    shortcut: "⌘D",
                    keywords: ["help", "guide"],
                },
                {
                    id: "new",
                    label: "Create project",
                    group: "Actions",
                    shortcut: "⌘N",
                },
                {
                    id: "disabled",
                    label: "Archived workspace",
                    group: "Actions",
                    disabled: true,
                },
            ]}
        />
    ),
}`,...z.parameters?.docs?.source}}}})))()}V();export{I as CalendarDefault,R as ComboboxDefault,z as CommandPaletteDefault,L as DatePickerDefault,B as __namedExportsOrder,F as default};