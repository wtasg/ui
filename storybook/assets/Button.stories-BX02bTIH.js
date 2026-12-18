import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{n,t as r}from"./component-meta-D0dPLEYe.js";import{i,n as a,o,r as s,t as c}from"./Button-Bpbrl9vi.js";var l,u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),o(),l=t(),u={title:`Primitives/Button`,component:c,subcomponents:{ButtonGroup:a,ButtonLink:s,IconButton:i},parameters:{status:r.status.Button,layout:`centered`},args:{children:`Button`},argTypes:{priority:{control:`select`,options:[`primary`,`secondary`,`tertiary`,`ghost`,`danger`,`success`,`warning`,`link`]},size:{control:`select`,options:[`xs`,`sm`,`md`,`lg`,`xl`]},shape:{control:`select`,options:[`rectangle`,`square`,`round`,`circle`,`squircle`,`link`]},loading:{control:`boolean`},disabled:{control:`boolean`},fullWidth:{control:`boolean`}}},d={},f={render:()=>(0,l.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3`,children:[(0,l.jsx)(c,{children:`Primary`}),(0,l.jsx)(c,{priority:`secondary`,children:`Secondary`}),(0,l.jsx)(c,{priority:`tertiary`,children:`Tertiary`}),(0,l.jsx)(c,{priority:`ghost`,children:`Ghost`}),(0,l.jsx)(c,{priority:`danger`,children:`Danger`}),(0,l.jsx)(c,{priority:`success`,children:`Success`}),(0,l.jsx)(c,{priority:`warning`,children:`Warning`}),(0,l.jsx)(c,{priority:`link`,children:`Link`})]})},p={render:()=>(0,l.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3`,children:[(0,l.jsx)(c,{size:`xs`,children:`Extra small`}),(0,l.jsx)(c,{size:`sm`,children:`Small`}),(0,l.jsx)(c,{size:`md`,children:`Medium`}),(0,l.jsx)(c,{size:`lg`,children:`Large`}),(0,l.jsx)(c,{size:`xl`,children:`Extra large`})]})},m={render:()=>(0,l.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3`,children:[(0,l.jsx)(c,{shape:`rectangle`,children:`Rectangle`}),(0,l.jsx)(c,{shape:`round`,children:`Round`}),(0,l.jsx)(c,{shape:`squircle`,children:`Squircle`}),(0,l.jsx)(c,{shape:`square`,ariaLabel:`Square icon`,children:`+`}),(0,l.jsx)(c,{shape:`circle`,ariaLabel:`Circle icon`,children:`+`})]})},h={args:{loading:!0,children:`Saving...`}},g={render:()=>(0,l.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3`,children:[(0,l.jsx)(c,{leftIcon:(0,l.jsx)(`span`,{"aria-hidden":`true`,children:`+`}),children:`Add item`}),(0,l.jsx)(c,{rightIcon:(0,l.jsx)(`span`,{"aria-hidden":`true`,children:`→`}),children:`Continue`}),(0,l.jsx)(c,{priority:`tertiary`,leftIcon:(0,l.jsx)(`span`,{"aria-hidden":`true`,children:`↓`}),children:`Download`})]})},_={args:{children:`Read the docs`,href:`/docs`}},v={render:()=>(0,l.jsxs)(a,{children:[(0,l.jsx)(c,{priority:`tertiary`,shape:`rectangle`,children:`Previous`}),(0,l.jsx)(c,{priority:`tertiary`,shape:`rectangle`,children:`Next`})]})},y={render:()=>(0,l.jsxs)(`div`,{className:`flex flex-wrap items-center gap-4`,children:[(0,l.jsx)(s,{href:`/docs`,priority:`tertiary`,children:`Read the docs`}),(0,l.jsx)(i,{ariaLabel:`Add item`,icon:(0,l.jsx)(`span`,{"aria-hidden":`true`,children:`+`})})]})},b=[`Primary`,`Priorities`,`Sizes`,`Shapes`,`Loading`,`WithIcons`,`Link`,`Group`,`Subcomponents`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="flex flex-wrap items-center gap-3">
            <Button>Primary</Button>
            <Button priority="secondary">Secondary</Button>
            <Button priority="tertiary">Tertiary</Button>
            <Button priority="ghost">Ghost</Button>
            <Button priority="danger">Danger</Button>
            <Button priority="success">Success</Button>
            <Button priority="warning">Warning</Button>
            <Button priority="link">Link</Button>
        </div>
    ),
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="flex flex-wrap items-center gap-3">
            <Button size="xs">Extra small</Button>
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
            <Button size="xl">Extra large</Button>
        </div>
    ),
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="flex flex-wrap items-center gap-3">
            <Button shape="rectangle">Rectangle</Button>
            <Button shape="round">Round</Button>
            <Button shape="squircle">Squircle</Button>
            <Button shape="square" ariaLabel="Square icon">
                +
            </Button>
            <Button shape="circle" ariaLabel="Circle icon">
                +
            </Button>
        </div>
    ),
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    args: {
        loading: true,
        children: "Saving...",
    },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="flex flex-wrap items-center gap-3">
            <Button leftIcon={<span aria-hidden="true">+</span>}>Add item</Button>
            <Button rightIcon={<span aria-hidden="true">→</span>}>Continue</Button>
            <Button priority="tertiary" leftIcon={<span aria-hidden="true">↓</span>}>
                Download
            </Button>
        </div>
    ),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    args: {
        children: "Read the docs",
        href: "/docs",
    },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    render: () => (
        <ButtonGroup>
            <Button priority="tertiary" shape="rectangle">
                Previous
            </Button>
            <Button priority="tertiary" shape="rectangle">
                Next
            </Button>
        </ButtonGroup>
    ),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="flex flex-wrap items-center gap-4">
            <ButtonLink href="/docs" priority="tertiary">
                Read the docs
            </ButtonLink>
            <IconButton ariaLabel="Add item" icon={<span aria-hidden="true">+</span>} />
        </div>
    ),
}`,...y.parameters?.docs?.source}}}})))()}x();export{v as Group,_ as Link,h as Loading,d as Primary,f as Priorities,m as Shapes,p as Sizes,y as Subcomponents,g as WithIcons,b as __namedExportsOrder,u as default};