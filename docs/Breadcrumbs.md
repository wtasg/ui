# Breadcrumbs Component

**Status:** Stable

Accessible breadcrumb navigation supporting links, button actions, current-page semantics, custom separators, and collapsing for long trails.

## Usage Example

```tsx
import { Breadcrumbs } from "@wtasnorg/ui";

function Example() {
  return (
    <Breadcrumbs
      items={[
        { label: "Workspace", href: "/workspace" },
        { label: "Settings", href: "/workspace/settings" },
        { label: "Billing" },
      ]}
    />
  );
}
```

## Props

### `Breadcrumbs`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `items` | `BreadcrumbItem[]` | Yes | Ordered breadcrumb items from root to current page. |
| `separator` | `ReactNode` | No | Separator rendered between items. Defaults to a chevron icon. |
| `maxItems` | `number` | No | Collapses long trails while keeping the first and final items visible. |
| `ariaLabel` | `string` | No | Accessible label for the navigation landmark. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Types

- `BreadcrumbItem` — A single breadcrumb entry.
- `BreadcrumbsProps`
