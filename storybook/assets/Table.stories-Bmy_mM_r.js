import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,P as n}from"./iframe-Dpyg3pUJ.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,t as a}from"./component-meta-CJ1Aa4d6.js";import{a as o,c as s,i as c,l,n as u,o as d,r as f,s as p,t as m,u as h}from"./Table-CaLMLy-n.js";var g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{t(),i(),h(),g=r(),n(),{expect:_,userEvent:v,within:y}=__STORYBOOK_MODULE_TEST__,b={title:`Primitives/Table`,component:u,subcomponents:{TableHeader:s,TableBody:f,TableFooter:d,TableRow:l,TableHead:p,TableCell:o,TableCaption:c,DataTable:m},parameters:{status:a.status.Table,layout:`centered`}},x=[{id:`1`,name:`Ada Lovelace`,role:`Owner`,status:`Active`},{id:`2`,name:`Grace Hopper`,role:`Admin`,status:`Active`},{id:`3`,name:`Alan Turing`,role:`Member`,status:`Invited`}],S={render:()=>g.jsx(`div`,{className:`w-[36rem]`,children:g.jsxs(u,{children:[g.jsx(c,{children:`Workspace members`}),g.jsx(s,{children:g.jsxs(l,{children:[g.jsx(p,{children:`Name`}),g.jsx(p,{children:`Role`}),g.jsx(p,{children:`Status`})]})}),g.jsx(f,{children:x.map(e=>g.jsxs(l,{children:[g.jsx(o,{children:e.name}),g.jsx(o,{children:e.role}),g.jsx(o,{children:e.status})]},e.id))}),g.jsx(d,{children:g.jsx(l,{children:g.jsx(o,{colSpan:3,children:`3 members`})})})]})})},C={render:()=>g.jsxs(`div`,{className:`w-[40rem] space-y-4`,children:[g.jsx(m,{caption:`Team members`,rowKey:`id`,defaultSort:{key:`name`,direction:`asc`},columns:[{key:`name`,header:`Name`,sortable:!0},{key:`role`,header:`Role`,sortable:!0},{key:`status`,header:`Status`,align:`end`,cell:e=>g.jsx(`span`,{className:`font-medium text-primary-700`,children:e.status})}],data:x,onRowClick:()=>void 0}),g.jsx(m,{columns:[{key:`name`,header:`Name`},{key:`role`,header:`Role`}],data:[],rowKey:`name`,emptyState:`No members match your filters.`})]}),play:async({canvasElement:e})=>{let t=y(e);await v.click(t.getByRole(`button`,{name:`Sort by Name`}));let n=t.getAllByRole(`table`)[0];if(!n)throw Error(`Expected a sortable table to be rendered.`);await _(y(n).getByRole(`columnheader`,{name:/Name/})).toHaveAttribute(`aria-sort`,`descending`)}},w={render:()=>g.jsx(`div`,{className:`w-[36rem]`,children:g.jsx(m,{columns:[{key:`name`,header:`Name`},{key:`role`,header:`Role`}],data:[],rowKey:`name`,loading:!0})})},T=[`BasicTable`,`SortableDataTable`,`LoadingDataTable`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="w-[36rem]">
            <Table>
                <TableCaption>Workspace members</TableCaption>
                <TableHeader>
                    <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {members.map((member) => (
                        <TableRow key={member.id}>
                            <TableCell>{member.name}</TableCell>
                            <TableCell>{member.role}</TableCell>
                            <TableCell>{member.status}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
                <TableFooter>
                    <TableRow>
                        <TableCell colSpan={3}>3 members</TableCell>
                    </TableRow>
                </TableFooter>
            </Table>
        </div>
    ),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="w-[40rem] space-y-4">
            <DataTable
                caption="Team members"
                rowKey="id"
                defaultSort={{ key: "name", direction: "asc" }}
                columns={[
                    { key: "name", header: "Name", sortable: true },
                    { key: "role", header: "Role", sortable: true },
                    {
                        key: "status",
                        header: "Status",
                        align: "end",
                        cell: (row) => (
                            <span className="font-medium text-primary-700">{row.status}</span>
                        ),
                    },
                ]}
                data={members}
                onRowClick={() => undefined}
            />
            <DataTable
                columns={[
                    { key: "name", header: "Name" },
                    { key: "role", header: "Role" },
                ]}
                data={[]}
                rowKey="name"
                emptyState="No members match your filters."
            />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole("button", { name: "Sort by Name" }));
        const sortableTable = canvas.getAllByRole("table")[0];
        if (!sortableTable) {
            throw new Error("Expected a sortable table to be rendered.");
        }
        await expect(
            within(sortableTable).getByRole("columnheader", { name: /Name/ }),
        ).toHaveAttribute("aria-sort", "descending");
    },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="w-[36rem]">
            <DataTable
                columns={[
                    { key: "name", header: "Name" },
                    { key: "role", header: "Role" },
                ]}
                data={[]}
                rowKey="name"
                loading
            />
        </div>
    ),
}`,...w.parameters?.docs?.source}}}})))()}E();export{S as BasicTable,w as LoadingDataTable,C as SortableDataTable,T as __namedExportsOrder,b as default};