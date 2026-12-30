import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{N as f,P as e}from"./iframe-CZsiiij6.js";import{t}from"./jsx-runtime-CKGfaFLx.js";import{n as p,t as d}from"./component-meta-4TWt4MV7.js";import{a,c,i,l,n as h,o,r,s,t as m,u}from"./Table-CH480Wla.js";var g,_,v,y,b,x,S,C,w,T;function E(){return(E=n((()=>{f(),p(),u(),g=t(),e(),{expect:_,userEvent:v,within:y}=__STORYBOOK_MODULE_TEST__,b={title:`Primitives/Table`,component:h,subcomponents:{TableHeader:c,TableBody:r,TableFooter:o,TableRow:l,TableHead:s,TableCell:a,TableCaption:i,DataTable:m},parameters:{status:d.status.Table,layout:`centered`}},x=[{id:`1`,name:`Ada Lovelace`,role:`Owner`,status:`Active`},{id:`2`,name:`Grace Hopper`,role:`Admin`,status:`Active`},{id:`3`,name:`Alan Turing`,role:`Member`,status:`Invited`}],S={render:()=>g.jsx(`div`,{className:`w-[36rem]`,children:g.jsxs(h,{children:[g.jsx(i,{children:`Workspace members`}),g.jsx(c,{children:g.jsxs(l,{children:[g.jsx(s,{children:`Name`}),g.jsx(s,{children:`Role`}),g.jsx(s,{children:`Status`})]})}),g.jsx(r,{children:x.map(n=>g.jsxs(l,{children:[g.jsx(a,{children:n.name}),g.jsx(a,{children:n.role}),g.jsx(a,{children:n.status})]},n.id))}),g.jsx(o,{children:g.jsx(l,{children:g.jsx(a,{colSpan:3,children:`3 members`})})})]})})},C={render:()=>g.jsxs(`div`,{className:`w-[40rem] space-y-4`,children:[g.jsx(m,{caption:`Team members`,rowKey:`id`,defaultSort:{key:`name`,direction:`asc`},columns:[{key:`name`,header:`Name`,sortable:!0},{key:`role`,header:`Role`,sortable:!0},{key:`status`,header:`Status`,align:`end`,cell:n=>g.jsx(`span`,{className:`font-medium text-primary-700`,children:n.status})}],data:x,onRowClick:()=>void 0}),g.jsx(m,{columns:[{key:`name`,header:`Name`},{key:`role`,header:`Role`}],data:[],rowKey:`name`,emptyState:`No members match your filters.`})]}),play:async({canvasElement:n})=>{let f=y(n);await v.click(f.getByRole(`button`,{name:`Sort by Name`}));let e=f.getAllByRole(`table`)[0];if(!e)throw Error(`Expected a sortable table to be rendered.`);await _(y(e).getByRole(`columnheader`,{name:/Name/})).toHaveAttribute(`aria-sort`,`descending`)}},w={render:()=>g.jsx(`div`,{className:`w-[36rem]`,children:g.jsx(m,{columns:[{key:`name`,header:`Name`},{key:`role`,header:`Role`}],data:[],rowKey:`name`,loading:!0})})},T=[`BasicTable`,`SortableDataTable`,`LoadingDataTable`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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