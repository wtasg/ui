import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{N as r,P as e}from"./iframe-CZsiiij6.js";import{t}from"./jsx-runtime-CKGfaFLx.js";import{n as i,t as a}from"./component-meta-4TWt4MV7.js";import{n as o,t as s}from"./MultiSelect-Bg0a6rDP.js";var c,l,u,d,f,p,m,h,g;function _(){return(_=n((()=>{r(),i(),o(),c=t(),e(),{expect:l,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__,f={title:`Primitives/MultiSelect`,component:s,parameters:{status:a.status.MultiSelect,layout:`centered`},args:{options:[{value:`design`,label:`Design`},{value:`engineering`,label:`Engineering`},{value:`support`,label:`Support`}]}},p=[{value:`design`,label:`Design`,description:`Visual interfaces`},{value:`engineering`,label:`Engineering`,description:`Application code`},{value:`support`,label:`Support`,description:`Customer requests`}],m={render:()=>c.jsx(`div`,{className:`w-80`,children:c.jsx(s,{inputLabel:`Assign reviewers`,placeholder:`Select reviewers`,defaultValue:[`design`],options:p,allowClear:!0})}),play:async({canvasElement:n})=>{let r=d(n),e=r.getByRole(`combobox`,{name:`Assign reviewers`});await u.click(e),await u.click(r.getByRole(`option`,{name:/Engineering/})),await l(r.getByRole(`button`,{name:`Remove Engineering`})).toBeVisible(),await u.keyboard(`{Escape}`)}},h={render:()=>c.jsx(`div`,{className:`w-80`,children:c.jsx(s,{inputLabel:`Unavailable teams`,defaultValue:[`design`],options:p,disabled:!0})})},g=[`Default`,`Disabled`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="w-80">
            <MultiSelect
                inputLabel="Assign reviewers"
                placeholder="Select reviewers"
                defaultValue={["design"]}
                options={options}
                allowClear
            />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const input = canvas.getByRole("combobox", { name: "Assign reviewers" });
        await userEvent.click(input);
        await userEvent.click(canvas.getByRole("option", { name: /Engineering/ }));
        await expect(canvas.getByRole("button", { name: "Remove Engineering" })).toBeVisible();
        await userEvent.keyboard("{Escape}");
    },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="w-80">
            <MultiSelect
                inputLabel="Unavailable teams"
                defaultValue={["design"]}
                options={options}
                disabled
            />
        </div>
    ),
}`,...h.parameters?.docs?.source}}}})))()}_();export{m as Default,h as Disabled,g as __namedExportsOrder,f as default};