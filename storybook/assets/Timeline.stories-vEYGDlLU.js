import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{n,t as r}from"./component-meta-CJ1Aa4d6.js";import{o as i,t as a}from"./Button-B4fj5dfb.js";import{n as o,t as s}from"./createLucideIcon-HBUN_n5a.js";import{n as c,t as l}from"./Timeline-DsMlS3T_.js";var u,d;function f(){return(f=e((()=>{o(),(u={name:`rocket`,size:24,node:[[`path`,{d:`M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5`,key:`qeys4`}],[`path`,{d:`M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09`,key:`u4xsad`}],[`path`,{d:`M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z`,key:`676m9`}],[`path`,{d:`M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05`,key:`92ym6u`}]]}).node,d=s(u)})))()}var p,m,h,g;function _(){return(_=e((()=>{f(),n(),i(),c(),p=t(),m={title:`Primitives/Timeline`,component:l,parameters:{status:r.status.Timeline,layout:`centered`},args:{items:[{title:`Event`}]}},h={render:()=>p.jsx(`div`,{className:`w-[34rem]`,children:p.jsx(l,{items:[{id:`started`,title:`Deployment started`,timestamp:`10:00`,status:`info`,description:`Triggered by ada@example.com.`},{id:`build`,title:`Build completed`,timestamp:`10:02`,status:`success`,description:`All checks passed in 2 minutes.`},{id:`release`,title:`Release promoted`,timestamp:`10:04`,status:`warning`,icon:p.jsx(d,{"aria-hidden":`true`,className:`h-4 w-4`}),action:p.jsx(a,{size:`xs`,children:`View release`})},{id:`rollback`,title:`Rollback executed`,timestamp:`10:08`,status:`error`,description:`Error rate exceeded the configured threshold.`},{id:`note`,title:`Postmortem scheduled`}]})})},g=[`DeploymentHistory`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="w-[34rem]">
            <Timeline
                items={[
                    {
                        id: "started",
                        title: "Deployment started",
                        timestamp: "10:00",
                        status: "info",
                        description: "Triggered by ada@example.com.",
                    },
                    {
                        id: "build",
                        title: "Build completed",
                        timestamp: "10:02",
                        status: "success",
                        description: "All checks passed in 2 minutes.",
                    },
                    {
                        id: "release",
                        title: "Release promoted",
                        timestamp: "10:04",
                        status: "warning",
                        icon: <Rocket aria-hidden="true" className="h-4 w-4" />,
                        action: <Button size="xs">View release</Button>,
                    },
                    {
                        id: "rollback",
                        title: "Rollback executed",
                        timestamp: "10:08",
                        status: "error",
                        description: "Error rate exceeded the configured threshold.",
                    },
                    {
                        id: "note",
                        title: "Postmortem scheduled",
                    },
                ]}
            />
        </div>
    ),
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as DeploymentHistory,g as __namedExportsOrder,m as default};