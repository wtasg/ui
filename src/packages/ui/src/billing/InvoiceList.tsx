"use client";

import * as React from "react";
import { cn } from "../utils/cn";
import { sanitizeLinkHref } from "../utils/url";
import { Badge, type BadgeProps } from "../primitives/Badge";
import { Button } from "../primitives/Button";
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "../primitives/Table";
import { formatBillingDate, formatCurrency } from "./BillingFormatters";

/** Stripe invoice lifecycle statuses displayed by {@link InvoiceList}. */
export type InvoiceStatus = "paid" | "open" | "draft" | "void" | "uncollectible";

/** Invoice row rendered inside {@link InvoiceList}. */
export interface InvoiceRecord {
    /** Stable invoice identifier. */
    id: string;
    /** Human-readable invoice number. Falls back to `id` when omitted. */
    number?: string;
    /** Issue date. */
    date: string | number | Date;
    /** Invoice total in major currency units. */
    amount: number;
    /** ISO 4217 currency code. Defaults to the list currency or `"USD"`. */
    currency?: string;
    /** Current invoice status. */
    status: InvoiceStatus;
    /** Optional description or line-item summary. */
    description?: React.ReactNode;
    /** Stripe-hosted invoice page URL. Unsafe URLs are not linked. */
    hostedUrl?: string;
    /** Invoice PDF URL. Unsafe URLs are not linked. */
    pdfUrl?: string;
}

export interface InvoiceListProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Invoices to display, typically newest first. */
    invoices: InvoiceRecord[];
    /** Table caption. Defaults to `"Invoices"`. */
    caption?: React.ReactNode;
    /** Default currency for invoices without one. Defaults to `"USD"`. */
    currency?: string;
    /** Locale used for dates and currency. Defaults to `"en-US"`. */
    locale?: string;
    /** Shows a loading row instead of invoice rows. */
    loading?: boolean;
    /** Loading row label. Defaults to `"Loading invoices..."`. */
    loadingLabel?: React.ReactNode;
    /** Message shown when there are no invoices. Defaults to `"No invoices yet."`. */
    emptyMessage?: React.ReactNode;
    /** Called when an invoice download is requested and no safe `pdfUrl` exists. */
    onDownload?: (invoice: InvoiceRecord) => void;
    /** Called when an invoice view is requested and no safe `hostedUrl` exists. */
    onView?: (invoice: InvoiceRecord) => void;
}

type InvoiceStatusDisplay = {
    label: string;
    variant: NonNullable<BadgeProps["variant"]>;
};

const invoiceStatusConfig: Record<InvoiceStatus, InvoiceStatusDisplay> = {
    paid: { label: "Paid", variant: "success" },
    open: { label: "Open", variant: "warning" },
    draft: { label: "Draft", variant: "secondary" },
    void: { label: "Void", variant: "outline" },
    uncollectible: { label: "Uncollectible", variant: "destructive" },
};

const fallbackInvoiceStatus: InvoiceStatusDisplay = {
    label: "Unknown",
    variant: "secondary",
};

/**
 * Invoice history table with status badges, formatted amounts, safe hosted/PDF
 * links, loading and empty states, and consumer-provided action fallbacks.
 */
