"use client";

import * as React from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, Columns3, Search, X } from "lucide-react";
import { cn } from "../utils/cn";
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
    type DataTableColumn,
    type DataTableSort,
} from "./Table";
import { Button } from "./Button";
import { Badge } from "./Badge";
import { Checkbox } from "./Checkbox";
import { Input } from "./Input";
import { MultiSelect } from "./MultiSelect";
import { Pagination } from "./Pagination";
import { EmptyState } from "./EmptyState";
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "../components/DropdownMenu";

/** Display density options for {@link DataGrid}. */
export type DataGridDensity = "compact" | "default" | "comfortable";

/** Filter option used by select-based column filters in {@link DataGrid}. */
export interface DataGridFilterOption {
    label: string;
    value: string;
}

/** Per-column filter definition for {@link DataGrid}. */
export interface DataGridColumnFilter {
    type: "text" | "select" | "multi-select" | "date-range" | "custom";
    placeholder?: string;
    options?: DataGridFilterOption[];
    /** Custom filter renderer invoked when `type` is `"custom"`. */
    renderFilter?: (context: {
        value: string;
        onChange: (value: string) => void;
        columnKey: string;
    }) => React.ReactNode;
}

/** Column definition for {@link DataGrid}. */
export interface DataGridColumn<Row> extends DataTableColumn<Row> {
    /** Optional pin edge using RTL-safe logical positioning. */
    pinned?: "start" | "end";
    /** Whether the user can hide/show this column. Defaults to true. */
    hideable?: boolean;
    /** Optional column filter control shown in the toolbar filter strip. */
    filter?: DataGridColumnFilter;
    /** Explicit width CSS value (helpful for sticky/pinned columns). */
    width?: number | string;
}

/** Pagination state for {@link DataGrid}. */
export interface DataGridPaginationState {
    /** 1-indexed current page. */
    page: number;
    /** Rows per page. */
    pageSize: number;
}

/**
 * Single serializable state contract for {@link DataGrid}, designed for easy
 * persistence as saved views or wiring to TanStack Query, tRPC, or REST APIs.
 */
export interface DataGridState {
    sort: DataTableSort | null;
    search: string;
    filters: Record<string, string>;
    columnVisibility: Record<string, boolean>;
    density: DataGridDensity;
    pagination: DataGridPaginationState;
}

/** Bulk action rendered in the contextual selection bar when rows are selected. */
export interface DataGridBulkAction<Row> {
    id: string;
    label: string;
    variant?: "primary" | "secondary" | "danger" | "ghost";
    icon?: React.ReactNode;
    onAction: (selectedRows: Row[], selectedIds: string[]) => void;
}

export interface DataGridProps<Row> {
    /** Column definitions in display order. */
    columns: DataGridColumn<Row>[];
    /** Rows to display (or current page rows when `manual` is true). */
    data: Row[];
    /**
     * Stable row key accessor or property name.
     * In `manual` (server-side) mode, prefer deriving IDs from stable row
     * fields rather than the array index so keys stay unique across pages.
     */
    rowKey: keyof Row | ((row: Row, rowIndex: number) => string | number);
    /** Optional alias for function-based `rowKey` (takes precedence when provided). */
    getRowId?: (row: Row, rowIndex: number) => string | number;
    /** Optional table caption. */
    caption?: React.ReactNode;
    /** Controlled unified grid state (for server-side or saved-view wiring). */
    state?: Partial<DataGridState>;
    /** Initial state when uncontrolled. */
    defaultState?: Partial<DataGridState>;
    /** Called whenever sorting, search, filters, visibility, density, or pagination change. */
    onStateChange?: (state: DataGridState) => void;
    /**
     * When true, skips client-side filtering, sorting, and pagination so the
     * consumer can fulfill `state` from a server endpoint.
     */
    manual?: boolean;
    /** Total row count (used for pagination when `manual` is true). */
    totalRows?: number;
    /** Enable debounced global search input in the toolbar. Defaults to true. */
    searchable?: boolean;
    /** Search input placeholder. */
    searchPlaceholder?: string;
    /** Debounce delay in ms for search input. Defaults to 150. */
    searchDebounceMs?: number;
    /** Enable row selection checkboxes (supports Shift+click range selection). */
    selectable?: boolean;
    /** Controlled selected row IDs. */
    selectedRowIds?: string[];
    /** Default selected row IDs when uncontrolled. */
    defaultSelectedRowIds?: string[];
    /** Called whenever row selection changes. */
    onSelectedRowIdsChange?: (ids: string[], selectedRows: Row[]) => void;
    /** Contextual actions shown when one or more rows are selected. */
    bulkActions?: DataGridBulkAction<Row>[];
    /** Enable column visibility toggle menu. Defaults to true. */
    showColumnToggle?: boolean;
    /** Enable density selector (`compact` / `default` / `comfortable`). Defaults to true. */
    showDensityToggle?: boolean;
    /** Enable pagination footer. Defaults to true. */
    showPagination?: boolean;
    /** Loading state. */
    loading?: boolean;
    /** Loading label. */
    loadingLabel?: string;
    /** Custom empty state when zero rows match. */
    emptyState?: React.ReactNode;
    /** Enable optional client-side row windowing for large datasets. */
    virtualized?: boolean;
    /** Estimated row height in px when `virtualized` is enabled. Defaults to 44. */
    estimateRowHeight?: number;
    /** Scroll container height in px when `virtualized` is enabled. Defaults to 420. */
    viewportHeight?: number;
    /** Optional className on the outer container. */
    className?: string;
    /** Accessible label for the grid region. */
    ariaLabel?: string;
}

