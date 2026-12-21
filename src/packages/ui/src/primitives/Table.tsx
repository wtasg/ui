"use client";

import * as React from "react";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { cn } from "../utils/cn";

export interface TableProps extends React.TableHTMLAttributes<HTMLTableElement> {
    /** Optional class name for the responsive overflow wrapper. */
    containerClassName?: string;
}

/**
 * Semantic table with a horizontally scrollable wrapper.
 */
const Table = React.forwardRef<HTMLTableElement, TableProps>(
    ({ className, containerClassName, ...props }, ref) => (
        <div className={cn("relative w-full overflow-auto", containerClassName)}>
            <table
                ref={ref}
                className={cn("w-full caption-bottom text-sm", className)}
                {...props}
            />
        </div>
    ),
);
Table.displayName = "Table";

const TableHeader = React.forwardRef<
    HTMLTableSectionElement,
    React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
    <thead ref={ref} className={cn("[&_tr]:border-b", className)} {...props} />
));
TableHeader.displayName = "TableHeader";

const TableBody = React.forwardRef<
    HTMLTableSectionElement,
    React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
    <tbody ref={ref} className={cn("[&_tr:last-child]:border-0", className)} {...props} />
));
TableBody.displayName = "TableBody";

const TableFooter = React.forwardRef<
    HTMLTableSectionElement,
    React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
    <tfoot
        ref={ref}
        className={cn("border-t bg-surface-muted font-medium [&>tr]:last:border-b-0", className)}
        {...props}
    />
));
TableFooter.displayName = "TableFooter";

const TableRow = React.forwardRef<HTMLTableRowElement, React.HTMLAttributes<HTMLTableRowElement>>(
    ({ className, ...props }, ref) => (
        <tr
            ref={ref}
            className={cn(
                "border-b border-border transition-colors hover:bg-surface-muted/50 data-[state=selected]:bg-surface-muted",
                className,
            )}
            {...props}
        />
    ),
);
TableRow.displayName = "TableRow";

const TableHead = React.forwardRef<
    HTMLTableCellElement,
    React.ThHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
    <th
        ref={ref}
        className={cn(
            "h-10 whitespace-nowrap px-3 text-start align-middle text-xs font-semibold uppercase tracking-wide text-muted-foreground",
            className,
        )}
        {...props}
    />
));
TableHead.displayName = "TableHead";

const TableCell = React.forwardRef<
    HTMLTableCellElement,
    React.TdHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
    <td ref={ref} className={cn("px-3 py-2.5 align-middle", className)} {...props} />
));
TableCell.displayName = "TableCell";

const TableCaption = React.forwardRef<
    HTMLTableCaptionElement,
    React.HTMLAttributes<HTMLTableCaptionElement>
>(({ className, ...props }, ref) => (
    <caption ref={ref} className={cn("mt-4 text-sm text-muted-foreground", className)} {...props} />
));
TableCaption.displayName = "TableCaption";

/** Supported sort directions for a {@link DataTable}. */
export type DataTableSortDirection = "asc" | "desc";

/** Current sort state for a {@link DataTable}. */
export interface DataTableSort {
    /** Column key that is currently sorted. */
    key: string;
    /** Sort direction. */
    direction: DataTableSortDirection;
}

/** Column definition for a {@link DataTable}. */
export interface DataTableColumn<Row> {
    /** Stable column key, also used as the default row accessor. */
    key: string;
    /** Header content. */
    header: React.ReactNode;
    /** Accessor used when no custom `cell` renderer is supplied. */
    accessor?: keyof Row | ((row: Row) => React.ReactNode);
    /** Custom cell renderer. */
    cell?: (row: Row, rowIndex: number) => React.ReactNode;
    /** Enables sorting controls for this column. */
    sortable?: boolean;
    /** Cell alignment. Defaults to `"start"`. */
    align?: "start" | "center" | "end";
    /** Optional class applied to body cells. */
    className?: string;
    /** Optional class applied to header cells. */
    headerClassName?: string;
}

export interface DataTableProps<Row> extends Omit<
    React.HTMLAttributes<HTMLTableElement>,
    "children"
