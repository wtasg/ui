# CheckoutSummary Component

**Status:** Stable

Stripe checkout order summary with line items, computed subtotal/discount/tax/total, secure payment notice, and integrated checkout action.

## Usage Example

```tsx
import { CheckoutSummary } from "@wtasnorg/ui";

function Example() {
  return (
    <CheckoutSummary
      planName="Team"
      interval="month"
      lineItems={[{ id: "seats", label: "Team seats", amount: 24, quantity: 3 }]}
      discount={12}
      tax={5}
      onCheckout={() => console.log("create Stripe Checkout session")}
    />
  );
}
```

## Props

### `CheckoutSummary`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `lineItems` | `CheckoutLineItem[]` | Yes | Line items included in the order. |
| `currency` | `string` | No | ISO 4217 currency code. Defaults to \`"USD"\`. |
| `locale` | `string` | No | Locale used for currency formatting. Defaults to \`"en-US"\`. |
| `title` | `ReactNode` | No | Card heading. Defaults to \`"Order summary"\`. |
| `planName` | `ReactNode` | No | Optional plan name shown under the heading. |
| `interval` | `BillingInterval` | No | Optional billing interval shown alongside the plan name. |
| `intervalCount` | `number` | No | Billing interval repetition count. Defaults to \`1\`. |
| `discount` | `number` | No | Positive discount amount in major currency units subtracted from the subtotal. |
| `tax` | `number` | No | Tax amount in major currency units added to the total. |
| `checkoutUrl` | `string` | No | Server-created Stripe Checkout Session URL. |
| `checkoutLabel` | `ReactNode` | No | Checkout button label. Defaults to \`"Continue to secure checkout"\`. |
| `onCheckout` | `(() => void \| Promise<void>)` | No | Callback that creates a Checkout Session or redirects to Stripe. |
| `onCheckoutError` | `((error: unknown) => void)` | No | Called with the thrown error when checkout fails. |
| `loading` | `boolean` | No | Externally controlled checkout loading state. |
| `disabled` | `boolean` | No | Disables checkout. |
| `errorMessage` | `string` | No | Fallback error message when checkout fails without an Error message. |
| `secureNotice` | `ReactNode` | No | Secure payment notice below the button. Pass \`null\` to hide it. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Types

- `CheckoutLineItem` — Single line item rendered inside {@link CheckoutSummary}.
- `CheckoutSummaryProps`
