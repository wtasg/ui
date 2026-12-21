# Table Component

**Status:** Stable

Semantic table primitives plus a generic DataTable with typed columns, optional sorting, loading and empty states, and keyboard-accessible row actions.

## Usage Example

```tsx
import { DataTable } from "@wtasnorg/ui";

const rows = [
  { id: "1", name: "Acme Inc.", plan: "Team" },
  { id: "2", name: "Globex", plan: "Starter" },
];

function Example() {
  return (
    <DataTable
      caption="Workspaces"
      columns={[
        { key: "name", header: "Name", sortable: true },
        { key: "plan", header: "Plan", accessor: "plan" },
      ]}
      data={rows}
      rowKey="id"
    />
  );
}
```

## Props

### `Table`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `containerClassName` | `string` | No | Optional class name for the responsive overflow wrapper. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `DataTable`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `columns` | `DataTableColumn<Row>[]` | Yes | Column definitions in display order. |
| `data` | `Row[]` | Yes | Rows to display. |
| `rowKey` | `keyof Row \| ((row: Row, rowIndex: number) => Key)` | Yes | Stable row key accessor or property name. |
| `caption` | `ReactNode` | No | Optional table caption. |
| `emptyState` | `ReactNode` | No | Custom empty state content. Defaults to a short status message. |
| `loading` | `boolean` | No | Shows a loading row while data is being fetched. |
| `loadingLabel` | `string` | No | Loading row message. |
| `sort` | `DataTableSort \| null` | No | Controlled sort state. |
| `defaultSort` | `DataTableSort \| null` | No | Initial sort state for uncontrolled tables. |
| `onSortChange` | `((sort: DataTableSort \| null) => void)` | No | Called when the user requests a new sort order. |
| `onRowClick` | `((row: Row, rowIndex: number) => void)` | No | Makes rows clickable. |
| `rowClassName` | `((row: Row, rowIndex: number) => string \| undefined)` | No | Optional row class name callback. |
| `containerClassName` | `string` | No | Optional class name for the scroll wrapper. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Subcomponents & Utilities

### `TableHeader`

_Component_

Component exported from `src/packages/ui/src/primitives/Table.tsx`.


### `TableBody`

_Component_

Component exported from `src/packages/ui/src/primitives/Table.tsx`.


### `TableFooter`

_Component_

Component exported from `src/packages/ui/src/primitives/Table.tsx`.


### `TableRow`

_Component_

Component exported from `src/packages/ui/src/primitives/Table.tsx`.


### `TableHead`

_Component_

Component exported from `src/packages/ui/src/primitives/Table.tsx`.


### `TableCell`

_Component_

Component exported from `src/packages/ui/src/primitives/Table.tsx`.


### `TableCaption`

_Component_

Component exported from `src/packages/ui/src/primitives/Table.tsx`.


### `DataTable`

_Component_

Generic data table with typed columns, optional sorting, loading and empty states, and keyboard-accessible row actions.


## Types

- `DataTableColumn` — Column definition for a {@link DataTable}.
- `DataTableProps` — Props for the generic DataTable component, including columns, data, row keys, sort state, loading, empty state, and row interaction callbacks.
- `DataTableSort` — Current sort state for a {@link DataTable}.
- `DataTableSortDirection` — Supported sort directions for a {@link DataTable}.
- `TableProps`