const DEFAULT_STATE: DataGridState = {
    sort: null,
    search: "",
    filters: {},
    columnVisibility: {},
    density: "default",
    pagination: { page: 1, pageSize: 10 },
};

const DENSITY_CELL_CLASS: Record<DataGridDensity, string> = {
    compact: "px-2.5 py-1.5 text-xs",
    default: "px-3 py-2.5 text-sm",
    comfortable: "px-4 py-3.5 text-sm",
};

const ALIGN_CLASSES: Record<NonNullable<DataTableColumn<unknown>["align"]>, string> = {
    start: "text-start",
    center: "text-center",
    end: "text-end",
};

function mergeState(base: DataGridState, override?: Partial<DataGridState>): DataGridState {
    if (!override) return base;
    return {
        sort: override.sort !== undefined ? override.sort : base.sort,
        search: override.search !== undefined ? override.search : base.search,
        filters: override.filters !== undefined ? override.filters : base.filters,
        columnVisibility:
            override.columnVisibility !== undefined
                ? override.columnVisibility
                : base.columnVisibility,
        density: override.density !== undefined ? override.density : base.density,
        pagination: override.pagination !== undefined ? override.pagination : base.pagination,
    };
}

function getColumnValue<Row>(row: Row, column: DataGridColumn<Row>): unknown {
    if (typeof column.accessor === "function") {
        return column.accessor(row);
    }
    return column.accessor !== undefined ? row[column.accessor] : row[column.key as keyof Row];
}

function compareValues(left: unknown, right: unknown): number {
    if (left == null && right == null) return 0;
    if (left == null) return 1;
    if (right == null) return -1;
    if (typeof left === "number" && typeof right === "number") return left - right;
    if (left instanceof Date && right instanceof Date) return left.getTime() - right.getTime();
    return String(left).localeCompare(String(right), undefined, {
        numeric: true,
        sensitivity: "base",
    });
}

/**
 * Full-featured, accessible SaaS data grid composing `Table`, `Checkbox`,
 * `Input`, `DropdownMenu`, `Pagination`, and `EmptyState` with filtering,
 * pinned columns, column visibility, row selection + bulk actions, density
 * modes, optional virtualization, and a unified server-side state contract.
 */