> {
    /** Column definitions in display order. */
    columns: DataTableColumn<Row>[];
    /** Rows to display. */
    data: Row[];
    /** Stable row key accessor or property name. */
    rowKey: keyof Row | ((row: Row, rowIndex: number) => React.Key);
    /** Optional table caption. */
    caption?: React.ReactNode;
    /** Custom empty state content. Defaults to a short status message. */
    emptyState?: React.ReactNode;
    /** Shows a loading row while data is being fetched. */
    loading?: boolean;
    /** Loading row message. */
    loadingLabel?: string;
    /** Controlled sort state. */
    sort?: DataTableSort | null;
    /** Initial sort state for uncontrolled tables. */
    defaultSort?: DataTableSort | null;
    /** Called when the user requests a new sort order. */
    onSortChange?: (sort: DataTableSort | null) => void;
    /** Makes rows clickable. */
    onRowClick?: (row: Row, rowIndex: number) => void;
    /** Optional row class name callback. */
    rowClassName?: (row: Row, rowIndex: number) => string | undefined;
    /** Optional class name for the scroll wrapper. */
    containerClassName?: string;
}

const alignClasses: Record<NonNullable<DataTableColumn<unknown>["align"]>, string> = {
    start: "text-start",
    center: "text-center",
    end: "text-end",
};

const INTERACTIVE_DESCENDANT_SELECTOR =
    'a[href], button, input, select, textarea, [role="button"], [role="link"], [contenteditable="true"]';

function isInteractiveDescendant(target: EventTarget | null, currentTarget: EventTarget | null) {
    if (!(target instanceof Element) || !(currentTarget instanceof Element)) {
        return false;
    }
    const interactiveAncestor = target.closest(INTERACTIVE_DESCENDANT_SELECTOR);
    return interactiveAncestor !== null && interactiveAncestor !== currentTarget;
}

function compareSortValues(left: unknown, right: unknown): number {
    if (left == null && right == null) {
        return 0;
    }
    if (left == null) {
        return 1;
    }
    if (right == null) {
        return -1;
    }
    if (typeof left === "number" && typeof right === "number") {
        return left - right;
    }
    if (left instanceof Date && right instanceof Date) {
        return left.getTime() - right.getTime();
    }
    return String(left).localeCompare(String(right), undefined, {
        numeric: true,
        sensitivity: "base",
    });
}

/**
 * Generic data table with typed columns, optional sorting, loading and empty
 * states, and keyboard-accessible row actions.
 */
