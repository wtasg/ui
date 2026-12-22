# PricingPlans Component

**Status:** Stable

Subscription plan selector with a monthly/annual toggle, optional controlled selection, savings badge, feature lists, and responsive plan cards.

## Usage Example

```tsx
import { PricingPlans } from "@wtasnorg/ui";

function Example() {
  return (
    <PricingPlans
      title="Choose a plan"
      plans={[
        {
          id: "starter",
          name: "Starter",
          monthlyPrice: 0,
          features: ["One workspace", "Community support"],
        },
        {
          id: "team",
          name: "Team",
          monthlyPrice: 24,
          annualPrice: 240,
          recommended: true,
          features: ["Unlimited workspaces", "Priority support"],
        },
      ]}
      onPlanSelect={(plan, interval) => console.log(plan.id, interval)}
    />
  );
}
```

## Props

### `PricingPlans`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `plans` | `PricingPlan[]` | Yes | Plans to display in a responsive grid. |
| `interval` | `PricingInterval` | No | Controlled billing interval. |
| `defaultInterval` | `PricingInterval` | No | Initial interval for uncontrolled usage. Defaults to \`"month"\`. |
| `onIntervalChange` | `((interval: PricingInterval) => void)` | No | Called when the billing interval changes. |
| `selectedPlanId` | `string \| null` | No | Controlled selected plan id. |
| `defaultSelectedPlanId` | `string \| null` | No | Initial selected plan id for uncontrolled usage. |
| `onPlanSelect` | `((plan: PricingPlan, interval: PricingInterval) => void)` | No | Called when a plan is selected. |
| `currency` | `string` | No | Default currency for plans without a currency. Defaults to \`"USD"\`. |
| `locale` | `string` | No | Locale used for price formatting. Defaults to \`"en-US"\`. |
| `title` | `ReactNode` | No | Optional section heading. |
| `description` | `ReactNode` | No | Optional supporting copy under the heading. |
| `showIntervalToggle` | `boolean` | No | Shows the monthly/annual toggle. Defaults to \`true\`. |
| `ariaLabel` | `string` | No | Accessible label for the plan grid. Defaults to \`"Pricing plans"\`. |
| `intervalAriaLabel` | `string` | No | Accessible label for the interval toggle. Defaults to \`"Billing interval"\`. |
| `monthlyLabel` | `string` | No | Monthly toggle label. Defaults to \`"Monthly"\`. |
| `annualLabel` | `string` | No | Annual toggle label. Defaults to \`"Annual"\`. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `PricingPlanCard`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `plan` | `PricingPlan` | Yes | Plan to render. |
| `interval` | `PricingInterval` | Yes | Active billing interval used to resolve the price. |
| `currency` | `string` | No | Default currency code. Defaults to \`"USD"\`. |
| `locale` | `string` | No | Locale used for currency formatting. Defaults to \`"en-US"\`. |
| `selected` | `boolean` | No | Whether this plan is currently selected. |
| `onSelect` | `((plan: PricingPlan, interval: PricingInterval) => void)` | No | Called when the plan is selected. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Subcomponents & Utilities

### `PricingPlanCard`

_Component_

Individual subscription plan card with interval-aware pricing, feature list, recommended treatment, and selection state.


### `planCardVariants`

_Utility_

Utility exported from `src/packages/ui/src/billing/PricingPlans.tsx`.


## Types

- `PricingInterval` — Billing cadence toggled by a pricing plan selector.
- `PricingPlan` — Subscription plan displayed by {@link PricingPlans}.
- `PricingPlanCardProps`
- `PricingPlansProps`
