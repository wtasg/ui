# StatCard Component

**Status:** Stable

Compact metric card with label, value, optional icon, description, trend direction and sentiment, loading placeholders, and footer content.

## Usage Example

```tsx
import { StatCard } from "@wtasnorg/ui";

function Example() {
  return (
    <StatCard
      label="Monthly recurring revenue"
      value="$48,290"
      trend={{ value: "+12.5%", direction: "up", label: "vs last month" }}
      description="Active subscriptions across all plans."
    />
  );
}
```

## Props

### `StatCard`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | Yes | Short metric label. |
| `value` | `ReactNode` | Yes | Primary metric value. |
| `icon` | `ReactNode` | No | Optional icon or visual accent. |
| `description` | `ReactNode` | No | Supporting metric description. |
| `trend` | `StatCardTrend` | No | Trend summary shown beside the value. |
| `loading` | `boolean` | No | Shows loading skeleton placeholders. |
| `footer` | `ReactNode` | No | Optional footer content. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Types

- `StatCardProps`
- `StatCardTrend` — Optional trend summary displayed in a {@link StatCard}.
- `StatCardTrendDirection` — Direction indicator for a stat card trend.
- `StatCardTrendSentiment` — Semantic sentiment used to color a stat card trend.