function DataGrid<Row>({
    columns,
    data,
    rowKey,
    getRowId,
    caption,
    state: controlledState,
    defaultState,
    onStateChange,
    manual = false,
    totalRows,
    searchable = true,
    searchPlaceholder = "Search rows...",
    searchDebounceMs = 150,
    selectable = false,
    selectedRowIds: controlledSelectedIds,
    defaultSelectedRowIds = [],
    onSelectedRowIdsChange,
    bulkActions = [],
    showColumnToggle = true,
    showDensityToggle = true,
    showPagination = true,
    loading = false,
    loadingLabel = "Loading data...",
    emptyState,
    virtualized = false,
    estimateRowHeight = 44,
    viewportHeight = 420,
    className,
    ariaLabel = "Data grid",
}: DataGridProps<Row>) {
    const [uncontrolledState, setUncontrolledState] = React.useState<DataGridState>(() =>
        mergeState(DEFAULT_STATE, defaultState),
    );
    const activeState = React.useMemo(
        () => mergeState(uncontrolledState, controlledState),
        [uncontrolledState, controlledState],
    );
    const stateRef = React.useRef(activeState);
    stateRef.current = activeState;

    const [searchDraft, setSearchDraft] = React.useState(activeState.search);
    React.useEffect(() => {
        setSearchDraft(activeState.search);
    }, [activeState.search]);

    const [uncontrolledSelection, setUncontrolledSelection] =
        React.useState<string[]>(defaultSelectedRowIds);
    const selectedIds = controlledSelectedIds ?? uncontrolledSelection;
    const selectedSet = React.useMemo(() => new Set(selectedIds), [selectedIds]);
    const lastClickedRowIndexRef = React.useRef<number | null>(null);
    const shiftClickRef = React.useRef(false);
    const scrollContainerRef = React.useRef<HTMLDivElement | null>(null);
    const headerRefs = React.useRef<Record<string, HTMLTableCellElement | null>>({});
    const [measuredPinnedWidths, setMeasuredPinnedWidths] = React.useState<Record<string, number>>(
        {},
    );
    const hasMountedRef = React.useRef(false);

    const [announcement, setAnnouncement] = React.useState("");
    const [scrollTop, setScrollTop] = React.useState(0);

    const updateState = React.useCallback(
        (patch: Partial<DataGridState>) => {
            const next = mergeState(stateRef.current, patch);
            stateRef.current = next;
            // Update uncontrolled state for any field not explicitly controlled by `state`.
            setUncontrolledState((prev) => {
                const updated: DataGridState = { ...prev };
                let changed = false;
                if (patch.sort !== undefined && controlledState?.sort === undefined) {
                    updated.sort = patch.sort;
                    changed = true;
                }
                if (patch.search !== undefined && controlledState?.search === undefined) {
                    updated.search = patch.search;
                    changed = true;
                }
                if (patch.filters !== undefined && controlledState?.filters === undefined) {
                    updated.filters = patch.filters;
                    changed = true;
                }
                if (
                    patch.columnVisibility !== undefined &&
                    controlledState?.columnVisibility === undefined
                ) {
                    updated.columnVisibility = patch.columnVisibility;
                    changed = true;
                }
                if (patch.density !== undefined && controlledState?.density === undefined) {
                    updated.density = patch.density;
                    changed = true;
                }
                if (patch.pagination !== undefined && controlledState?.pagination === undefined) {
                    updated.pagination = patch.pagination;
                    changed = true;
                }
                return changed ? updated : prev;
            });
            onStateChange?.(next);
        },
        [controlledState, onStateChange],
    );

    // Debounce global search updates.
    React.useEffect(() => {
        if (searchDraft === stateRef.current.search) return;
        const timer = window.setTimeout(() => {
            updateState({
                search: searchDraft,
                pagination: { ...stateRef.current.pagination, page: 1 },
            });
        }, searchDebounceMs);
        return () => window.clearTimeout(timer);
    }, [searchDebounceMs, searchDraft, updateState]);

    // Map every row reference in `data` to its original index so index-based `rowKey` stays consistent everywhere.
    const originalIndexMap = React.useMemo(() => {
        const map = new Map<Row, number>();
        data.forEach((row, idx) => {
            map.set(row, idx);
        });
        return map;
    }, [data]);

    const resolveRowId = React.useCallback(
        (row: Row, fallbackIndex: number): string => {
            const stableIndex = originalIndexMap.get(row) ?? fallbackIndex;
            if (getRowId) {
                return String(getRowId(row, stableIndex));
            }
            if (typeof rowKey === "function") {
                return String(rowKey(row, stableIndex));
            }
            const value = row[rowKey];
            return typeof value === "string" || typeof value === "number"
                ? String(value)
                : String(stableIndex);
        },
        [getRowId, originalIndexMap, rowKey],
    );

    const visibleColumns = React.useMemo(
        () => columns.filter((col) => activeState.columnVisibility[col.key] !== false),
        [activeState.columnVisibility, columns],
    );

    // Measure actual rendered widths of pinned columns so multiple auto-sized pins align without overlapping.
    React.useLayoutEffect(() => {
        const pinnedCols = visibleColumns.filter(
            (col) => col.pinned === "start" || col.pinned === "end",
        );
        if (pinnedCols.length === 0) return;

        const nextMeasured: Record<string, number> = {};
        let changed = false;
        for (const col of pinnedCols) {
            const el = headerRefs.current[col.key];
            if (!el) continue;
            const rectWidth = el.getBoundingClientRect().width;
            if (rectWidth > 0) {
                const rounded = Math.round(rectWidth);
                nextMeasured[col.key] = rounded;
                if (measuredPinnedWidths[col.key] !== rounded) {
                    changed = true;
                }
            }
        }
        if (changed) {
            setMeasuredPinnedWidths((prev) => ({ ...prev, ...nextMeasured }));
        }
    }, [activeState.density, measuredPinnedWidths, visibleColumns]);

    // Compute cumulative logical offsets for pinned columns (RTL-safe).
    const pinnedOffsets = React.useMemo(() => {
        const SELECTION_COL_WIDTH = 40;
        const DEFAULT_PINNED_WIDTH = 160;
        const toPx = (col: DataGridColumn<Row>): number => {
            const measured = measuredPinnedWidths[col.key];
            if (measured !== undefined && measured > 0) return measured;
            const w = col.width;
            if (typeof w === "number" && Number.isFinite(w) && w > 0) return w;
            if (typeof w === "string") {
                const parsed = Number.parseFloat(w);
                if (Number.isFinite(parsed) && parsed > 0 && w.trim().endsWith("px")) {
                    return parsed;
                }
            }
            return DEFAULT_PINNED_WIDTH;
        };

        const startOffsets: Record<string, number> = {};
        let startCursor = selectable ? SELECTION_COL_WIDTH : 0;
        for (const col of visibleColumns) {
            if (col.pinned === "start") {
                startOffsets[col.key] = startCursor;
                startCursor += toPx(col);
            }
        }

        const endOffsets: Record<string, number> = {};
        let endCursor = 0;
        for (let i = visibleColumns.length - 1; i >= 0; i -= 1) {
            const col = visibleColumns[i];
            if (col?.pinned === "end") {
                endOffsets[col.key] = endCursor;
                endCursor += toPx(col);
            }
        }
        return { startOffsets, endOffsets };
    }, [measuredPinnedWidths, selectable, visibleColumns]);

    const filterableColumns = React.useMemo(
        () => columns.filter((col) => col.filter !== undefined),
        [columns],
    );

    const filteredData = React.useMemo(() => {
        if (manual) return data;
        const normalizedSearch = activeState.search.trim().toLowerCase();
        const activeFilterEntries = Object.entries(activeState.filters).filter(
            ([, val]) => val.trim().length > 0,
        );

        if (!normalizedSearch && activeFilterEntries.length === 0) {
            return data;
        }

        return data.filter((row) => {
            if (activeFilterEntries.length > 0) {
                for (const [colKey, filterVal] of activeFilterEntries) {
                    const col = columns.find((c) => c.key === colKey);
                    if (!col) continue;
                    const raw = getColumnValue(row, col);
                    const cellText = raw == null ? "" : String(raw).toLowerCase();
                    const expected = filterVal.trim().toLowerCase();
                    if (col.filter?.type === "select") {
                        if (cellText !== expected) return false;
                    } else if (col.filter?.type === "multi-select") {
                        const selected = expected
                            .split(",")
                            .map((s) => s.trim())
                            .filter(Boolean);
                        if (selected.length > 0 && !selected.includes(cellText)) return false;
                    } else if (col.filter?.type === "date-range") {
                        const [startRaw = "", endRaw = ""] = filterVal.split("..");
                        const rowTime =
                            raw instanceof Date ? raw.getTime() : Date.parse(String(raw ?? ""));
                        if (Number.isNaN(rowTime)) return false;
                        if (startRaw) {
                            const startTime = Date.parse(startRaw);
                            if (!Number.isNaN(startTime) && rowTime < startTime) return false;
                        }
                        if (endRaw) {
                            const parsedEnd = Date.parse(endRaw);
                            if (!Number.isNaN(parsedEnd)) {
                                // Make bare YYYY-MM-DD end dates inclusive of the entire day.
                                const endTime = /^\d{4}-\d{2}-\d{2}$/.test(endRaw.trim())
                                    ? parsedEnd + 86_399_999
                                    : parsedEnd;
                                if (rowTime > endTime) return false;
                            }
                        }
                    } else if (!cellText.includes(expected)) {
                        return false;
                    }
                }
            }

            if (normalizedSearch) {
                const match = columns.some((col) => {
                    const raw = getColumnValue(row, col);
                    return raw != null && String(raw).toLowerCase().includes(normalizedSearch);
                });
                if (!match) return false;
            }
            return true;
        });
    }, [activeState.filters, activeState.search, columns, data, manual]);

    const sortedData = React.useMemo(() => {
        if (manual || !activeState.sort) return filteredData;
        const sortColumn = columns.find((col) => col.key === activeState.sort?.key);
        if (!sortColumn) return filteredData;
        const dir = activeState.sort.direction === "asc" ? 1 : -1;
        return [...filteredData].sort(
            (a, b) =>
                compareValues(getColumnValue(a, sortColumn), getColumnValue(b, sortColumn)) * dir,
        );
    }, [activeState.sort, columns, filteredData, manual]);

    const totalCount = manual ? (totalRows ?? data.length) : sortedData.length;
    const totalPages = Math.max(
        1,
        Math.ceil(totalCount / Math.max(1, activeState.pagination.pageSize)),
    );
    const safePage = Math.min(Math.max(1, activeState.pagination.page), totalPages);

    const pagedData = React.useMemo(() => {
        if (manual || !showPagination) return sortedData;
        const start = (safePage - 1) * activeState.pagination.pageSize;
        return sortedData.slice(start, start + activeState.pagination.pageSize);
    }, [activeState.pagination.pageSize, manual, safePage, showPagination, sortedData]);

    const rowMap = React.useMemo(() => {
        const map = new Map<string, Row>();
        data.forEach((row, idx) => {
            map.set(resolveRowId(row, idx), row);
        });
        return map;
    }, [data, resolveRowId]);

    const setSelection = React.useCallback(
        (nextIds: string[]) => {
            const unique = Array.from(new Set(nextIds));
            if (controlledSelectedIds === undefined) {
                setUncontrolledSelection(unique);
            }
            const rows = unique
                .map((id) => rowMap.get(id))
                .filter((row): row is Row => row !== undefined);
            onSelectedRowIdsChange?.(unique, rows);
            setAnnouncement(`${unique.length} row${unique.length === 1 ? "" : "s"} selected.`);
        },
        [controlledSelectedIds, onSelectedRowIdsChange, rowMap],
    );

    const pagedRowIds = React.useMemo(
        () => pagedData.map((row, idx) => resolveRowId(row, idx)),
        [pagedData, resolveRowId],
    );
    const allPageSelected =
        pagedRowIds.length > 0 && pagedRowIds.every((id) => selectedSet.has(id));
    const somePageSelected = !allPageSelected && pagedRowIds.some((id) => selectedSet.has(id));

    const toggleSort = (column: DataGridColumn<Row>) => {
        let nextSort: DataTableSort | null;
        if (activeState.sort?.key !== column.key) {
            nextSort = { key: column.key, direction: "asc" };
        } else if (activeState.sort.direction === "asc") {
            nextSort = { key: column.key, direction: "desc" };
        } else {
            nextSort = null;
        }
        updateState({ sort: nextSort });
        const label = typeof column.header === "string" ? column.header : column.key;
        setAnnouncement(
            nextSort
                ? `Sorted by ${label} ${nextSort.direction === "asc" ? "ascending" : "descending"}.`
                : `Cleared sort on ${label}.`,
        );
    };

    const activeFilterPills = Object.entries(activeState.filters).filter(
        ([, value]) => value.trim().length > 0,
    );
    const hasActiveFilters = activeState.search.trim().length > 0 || activeFilterPills.length > 0;

    const clearFilters = () => {
        setSearchDraft("");
        updateState({
            search: "",
            filters: {},
            pagination: { ...activeState.pagination, page: 1 },
        });
        setAnnouncement("Cleared all filters.");
    };

    // Reset shift-click anchor and virtual scroll position when view dataset changes.
    React.useEffect(() => {
        lastClickedRowIndexRef.current = null;
        if (virtualized) {
            setScrollTop(0);
            if (scrollContainerRef.current) {
                scrollContainerRef.current.scrollTop = 0;
            }
        }
    }, [
        activeState.filters,
        activeState.pagination.pageSize,
        activeState.search,
        activeState.sort,
        pagedData.length,
        safePage,
        virtualized,
    ]);

    // Announce filter/search result count changes to screen readers.
    React.useEffect(() => {
        if (!hasMountedRef.current) {
            hasMountedRef.current = true;
            return;
        }
        setAnnouncement(`Showing ${totalCount} matching row${totalCount === 1 ? "" : "s"}.`);
    }, [activeState.filters, activeState.search, totalCount]);

    // Optional lightweight row windowing when `virtualized` is enabled.
    const overscan = 4;
    const totalHeight = pagedData.length * estimateRowHeight;
    const maxStartIndex = Math.max(0, pagedData.length - 1);
    const startIndex =
        virtualized && pagedData.length > 0
            ? Math.min(
                  maxStartIndex,
                  Math.max(0, Math.floor(scrollTop / estimateRowHeight) - overscan),
              )
            : 0;
    const endIndex = virtualized
        ? Math.min(
              pagedData.length,
              Math.max(
                  startIndex,
                  Math.ceil((scrollTop + viewportHeight) / estimateRowHeight) + overscan,
              ),
          )
        : pagedData.length;
    const renderedRows = virtualized ? pagedData.slice(startIndex, endIndex) : pagedData;
    const topSpacerHeight = virtualized ? startIndex * estimateRowHeight : 0;
    const bottomSpacerHeight = virtualized
        ? Math.max(0, totalHeight - endIndex * estimateRowHeight)
        : 0;

    const totalColSpan = Math.max(visibleColumns.length + (selectable ? 1 : 0), 1);
    const selectedRowsList = selectedIds
        .map((id) => rowMap.get(id))
        .filter((row): row is Row => row !== undefined);

    return (
        <section
            role="region"
            aria-label={ariaLabel}
            data-data-grid=""
            data-density={activeState.density}
            className={cn("space-y-3", className)}
        >
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                    {searchable && (
                        <div className="relative w-60 max-w-full">
                            <Search
                                aria-hidden="true"
                                className="pointer-events-none absolute start-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground"
                            />
                            <Input
                                type="search"
                                value={searchDraft}
                                onChange={(event) => setSearchDraft(event.target.value)}
                                placeholder={searchPlaceholder}
                                aria-label={searchPlaceholder}
                                inputSize="sm"
                                className="ps-8"
                            />
                        </div>
                    )}

                    {filterableColumns.map((col) => {
                        const filter = col.filter!;
                        const colLabel = typeof col.header === "string" ? col.header : col.key;
                        const currentVal = activeState.filters[col.key] ?? "";

                        if (filter.type === "multi-select") {
                            const selectedValues = currentVal
                                ? currentVal.split(",").filter(Boolean)
                                : [];
                            return (
                                <div key={col.key} className="w-48">
                                    <MultiSelect
                                        options={filter.options ?? []}
                                        value={selectedValues}
                                        placeholder={filter.placeholder ?? `Filter ${colLabel}...`}
                                        inputLabel={`Filter by ${colLabel}`}
                                        onChange={(nextValues) => {
                                            updateState({
                                                filters: {
                                                    ...activeState.filters,
                                                    [col.key]: nextValues.join(","),
                                                },
                                                pagination: {
                                                    ...activeState.pagination,
                                                    page: 1,
                                                },
                                            });
                                        }}
                                    />
                                </div>
                            );
                        }

                        if (filter.type === "date-range") {
                            const [startVal = "", endVal = ""] = currentVal.split("..");
                            const updateRange = (nextStart: string, nextEnd: string) => {
                                const encoded =
                                    nextStart || nextEnd ? `${nextStart}..${nextEnd}` : "";
                                updateState({
                                    filters: {
                                        ...activeState.filters,
                                        [col.key]: encoded,
                                    },
                                    pagination: { ...activeState.pagination, page: 1 },
                                });
                            };
                            return (
                                <div
                                    key={col.key}
                                    role="group"
                                    aria-label={`Filter by ${colLabel} date range`}
                                    className="flex items-center gap-1"
                                >
                                    <input
                                        type="date"
                                        aria-label={`${colLabel} start date`}
                                        value={startVal}
                                        onChange={(event) =>
                                            updateRange(event.target.value, endVal)
                                        }
                                        className="h-8 rounded-md border border-border bg-surface px-2 text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                                    />
                                    <span className="text-xs text-muted-foreground">–</span>
                                    <input
                                        type="date"
                                        aria-label={`${colLabel} end date`}
                                        value={endVal}
                                        onChange={(event) =>
                                            updateRange(startVal, event.target.value)
                                        }
                                        className="h-8 rounded-md border border-border bg-surface px-2 text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                                    />
                                </div>
                            );
                        }

                        if (filter.type === "custom" && filter.renderFilter) {
                            return (
                                <React.Fragment key={col.key}>
                                    {filter.renderFilter({
                                        value: currentVal,
                                        columnKey: col.key,
                                        onChange: (nextVal) =>
                                            updateState({
                                                filters: {
                                                    ...activeState.filters,
                                                    [col.key]: nextVal,
                                                },
                                                pagination: {
                                                    ...activeState.pagination,
                                                    page: 1,
                                                },
                                            }),
                                    })}
                                </React.Fragment>
                            );
                        }

                        if (filter.type === "select") {
                            return (
                                <select
                                    key={col.key}
                                    aria-label={`Filter by ${colLabel}`}
                                    value={currentVal}
                                    onChange={(event) => {
                                        const nextFilters = {
                                            ...activeState.filters,
                                            [col.key]: event.target.value,
                                        };
                                        updateState({
                                            filters: nextFilters,
                                            pagination: { ...activeState.pagination, page: 1 },
                                        });
                                    }}
                                    className="h-8 rounded-md border border-border bg-surface px-2.5 text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                                >
                                    <option value="">All {colLabel}</option>
                                    {(filter.options ?? []).map((opt) => (
                                        <option key={opt.value} value={opt.value}>
                                            {opt.label}
                                        </option>
                                    ))}
                                </select>
                            );
                        }

                        return (
                            <Input
                                key={col.key}
                                type="text"
                                inputSize="sm"
                                value={currentVal}
                                placeholder={filter.placeholder ?? `Filter ${colLabel}...`}
                                aria-label={`Filter by ${colLabel}`}
                                onChange={(event) => {
                                    const nextFilters = {
                                        ...activeState.filters,
                                        [col.key]: event.target.value,
                                    };
                                    updateState({
                                        filters: nextFilters,
                                        pagination: { ...activeState.pagination, page: 1 },
                                    });
                                }}
                                className="w-36"
                            />
                        );
                    })}

                    {hasActiveFilters && (
                        <Button size="xs" priority="ghost" onClick={clearFilters}>
                            <X aria-hidden="true" className="me-1 h-3 w-3" />
                            Clear filters
                        </Button>
                    )}
                </div>

                <div className="flex items-center gap-2">
                    {showDensityToggle && (
                        <div
                            role="group"
                            aria-label="Table density"
                            className="inline-flex overflow-hidden rounded-md border border-border"
                        >
                            {(["compact", "default", "comfortable"] as const).map((mode) => (
                                <button
                                    key={mode}
                                    type="button"
                                    aria-pressed={activeState.density === mode}
                                    onClick={() => updateState({ density: mode })}
                                    className={cn(
                                        "px-2 py-1 text-xs capitalize transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-500",
                                        activeState.density === mode
                                            ? "bg-primary-50 font-semibold text-primary-700 dark:bg-primary-950/50 dark:text-primary-300"
                                            : "bg-surface text-muted-foreground hover:text-foreground",
                                    )}
                                >
                                    {mode}
                                </button>
                            ))}
                        </div>
                    )}

                    {showColumnToggle && (
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button size="xs" priority="secondary">
                                    <Columns3 aria-hidden="true" className="me-1 h-3.5 w-3.5" />
                                    Columns
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-44">
                                <DropdownMenuLabel>Toggle columns</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                {columns
                                    .filter((col) => col.hideable !== false)
                                    .map((col) => {
                                        const label =
                                            typeof col.header === "string" ? col.header : col.key;
                                        const visible =
                                            activeState.columnVisibility[col.key] !== false;
                                        return (
                                            <DropdownMenuCheckboxItem
                                                key={col.key}
                                                checked={visible}
                                                onCheckedChange={(checked) => {
                                                    updateState({
                                                        columnVisibility: {
                                                            ...activeState.columnVisibility,
                                                            [col.key]: Boolean(checked),
                                                        },
                                                    });
                                                }}
                                            >
                                                {label}
                                            </DropdownMenuCheckboxItem>
                                        );
                                    })}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    )}
                </div>
            </div>

            {/* Active filter pills */}
            {activeFilterPills.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5" aria-label="Active filters">
                    {activeFilterPills.map(([key, value]) => {
                        const col = columns.find((c) => c.key === key);
                        const label = typeof col?.header === "string" ? col.header : key;
                        return (
                            <Badge key={key} variant="secondary" className="gap-1 pe-1">
                                <span>
                                    {label}: {value}
                                </span>
                                <button
                                    type="button"
                                    aria-label={`Remove ${label} filter`}
                                    onClick={() => {
                                        const nextFilters = { ...activeState.filters };
                                        delete nextFilters[key];
                                        updateState({
                                            filters: nextFilters,
                                            pagination: { ...activeState.pagination, page: 1 },
                                        });
                                    }}
                                    className="rounded-full p-0.5 hover:bg-[var(--ui-color-neutral-300)]/60 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-500"
                                >
                                    <X aria-hidden="true" className="h-3 w-3" />
                                </button>
                            </Badge>
                        );
                    })}
                </div>
            )}

            {/* Contextual bulk action bar */}
            {selectable && selectedIds.length > 0 && (
                <div
                    role="region"
                    aria-label="Bulk actions"
                    data-bulk-action-bar=""
                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-primary-200 bg-primary-50 px-3 py-2 text-sm dark:border-primary-800 dark:bg-primary-950/40"
                >
                    <div className="flex items-center gap-2 font-medium text-primary-900 dark:text-primary-100">
                        <span>{selectedIds.length} selected</span>
                        <Button size="xs" priority="ghost" onClick={() => setSelection([])}>
                            Clear selection
                        </Button>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                        {bulkActions.map((action) => (
                            <Button
                                key={action.id}
                                size="xs"
                                priority={action.variant ?? "secondary"}
                                onClick={() => action.onAction(selectedRowsList, selectedIds)}
                            >
                                {action.icon ? (
                                    <span aria-hidden="true" className="me-1">
                                        {action.icon}
                                    </span>
                                ) : null}
                                {action.label}
                            </Button>
                        ))}
                    </div>
                </div>
            )}

            {/* Grid table */}
            <div
                ref={scrollContainerRef}
                className={cn(
                    "overflow-auto rounded-lg border border-border",
                    virtualized && "relative",
                )}
                style={virtualized ? { maxHeight: `${viewportHeight}px` } : undefined}
                onScroll={
                    virtualized ? (event) => setScrollTop(event.currentTarget.scrollTop) : undefined
                }
            >
                <Table>
                    {caption ? <TableCaption>{caption}</TableCaption> : null}
                    <TableHeader className={cn(virtualized && "sticky top-0 z-10 bg-surface")}>
                        <TableRow>
                            {selectable && (
                                <TableHead
                                    style={{ width: 40, minWidth: 40 }}
                                    className="w-10 sticky start-0 z-20 bg-surface"
                                >
                                    <Checkbox
                                        aria-label="Select all rows on current page"
                                        checked={
                                            allPageSelected
                                                ? true
                                                : somePageSelected
                                                  ? "indeterminate"
                                                  : false
                                        }
                                        onCheckedChange={(checked) => {
                                            if (checked) {
                                                setSelection([...selectedIds, ...pagedRowIds]);
                                            } else {
                                                const pageSet = new Set(pagedRowIds);
                                                setSelection(
                                                    selectedIds.filter((id) => !pageSet.has(id)),
                                                );
                                            }
                                        }}
                                    />
                                </TableHead>
                            )}
                            {visibleColumns.map((column) => {
                                const isSorted = activeState.sort?.key === column.key;
                                const ariaSort = column.sortable
                                    ? isSorted
                                        ? activeState.sort?.direction === "asc"
                                            ? "ascending"
                                            : "descending"
                                        : "none"
                                    : undefined;
                                const align = column.align ?? "start";
                                const pinnedClass =
                                    column.pinned === "start" || column.pinned === "end"
                                        ? "sticky z-20 bg-surface"
                                        : undefined;
                                const pinnedStyle: React.CSSProperties | undefined =
                                    column.pinned === "start"
                                        ? {
                                              insetInlineStart: `${pinnedOffsets.startOffsets[column.key] ?? 0}px`,
                                          }
                                        : column.pinned === "end"
                                          ? {
                                                insetInlineEnd: `${pinnedOffsets.endOffsets[column.key] ?? 0}px`,
                                            }
                                          : undefined;

                                return (
                                    <TableHead
                                        key={column.key}
                                        ref={
                                            column.pinned === "start" || column.pinned === "end"
                                                ? (el) => {
                                                      headerRefs.current[column.key] = el;
                                                  }
                                                : undefined
                                        }
                                        aria-sort={ariaSort}
                                        style={{
                                            ...(column.width !== undefined
                                                ? { width: column.width }
                                                : {}),
                                            ...pinnedStyle,
                                        }}
                                        className={cn(
                                            ALIGN_CLASSES[align],
                                            pinnedClass,
                                            column.headerClassName,
                                        )}
                                    >
                                        {column.sortable ? (
                                            <button
                                                type="button"
                                                onClick={() => toggleSort(column)}
                                                aria-label={`Sort by ${
                                                    typeof column.header === "string"
                                                        ? column.header
                                                        : column.key
                                                }`}
                                                className="inline-flex items-center gap-1 rounded-sm font-semibold hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                                            >
                                                <span>{column.header}</span>
                                                {isSorted ? (
                                                    activeState.sort?.direction === "asc" ? (
                                                        <ArrowUp
                                                            aria-hidden="true"
                                                            className="h-3.5 w-3.5"
                                                        />
                                                    ) : (
                                                        <ArrowDown
                                                            aria-hidden="true"
                                                            className="h-3.5 w-3.5"
                                                        />
                                                    )
                                                ) : (
                                                    <ArrowUpDown
                                                        aria-hidden="true"
                                                        className="h-3.5 w-3.5 opacity-60"
                                                    />
                                                )}
                                            </button>
                                        ) : (
                                            column.header
                                        )}
                                    </TableHead>
                                );
                            })}
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell colSpan={totalColSpan} className="py-10 text-center">
                                    <span role="status" className="text-sm text-muted-foreground">
                                        {loadingLabel}
                                    </span>
                                </TableCell>
                            </TableRow>
                        ) : renderedRows.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={totalColSpan} className="py-8">
                                    {emptyState ?? (
                                        <EmptyState
                                            size="sm"
                                            title="No matching rows"
                                            description="Try adjusting your search or filter criteria."
                                            action={
                                                hasActiveFilters ? (
                                                    <Button
                                                        size="xs"
                                                        priority="secondary"
                                                        onClick={clearFilters}
                                                    >
                                                        Clear filters
                                                    </Button>
                                                ) : undefined
                                            }
                                        />
                                    )}
                                </TableCell>
                            </TableRow>
                        ) : (
                            <>
                                {topSpacerHeight > 0 && (
                                    <tr aria-hidden="true">
                                        <td
                                            colSpan={totalColSpan}
                                            style={{ height: `${topSpacerHeight}px`, padding: 0 }}
                                        />
                                    </tr>
                                )}
                                {renderedRows.map((row, localIdx) => {
                                    const rowIndex = startIndex + localIdx;
                                    const rowId = resolveRowId(row, rowIndex);
                                    const isSelected = selectedSet.has(rowId);
                                    return (
                                        <TableRow
                                            key={rowId}
                                            data-state={isSelected ? "selected" : undefined}
                                        >
                                            {selectable && (
                                                <TableCell
                                                    style={{ width: 40, minWidth: 40 }}
                                                    className={cn(
                                                        "w-10 sticky start-0 z-10 bg-surface",
                                                        DENSITY_CELL_CLASS[activeState.density],
                                                    )}
                                                >
                                                    <Checkbox
                                                        aria-label={`Select row ${rowId}`}
                                                        checked={isSelected}
                                                        onClick={(event) => {
                                                            shiftClickRef.current = event.shiftKey;
                                                        }}
                                                        onCheckedChange={(checked) => {
                                                            const isShift = shiftClickRef.current;
                                                            shiftClickRef.current = false;
                                                            if (
                                                                isShift &&
                                                                lastClickedRowIndexRef.current !==
                                                                    null
                                                            ) {
                                                                const from = Math.min(
                                                                    lastClickedRowIndexRef.current,
                                                                    rowIndex,
                                                                );
                                                                const to = Math.max(
                                                                    lastClickedRowIndexRef.current,
                                                                    rowIndex,
                                                                );
                                                                const rangeIds = pagedRowIds.slice(
                                                                    from,
                                                                    to + 1,
                                                                );
                                                                if (checked) {
                                                                    setSelection([
                                                                        ...selectedIds,
                                                                        ...rangeIds,
                                                                    ]);
                                                                } else {
                                                                    const rangeSet = new Set(
                                                                        rangeIds,
                                                                    );
                                                                    setSelection(
                                                                        selectedIds.filter(
                                                                            (id) =>
                                                                                !rangeSet.has(id),
                                                                        ),
                                                                    );
                                                                }
                                                            } else if (checked) {
                                                                setSelection([
                                                                    ...selectedIds,
                                                                    rowId,
                                                                ]);
                                                            } else {
                                                                setSelection(
                                                                    selectedIds.filter(
                                                                        (id) => id !== rowId,
                                                                    ),
                                                                );
                                                            }
                                                            lastClickedRowIndexRef.current =
                                                                rowIndex;
                                                        }}
                                                    />
                                                </TableCell>
                                            )}
                                            {visibleColumns.map((column) => {
                                                const align = column.align ?? "start";
                                                const pinnedClass =
                                                    column.pinned === "start" ||
                                                    column.pinned === "end"
                                                        ? "sticky z-10 bg-surface"
                                                        : undefined;
                                                const pinnedStyle: React.CSSProperties | undefined =
                                                    column.pinned === "start"
                                                        ? {
                                                              insetInlineStart: `${pinnedOffsets.startOffsets[column.key] ?? 0}px`,
                                                          }
                                                        : column.pinned === "end"
                                                          ? {
                                                                insetInlineEnd: `${pinnedOffsets.endOffsets[column.key] ?? 0}px`,
                                                            }
                                                          : undefined;
                                                return (
                                                    <TableCell
                                                        key={column.key}
                                                        style={pinnedStyle}
                                                        className={cn(
                                                            DENSITY_CELL_CLASS[activeState.density],
                                                            ALIGN_CLASSES[align],
                                                            pinnedClass,
                                                            column.className,
                                                        )}
                                                    >
                                                        {column.cell
                                                            ? column.cell(row, rowIndex)
                                                            : (getColumnValue(
                                                                  row,
                                                                  column,
                                                              ) as React.ReactNode)}
                                                    </TableCell>
                                                );
                                            })}
                                        </TableRow>
                                    );
                                })}
                                {bottomSpacerHeight > 0 && (
                                    <tr aria-hidden="true">
                                        <td
                                            colSpan={totalColSpan}
                                            style={{
                                                height: `${bottomSpacerHeight}px`,
                                                padding: 0,
                                            }}
                                        />
                                    </tr>
                                )}
                            </>
                        )}
                    </TableBody>
                </Table>
            </div>

            {/* Pagination footer */}
            {showPagination && (
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                    <span>
                        {totalCount} row{totalCount === 1 ? "" : "s"}
                    </span>
                    <Pagination
                        page={safePage}
                        pageCount={totalPages}
                        onPageChange={(nextPage) =>
                            updateState({
                                pagination: { ...activeState.pagination, page: nextPage },
                            })
                        }
                    />
                </div>
            )}

            <div role="status" aria-live="polite" className="sr-only">
                {announcement}
            </div>
        </section>
    );
}

DataGrid.displayName = "DataGrid";

export { DataGrid };
