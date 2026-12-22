# StripeActions Component

**Status:** Stable

Stripe Checkout and Customer Portal action buttons supporting server-created session URLs or async callbacks with loading, sanitized links, and error feedback.

## Usage Example

```tsx
import { StripeCheckoutButton, StripePortalButton } from "@wtasnorg/ui";

function Example() {
  return (
    <>
      <StripeCheckoutButton onCheckout={() => console.log("create checkout session")} />
      <StripePortalButton portalUrl="https://billing.stripe.com/p/session_example" />
    </>
  );
}
```

## Props

### `StripeCheckoutButton`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `checkoutUrl` | `string` | No | Server-created Stripe Checkout Session URL. Unsafe URLs are not linked. |
| `onCheckout` | `(() => void \| Promise<void>)` | No | Callback that creates a Checkout Session or redirects to Stripe. Takes precedence when no URL is set. |
| `children` | `ReactNode` | No | Button label. Defaults to \`"Continue to secure checkout"\`. |
| `loading` | `boolean` | No | Externally controlled loading state. |
| `disabled` | `boolean` | No | Disables the button. |
| `errorMessage` | `string` | No | Fallback error message when checkout fails without an Error message. |
| `onError` | `((error: unknown) => void)` | No | Called with the thrown error when checkout fails. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | No | Button size. Defaults to \`"lg"\`. |
| `priority` | `"link" \| "primary" \| "secondary" \| "tertiary" \| "ghost" \| "danger" \| "success" \| "warning"` | No | Button visual priority. Defaults to \`"primary"\`. |
| `fullWidth` | `boolean` | No | Expands the button to the wrapper width. Defaults to \`true\`. |
| `ariaLabel` | `string` | No | Optional accessible label overriding the visible children. |
| `className` | `string` | No | Optional class name for the button wrapper. |

### `StripePortalButton`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `portalUrl` | `string` | No | Server-created Stripe Customer Portal URL. Unsafe URLs are not linked. |
| `onOpenPortal` | `(() => void \| Promise<void>)` | No | Callback that creates a portal session or redirects to Stripe. Takes precedence when no URL is set. |
| `children` | `ReactNode` | No | Button label. Defaults to \`"Manage billing"\`. |
| `loading` | `boolean` | No | Externally controlled loading state. |
| `disabled` | `boolean` | No | Disables the button. |
| `errorMessage` | `string` | No | Fallback error message when opening the portal fails without an Error message. |
| `onError` | `((error: unknown) => void)` | No | Called with the thrown error when opening the portal fails. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | No | Button size. Defaults to \`"md"\`. |
| `priority` | `"link" \| "primary" \| "secondary" \| "tertiary" \| "ghost" \| "danger" \| "success" \| "warning"` | No | Button visual priority. Defaults to \`"secondary"\`. |
| `fullWidth` | `boolean` | No | Expands the button to the wrapper width. Defaults to \`false\`. |
| `ariaLabel` | `string` | No | Optional accessible label overriding the visible children. |
| `className` | `string` | No | Optional class name for the button wrapper. |

## Subcomponents & Utilities

### `StripePortalButton`

_Component_

Button for opening the Stripe Customer Portal from either a server-created portal URL or an async session-creation callback, with loading and error feedback.


## Types

- `StripeCheckoutButtonProps`
- `StripePortalButtonProps`