function DataTable<Row>({
    columns,
    data,
    rowKey,
    caption,
    emptyState,
    loading = false,
    loadingLabel = "Loading data...",
    sort,
    defaultSort = null,
    onSortChange,
    onRowClick,
    rowClassName,
    className,
    containerClassName,
    ...props
}: DataTableProps<Row>) {
    const [internalSort, setInternalSort] = React.useState<DataTableSort | null>(defaultSort);
    const activeSort = sort !== undefined ? sort : internalSort;

    const displayedData = React.useMemo(() => {
        if (sort !== undefined || !activeSort) {
            return data;
        }
        const sortColumn = columns.find((column) => column.key === activeSort.key);
        if (!sortColumn) {
            return data;
        }
        const getSortValue = (row: Row): unknown => {
            if (typeof sortColumn.accessor === "function") {
                return sortColumn.accessor(row);
            }
            return sortColumn.accessor !== undefined
                ? row[sortColumn.accessor]
                : row[sortColumn.key as keyof Row];
        };
        const direction = activeSort.direction === "asc" ? 1 : -1;
        return [...data].sort(
            (left, right) => compareSortValues(getSortValue(left), getSortValue(right)) * direction,
        );
    }, [activeSort, columns, data, sort]);

    const resolveRowKey = (row: Row, rowIndex: number): React.Key => {
        if (typeof rowKey === "function") {
            return rowKey(row, rowIndex);
        }
        const value = row[rowKey];
        return typeof value === "string" || typeof value === "number" ? value : rowIndex;
    };

    const resolveCell = (column: DataTableColumn<Row>, row: Row, rowIndex: number) => {
        if (column.cell) {
            return column.cell(row, rowIndex);
        }
        if (typeof column.accessor === "function") {
            return column.accessor(row);
        }
        const value =
            column.accessor !== undefined ? row[column.accessor] : row[column.key as keyof Row];
        return value as React.ReactNode;
    };

    const toggleSort = (column: DataTableColumn<Row>) => {
        let nextSort: DataTableSort | null;
        if (activeSort?.key !== column.key) {
            nextSort = { key: column.key, direction: "asc" };
        } else if (activeSort.direction === "asc") {
            nextSort = { key: column.key, direction: "desc" };
        } else {
            nextSort = null;
        }

        if (sort === undefined) {
            setInternalSort(nextSort);
        }
        onSortChange?.(nextSort);
    };

    const interactive = Boolean(onRowClick);
    const columnCount = Math.max(columns.length, 1);

    return (
        <Table className={className} containerClassName={containerClassName} {...props}>
            {caption ? <TableCaption>{caption}</TableCaption> : null}
            <TableHeader>
                <TableRow>
                    {columns.map((column) => {
                        const isSorted = activeSort?.key === column.key;
                        const sortDirection = isSorted
                            ? activeSort.direction === "asc"
                                ? "ascending"
                                : "descending"
                            : "none";
                        const align = column.align ?? "start";

                        return (
                            <TableHead
                                key={column.key}
                                aria-sort={column.sortable ? sortDirection : undefined}
                                className={cn(alignClasses[align], column.headerClassName)}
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
                                        className="inline-flex items-center gap-1.5 rounded-sm font-semibold transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
                                    >
                                        <span>{column.header}</span>
                                        {isSorted ? (
                                            activeSort.direction === "asc" ? (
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
                        <TableCell colSpan={columnCount} className="py-10 text-center">
                            <span role="status" className="text-sm text-muted-foreground">
                                {loadingLabel}
                            </span>
                        </TableCell>
                    </TableRow>
                ) : displayedData.length === 0 ? (
                    <TableRow>
                        <TableCell colSpan={columnCount} className="py-10 text-center">
                            {emptyState ?? (
                                <span role="status" className="text-sm text-muted-foreground">
                                    No results found.
                                </span>
                            )}
                        </TableCell>
                    </TableRow>
                ) : (
                    displayedData.map((row, rowIndex) => (
                        <TableRow
                            key={resolveRowKey(row, rowIndex)}
                            tabIndex={interactive ? 0 : undefined}
                            onClick={
                                onRowClick
                                    ? (event) => {
                                          if (
                                              isInteractiveDescendant(
                                                  event.target,
                                                  event.currentTarget,
                                              )
                                          ) {
                                              return;
                                          }
                                          onRowClick(row, rowIndex);
                                      }
                                    : undefined
                            }
                            onKeyDown={
                                onRowClick
                                    ? (event) => {
                                          if (
                                              isInteractiveDescendant(
                                                  event.target,
                                                  event.currentTarget,
                                              )
                                          ) {
                                              return;
                                          }
                                          if (event.key === "Enter" || event.key === " ") {
                                              event.preventDefault();
                                              onRowClick(row, rowIndex);
                                          }
                                      }
                                    : undefined
                            }
                            className={cn(
                                interactive &&
                                    "cursor-pointer focus-visible:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-500",
                                rowClassName?.(row, rowIndex),
                            )}
                        >
                            {columns.map((column) => {
                                const align = column.align ?? "start";
                                return (
                                    <TableCell
                                        key={column.key}
                                        className={cn(alignClasses[align], column.className)}
                                    >
                                        {resolveCell(column, row, rowIndex)}
                                    </TableCell>
                                );
                            })}
                        </TableRow>
                    ))
                )}
            </TableBody>
        </Table>
    );
}

DataTable.displayName = "DataTable";

export {
    Table,
    TableHeader,
    TableBody,
    TableFooter,
    TableRow,
    TableHead,
    TableCell,
    TableCaption,
    DataTable,
};
