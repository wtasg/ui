import{a as e,n}from"./rolldown-runtime-Dxh6kD9_.js";import{M}from"./iframe-CZsiiij6.js";import{t}from"./jsx-runtime-CKGfaFLx.js";import{n as h,t as m}from"./component-meta-4TWt4MV7.js";import{n as g,t as s}from"./cn-7byXUgN7.js";import{n as c,t as l}from"./createLucideIcon-D9ztmpdm.js";import{n as u,t as d}from"./chevron-down-Canab5Bi.js";import{n as f,t as p}from"./x-SquoD52s.js";import{a,i,o,t as _}from"./Popover-CWOYm5sm.js";import{n as v,t as y}from"./CommandPalette-BpJczsUU.js";import{n as b,t as x}from"./Calendar-DSpqF62T.js";var S,C;function w(){return(w=n((()=>{c(),(S={name:`calendar`,size:24,node:[[`path`,{d:`M8 2v3`,key:`1ioesn`}],[`path`,{d:`M16 2v3`,key:`otl347`}],[`rect`,{x:`3`,y:`3`,width:`18`,height:`18`,rx:`2`,key:`h1oib`}],[`path`,{d:`M3 9h18`,key:`1pudct`}]]}).node,C=l(S)})))()}function T(e){return e.toLocaleDateString(`en-US`,{year:`numeric`,month:`short`,day:`numeric`})}var E,D,O;function k(){return(k=n((()=>{E=e(M(),1),w(),f(),g(),b(),o(),D=t(),O=E.forwardRef(({value:e,defaultValue:n,onChange:M,placeholder:t=`Pick a date`,disabled:h=!1,minDate:m,maxDate:g,formatDate:c=T,label:l,id:u,className:d},f)=>{let o=E.useId(),v=u??o,[y,b]=E.useState(n??null),[S,w]=E.useState(!1),O=e===void 0?y:e;return D.jsxs(`div`,{className:s(`grid gap-1.5`,d),children:[l?D.jsx(`label`,{htmlFor:v,className:`text-sm font-medium text-foreground`,children:l}):null,D.jsxs(`div`,{className:`flex items-center gap-2`,children:[D.jsxs(_,{open:S,onOpenChange:w,children:[D.jsx(a,{asChild:!0,children:D.jsxs(`button`,{ref:f,id:v,type:`button`,disabled:h,className:`inline-flex h-10 min-w-52 items-center gap-2 rounded-md border border-border bg-surface px-3 py-2 text-start text-sm text-foreground transition-colors hover:bg-ui-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:hover:bg-ui-neutral-800`,children:[D.jsx(C,{"aria-hidden":`true`,className:`h-4 w-4 text-muted-foreground`}),D.jsx(`span`,{className:s(!O&&`text-muted-foreground`),children:O?c(O):t})]})}),D.jsx(i,{className:`w-auto p-0`,align:`start`,children:D.jsx(x,{value:O,defaultMonth:O??void 0,onChange:n=>{e===void 0&&b(n),M?.(n),w(!1)},minDate:m,maxDate:g})})]}),O&&!h?D.jsx(`button`,{type:`button`,"aria-label":`Clear date`,onClick:()=>{e===void 0&&b(null),M?.(null),w(!1)},className:`inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500`,children:D.jsx(p,{"aria-hidden":`true`,className:`h-4 w-4`})}):null]})]})}),O.displayName=`DatePicker`})))()}var A,j,r;function N(){return(N=n((()=>{A=e(M(),1),u(),f(),g(),j=t(),r=A.forwardRef(({options:e,value:n,defaultValue:M,onChange:t,inputValue:h,defaultInputValue:m,onInputChange:g,placeholder:c=`Select an option`,inputLabel:l,emptyMessage:u=`No options found.`,disabled:f=!1,allowClear:a=!1,name:i,id:o,className:_,...v},y)=>{let b=A.useId(),x=o??b,S=`${x}-listbox`,[C,w]=A.useState(M??null),T=n===void 0?C:n,E=e.find(e=>e.value===T),[D,O]=A.useState(m??E?.label??``),k=h??D,[r,N]=A.useState(!1),[P,F]=A.useState(0),I=A.useMemo(()=>{let n=k.trim().toLowerCase();return n?e.filter(e=>[e.label,e.description,e.value].filter(Boolean).join(` `).toLowerCase().includes(n)):e},[k,e]),L=Math.min(P,Math.max(I.length-1,0)),R=I[L],z=e=>{h===void 0&&O(e),g?.(e),N(!0),F(0)},B=e=>{e.disabled||(n===void 0&&w(e.value),h===void 0&&O(e.label),t?.(e.value),g?.(e.label),N(!1),F(0))},V=()=>{n===void 0&&w(null),h===void 0&&O(``),t?.(null),g?.(``),N(!1)},H=e=>{e.key===`ArrowDown`?(e.preventDefault(),N(!0),I.length>0&&F((L+1)%I.length)):e.key===`ArrowUp`?(e.preventDefault(),N(!0),I.length>0&&F((L-1+I.length)%I.length)):e.key===`Enter`?(e.preventDefault(),r&&R&&B(R)):e.key===`Escape`&&(e.preventDefault(),N(!1))};return j.jsxs(`div`,{ref:y,className:s(`relative`,_),onBlur:e=>{e.currentTarget.contains(e.relatedTarget)||N(!1)},...v,children:[j.jsxs(`div`,{className:`relative flex items-center`,children:[j.jsx(`input`,{id:x,name:i,role:`combobox`,"aria-label":l??c,autoComplete:`off`,"aria-expanded":r,"aria-controls":S,"aria-autocomplete":`list`,"aria-activedescendant":r&&R?`${S}-option-${L}`:void 0,disabled:f,value:k,onChange:e=>z(e.target.value),onFocus:()=>!f&&N(!0),onKeyDown:H,placeholder:c,className:s(`flex h-10 w-full rounded-md border border-border bg-surface px-3 py-2 pe-16 text-sm text-foreground ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50`)}),a&&T?j.jsx(`button`,{type:`button`,"aria-label":`Clear selection`,disabled:f,onClick:V,className:`absolute end-8 inline-flex h-6 w-6 items-center justify-center rounded text-muted-foreground hover:text-foreground disabled:pointer-events-none`,children:j.jsx(p,{"aria-hidden":`true`,className:`h-4 w-4`})}):null,j.jsx(d,{"aria-hidden":`true`,className:`pointer-events-none absolute end-3 h-4 w-4 text-muted-foreground`})]}),r&&!f?j.jsx(`ul`,{id:S,role:`listbox`,className:`absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-md border border-border bg-surface p-1 text-foreground shadow-medium`,children:I.length===0?j.jsx(`li`,{className:`px-2 py-3 text-center text-sm text-muted-foreground`,children:u}):I.map((e,n)=>{let M=n===L,t=e.value===T;return j.jsxs(`li`,{id:`${S}-option-${n}`,role:`option`,"aria-selected":t,"aria-disabled":e.disabled||void 0,onMouseDown:e=>e.preventDefault(),onMouseEnter:()=>F(n),onClick:()=>B(e),className:s(`cursor-pointer rounded-sm px-2 py-1.5 text-sm`,M&&`bg-ui-neutral-100 dark:bg-ui-neutral-800`,e.disabled&&`cursor-not-allowed opacity-50`),children:[j.jsx(`span`,{className:`block`,children:e.label}),e.description?j.jsx(`span`,{className:`block text-xs text-muted-foreground`,children:e.description}):null]},e.value)})}):null]})}),r.displayName=`Combobox`})))()}var P,F,I,L,R,z,B;function V(){return(V=n((()=>{h(),b(),N(),v(),k(),P=t(),F={title:`Components/Date and command`,component:x,parameters:{status:m.status.Calendar,layout:`centered`}},I={args:{defaultValue:new Date(2027,0,15),defaultMonth:new Date(2027,0,1)}},L={render:()=>P.jsx(`div`,{className:`w-80`,children:P.jsx(O,{label:`Due date`,defaultValue:new Date(2027,0,15),minDate:new Date(2027,0,1),maxDate:new Date(2027,11,31)})})},R={render:()=>P.jsx(`div`,{className:`w-80`,children:P.jsx(r,{allowClear:!0,defaultValue:`design`,placeholder:`Select a team`,options:[{value:`design`,label:`Design`,description:`Product and brand design`},{value:`engineering`,label:`Engineering`,description:`Platform teams`},{value:`support`,label:`Support`,description:`Customer support`}]})})},z={render:()=>P.jsx(y,{defaultOpen:!0,items:[{id:`docs`,label:`Open documentation`,group:`Navigate`,shortcut:`⌘D`,keywords:[`help`,`guide`]},{id:`new`,label:`Create project`,group:`Actions`,shortcut:`⌘N`},{id:`disabled`,label:`Archived workspace`,group:`Actions`,disabled:!0}]})},B=[`CalendarDefault`,`DatePickerDefault`,`ComboboxDefault`,`CommandPaletteDefault`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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