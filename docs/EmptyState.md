# EmptyState Component

**Status:** Stable

Composable empty-state panel with an optional icon, description, actions, and size variants for empty tables, search results, and onboarding flows.

## Usage Example

```tsx
import { Button, EmptyState } from "@wtasnorg/ui";

function Example() {
  return (
    <EmptyState
      title="No invoices yet"
      description="Create your first invoice to start collecting payments."
      action={<Button>New invoice</Button>}
    />
  );
}
```

## Props

### `EmptyState`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `icon` | `ReactNode` | No | Optional decorative icon or illustration. |
| `title` | `ReactNode` | Yes | Primary empty-state heading. |
| `description` | `ReactNode` | No | Supporting explanation. |
| `action` | `ReactNode` | No | Primary action rendered below the message. |
| `secondaryAction` | `ReactNode` | No | Secondary action rendered beside the primary action. |
| `size` | `"default" \| "sm" \| "lg"` | No | Vertical padding size. Defaults to \`"default"\`. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Types

- `EmptyStateProps`
