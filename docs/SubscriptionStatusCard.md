# SubscriptionStatusCard Component

**Status:** Stable

Current subscription summary card with Stripe lifecycle statuses, renewal or cancellation messaging, billing period details, seats, and manage/cancel/resume actions.

## Usage Example

```tsx
import { SubscriptionStatusCard } from "@wtasnorg/ui";

function Example() {
  return (
    <SubscriptionStatusCard
      subscription={{
        status: "active",
        planName: "Team",
        price: 24,
        interval: "month",
        currentPeriodEnd: "2027-01-22",
        cancelAtPeriodEnd: false,
      }}
      onManage={() => console.log("open Stripe portal")}
      onCancel={() => console.log("cancel subscription")}
    />
  );
}
```

## Props

### `SubscriptionStatusCard`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `subscription` | `SubscriptionSummary` | Yes | Subscription to summarize. |
| `title` | `ReactNode` | No | Small heading above the plan name. Defaults to \`"Subscription"\`. |
| `locale` | `string` | No | Locale used for dates and currency. Defaults to \`"en-US"\`. |
| `actions` | `ReactNode` | No | Optional custom actions rendered before the built-in action buttons. |
| `onManage` | `(() => void)` | No | Shows a manage-billing action when provided. |
| `manageLabel` | `string` | No | Manage-billing button label. Defaults to \`"Manage billing"\`. |
| `onCancel` | `(() => void)` | No | Shows a cancel-subscription action when provided. |
| `cancelLabel` | `string` | No | Cancel button label. Defaults to \`"Cancel subscription"\`. |
| `onResume` | `(() => void)` | No | Shows a resume-subscription action when cancellation is scheduled. |
| `resumeLabel` | `string` | No | Resume button label. Defaults to \`"Resume subscription"\`. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Types

- `SubscriptionStatus` — Stripe subscription lifecycle states supported by the billing UI.
- `SubscriptionStatusCardProps`
- `SubscriptionSummary` — Subscription details rendered inside {@link SubscriptionStatusCard}.