const InvoiceList = React.forwardRef<HTMLDivElement, InvoiceListProps>(
    (
        {
            invoices,
            caption = "Invoices",
            currency = "USD",
            locale = "en-US",
            loading = false,
            loadingLabel = "Loading invoices...",
            emptyMessage = "No invoices yet.",
            onDownload,
            onView,
            className,
            ...props
        },
        ref,
    ) => {
        const hasRows = invoices.length > 0 && !loading;

        return (
            <div ref={ref} className={cn("space-y-2", className)} {...props}>
                <Table containerClassName="rounded-lg border border-border bg-surface">
                    <TableCaption className="sr-only">{caption}</TableCaption>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Invoice</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-end">Amount</TableHead>
                            <TableHead className="text-end">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell
                                    colSpan={5}
                                    className="py-6 text-center text-muted-foreground"
                                >
                                    <span role="status">{loadingLabel}</span>
                                </TableCell>
                            </TableRow>
                        ) : null}
                        {!loading && !hasRows ? (
                            <TableRow>
                                <TableCell
                                    colSpan={5}
                                    className="py-6 text-center text-muted-foreground"
                                >
                                    <span role="status">{emptyMessage}</span>
                                </TableCell>
                            </TableRow>
                        ) : null}
                        {hasRows
                            ? invoices.map((invoice) => {
                                  const status =
                                      invoiceStatusConfig[invoice.status] ?? fallbackInvoiceStatus;
                                  const invoiceNumber = invoice.number ?? invoice.id;
                                  const downloadHref = sanitizeLinkHref(invoice.pdfUrl);
                                  const viewHref = sanitizeLinkHref(invoice.hostedUrl);
                                  const hasActions = Boolean(
                                      downloadHref || viewHref || onDownload || onView,
                                  );

                                  return (
                                      <TableRow key={invoice.id}>
                                          <TableCell>
                                              <div className="font-medium text-foreground">
                                                  {invoiceNumber}
                                              </div>
                                              {invoice.description ? (
                                                  <div className="text-xs text-muted-foreground">
                                                      {invoice.description}
                                                  </div>
                                              ) : null}
                                          </TableCell>
                                          <TableCell>
                                              {formatBillingDate(invoice.date, locale)}
                                          </TableCell>
                                          <TableCell>
                                              <Badge
                                                  variant={status.variant}
                                                  className={
                                                      status.variant === "success"
                                                          ? "bg-[var(--ui-color-success-fill)]"
                                                          : status.variant === "warning"
                                                            ? "bg-[var(--ui-color-warning-fill)]"
                                                            : undefined
                                                  }
                                              >
                                                  {status.label}
                                              </Badge>
                                          </TableCell>
                                          <TableCell className="text-end font-medium">
                                              {formatCurrency(invoice.amount, {
                                                  currency: invoice.currency ?? currency,
                                                  locale,
                                              })}
                                          </TableCell>
                                          <TableCell>
                                              <div className="flex flex-wrap justify-end gap-2">
                                                  {downloadHref ? (
                                                      <Button
                                                          href={downloadHref}
                                                          target="_blank"
                                                          size="sm"
                                                          priority="secondary"
                                                          ariaLabel={`Download invoice ${invoiceNumber}`}
                                                      >
                                                          Download
                                                      </Button>
                                                  ) : onDownload ? (
                                                      <Button
                                                          type="button"
                                                          size="sm"
                                                          priority="secondary"
                                                          ariaLabel={`Download invoice ${invoiceNumber}`}
                                                          onClick={() => onDownload(invoice)}
                                                      >
                                                          Download
                                                      </Button>
                                                  ) : null}
                                                  {viewHref ? (
                                                      <Button
                                                          href={viewHref}
                                                          target="_blank"
                                                          size="sm"
                                                          priority="tertiary"
                                                          ariaLabel={`View invoice ${invoiceNumber}`}
                                                      >
                                                          View
                                                      </Button>
                                                  ) : onView ? (
                                                      <Button
                                                          type="button"
                                                          size="sm"
                                                          priority="tertiary"
                                                          ariaLabel={`View invoice ${invoiceNumber}`}
                                                          onClick={() => onView(invoice)}
                                                      >
                                                          View
                                                      </Button>
                                                  ) : null}
                                                  {!hasActions ? (
                                                      <span className="text-muted-foreground">
                                                          —
                                                      </span>
                                                  ) : null}
                                              </div>
                                          </TableCell>
                                      </TableRow>
                                  );
                              })
                            : null}
                    </TableBody>
                </Table>
            </div>
        );
    },
);
InvoiceList.displayName = "InvoiceList";

export { InvoiceList };
