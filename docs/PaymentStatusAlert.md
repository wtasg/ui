# PaymentStatusAlert Component

**Status:** Stable

Stripe checkout and payment status alert with semantic tones, icons, optional payment reference, custom actions, and retry handling.

## Usage Example

```tsx
import { PaymentStatusAlert } from "@wtasnorg/ui";

function Example() {
  return (
    <PaymentStatusAlert
      status="succeeded"
      paymentId="pi_123"
      onRetry={() => console.log("retry payment")}
    />
  );
}
```

## Props

### `PaymentStatusAlert`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `status` | `PaymentStatus` | Yes | Current Stripe payment or checkout status. |
| `title` | `ReactNode` | No | Optional title override. Pass \`null\` to hide the title. |
| `description` | `ReactNode` | No | Optional description override. Pass \`null\` to hide the description. |
| `paymentId` | `string` | No | Optional Stripe payment intent or checkout session reference. |
| `action` | `ReactNode` | No | Optional custom action rendered beside the built-in retry button. |
| `onRetry` | `(() => void)` | No | Shows a retry action when provided. |
| `retryLabel` | `string` | No | Retry button label. Defaults to \`"Try again"\`. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Types

- `PaymentStatus` — Checkout or payment statuses rendered by {@link PaymentStatusAlert}.
- `PaymentStatusAlertProps`
