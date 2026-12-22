# InvoiceList Component

**Status:** Stable

Invoice history table with status badges, formatted currency, loading and empty states, safe hosted/PDF links, and download/view action callbacks.

## Usage Example

```tsx
import { InvoiceList } from "@wtasnorg/ui";

function Example() {
  return (
    <InvoiceList
      invoices={[
        {
          id: "in_123",
          number: "INV-0042",
          date: "2026-12-01",
          amount: 240,
          status: "paid",
          pdfUrl: "https://invoice.stripe.com/i/acct_example/pdf",
        },
      ]}
    />
  );
}
```

## Props

### `InvoiceList`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `invoices` | `InvoiceRecord[]` | Yes | Invoices to display, typically newest first. |
| `caption` | `ReactNode` | No | Table caption. Defaults to \`"Invoices"\`. |
| `currency` | `string` | No | Default currency for invoices without one. Defaults to \`"USD"\`. |
| `locale` | `string` | No | Locale used for dates and currency. Defaults to \`"en-US"\`. |
| `loading` | `boolean` | No | Shows a loading row instead of invoice rows. |
| `loadingLabel` | `ReactNode` | No | Loading row label. Defaults to \`"Loading invoices..."\`. |
| `emptyMessage` | `ReactNode` | No | Message shown when there are no invoices. Defaults to \`"No invoices yet."\`. |
| `onDownload` | `((invoice: InvoiceRecord) => void)` | No | Called when an invoice download is requested and no safe \`pdfUrl\` exists. |
| `onView` | `((invoice: InvoiceRecord) => void)` | No | Called when an invoice view is requested and no safe \`hostedUrl\` exists. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Types

- `InvoiceRecord` — Invoice row rendered inside {@link InvoiceList}.
- `InvoiceListProps`
- `InvoiceStatus` — Stripe invoice lifecycle statuses displayed by {@link InvoiceList}.
