# DataGrid Component

**Status:** Stable

Full-featured, accessible SaaS data grid composing \`Table\`, \`Checkbox\`, \`Input\`, \`DropdownMenu\`, \`Pagination\`, and \`EmptyState\` with filtering, pinned columns, column visibility, row selection + bulk actions, density modes, optional virtualization, and a unified server-side state contract.

## Props

### `DataGrid`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `columns` | `DataGridColumn<Row>[]` | Yes | Column definitions in display order. |
| `data` | `Row[]` | Yes | Rows to display (or current page rows when \`manual\` is true). |
| `rowKey` | `keyof Row \| ((row: Row, rowIndex: number) => string \| number)` | Yes | Stable row key accessor or property name. In \`manual\` (server-side) mode, prefer deriving IDs from stable row fields rather than the array index so keys stay unique across pages. |
| `getRowId` | `((row: Row, rowIndex: number) => string \| number)` | No | Optional alias for function-based \`rowKey\` (takes precedence when provided). |
| `caption` | `ReactNode` | No | Optional table caption. |
| `state` | `Partial<DataGridState>` | No | Controlled unified grid state (for server-side or saved-view wiring). |
| `defaultState` | `Partial<DataGridState>` | No | Initial state when uncontrolled. |
| `onStateChange` | `((state: DataGridState) => void)` | No | Called whenever sorting, search, filters, visibility, density, or pagination change. |
| `manual` | `boolean` | No | When true, skips client-side filtering, sorting, and pagination so the consumer can fulfill \`state\` from a server endpoint. |
| `totalRows` | `number` | No | Total row count (used for pagination when \`manual\` is true). |
| `searchable` | `boolean` | No | Enable debounced global search input in the toolbar. Defaults to true. |
| `searchPlaceholder` | `string` | No | Search input placeholder. |
| `searchDebounceMs` | `number` | No | Debounce delay in ms for search input. Defaults to 150. |
| `selectable` | `boolean` | No | Enable row selection checkboxes (supports Shift+click range selection). |
| `selectedRowIds` | `string[]` | No | Controlled selected row IDs. |
| `defaultSelectedRowIds` | `string[]` | No | Default selected row IDs when uncontrolled. |
| `onSelectedRowIdsChange` | `((ids: string[], selectedRows: Row[]) => void)` | No | Called whenever row selection changes. |
| `bulkActions` | `DataGridBulkAction<Row>[]` | No | Contextual actions shown when one or more rows are selected. |
| `showColumnToggle` | `boolean` | No | Enable column visibility toggle menu. Defaults to true. |
| `showDensityToggle` | `boolean` | No | Enable density selector (\`compact\` / \`default\` / \`comfortable\`). Defaults to true. |
| `showPagination` | `boolean` | No | Enable pagination footer. Defaults to true. |
| `loading` | `boolean` | No | Loading state. |
| `loadingLabel` | `string` | No | Loading label. |
| `emptyState` | `ReactNode` | No | Custom empty state when zero rows match. |
| `virtualized` | `boolean` | No | Enable optional client-side row windowing for large datasets. |
| `estimateRowHeight` | `number` | No | Estimated row height in px when \`virtualized\` is enabled. Defaults to 44. |
| `viewportHeight` | `number` | No | Scroll container height in px when \`virtualized\` is enabled. Defaults to 420. |
| `className` | `string` | No | Optional className on the outer container. |
| `ariaLabel` | `string` | No | Accessible label for the grid region. |

## Types

- `DataGridBulkAction` — Bulk action rendered in the contextual selection bar when rows are selected.
- `DataGridColumn` — Column definition for {@link DataGrid}.
- `DataGridColumnFilter` — Per-column filter definition for {@link DataGrid}.
- `DataGridDensity` — Display density options for {@link DataGrid}.
- `DataGridFilterOption` — Filter option used by select-based column filters in {@link DataGrid}.
- `DataGridPaginationState` — Pagination state for {@link DataGrid}.
- `DataGridProps`
- `DataGridState` — Single serializable state contract for {@link DataGrid}, designed for easy persistence as saved views or wiring to TanStack Query, tRPC, or REST APIs.
