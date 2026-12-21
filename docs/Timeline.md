# Timeline Component

**Status:** Stable

Vertical activity timeline with semantic list markup, status markers, custom icons, timestamps, descriptions, and trailing actions.

## Usage Example

```tsx
import { Timeline } from "@wtasnorg/ui";

function Example() {
  return (
    <Timeline
      items={[
        { title: "Deployment started", timestamp: "10:00", status: "info" },
        { title: "Build completed", timestamp: "10:02", status: "success" },
        { title: "Health check failed", timestamp: "10:03", status: "error" },
      ]}
    />
  );
}
```

## Props

### `Timeline`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `items` | `TimelineItemData[]` | Yes | Ordered timeline events. |
| `ariaLabel` | `string` | No | Accessible label for the timeline list. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Types

- `TimelineItemData` — A single event in a {@link Timeline}.
- `TimelineItemStatus` — Semantic tone of a timeline event marker.
- `TimelineProps`
