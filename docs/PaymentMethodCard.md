# PaymentMethodCard Component

**Status:** Stable

Stripe payment method card with brand recognition, default state, expiry and billing metadata, and set-default, edit, and remove actions.

## Usage Example

```tsx
import { PaymentMethodCard } from "@wtasnorg/ui";

function Example() {
  return (
    <PaymentMethodCard
      paymentMethod={{
        id: "pm_123",
        brand: "visa",
        last4: "4242",
        expMonth: 12,
        expYear: 2028,
        cardholderName: "Ada Lovelace",
        isDefault: true,
      }}
      onRemove={() => console.log("remove card")}
    />
  );
}
```

## Props

### `PaymentMethodCard`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `paymentMethod` | `PaymentMethodSummary` | Yes | Payment method to display. |
| `onSetDefault` | `((paymentMethod: PaymentMethodSummary) => void)` | No | Shows a set-as-default action when the method is not already default. |
| `onEdit` | `((paymentMethod: PaymentMethodSummary) => void)` | No | Shows an edit action when provided. |
| `onRemove` | `((paymentMethod: PaymentMethodSummary) => void)` | No | Shows a remove action when provided. |
| `actions` | `ReactNode` | No | Optional custom actions rendered after the built-in actions. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Types

- `PaymentMethodBrand` — Card brands supported by Stripe payment method UI.
- `PaymentMethodCardProps`
- `PaymentMethodSummary` — Payment method details rendered inside {@link PaymentMethodCard}.
