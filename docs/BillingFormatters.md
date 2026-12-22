# BillingFormatters

**Status:** Stable

Currency, Stripe minor-unit, billing interval, and billing date formatting helpers shared by billing components.

## Usage Example

```tsx
import { formatBillingDate, formatBillingInterval, formatCurrency, formatStripeAmount } from "@wtasnorg/ui";

function Example() {
  return (
    <ul>
      <li>{formatCurrency(49, { currency: "USD" })}</li>
      <li>{formatStripeAmount(4900, { currency: "USD" })}</li>
      <li>{formatBillingInterval("month", 3)}</li>
      <li>{formatBillingDate("2026-12-22")}</li>
    </ul>
  );
}
```

## Subcomponents & Utilities

### `formatCurrency`

_Utility_

Format a major-unit amount as localized currency. Non-finite amounts render as zero so callers never surface \`NaN\` in billing summaries.


### `formatStripeAmount`

_Utility_

Format an amount expressed in Stripe's smallest currency unit (for example, cents for USD) using the correct currency multiplier.


### `getStripeCurrencyMultiplier`

_Utility_

Return how many minor units make up one major unit for a Stripe currency. Stripe uses 1 for zero-decimal currencies, 1000 for three-decimal currencies, and 100 for all other currencies.


### `formatBillingInterval`

_Utility_

Format a billing interval with an optional repetition count, such as \`"month"\` or \`"3 months"\`.


### `formatBillingDate`

_Utility_

Format a subscription or invoice date as a localized human-readable string. Numeric values are interpreted as Unix timestamps in seconds, matching Stripe. Invalid dates render as an em dash.


## Types

- `BillingInterval` — Billing cadence supported by subscription pricing and usage components.
- `FormatCurrencyOptions` — Options for formatting monetary values with \`Intl.NumberFormat\`.
