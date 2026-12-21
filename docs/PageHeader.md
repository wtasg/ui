# PageHeader Component

**Status:** Stable

Page-level header composition with breadcrumbs, title, badge, description, metadata, and action slots.

## Usage Example

```tsx
import { Button, PageHeader } from "@wtasnorg/ui";

function Example() {
  return (
    <PageHeader
      title="Team members"
      description="Invite teammates and manage their workspace roles."
      actions={<Button>Invite member</Button>}
    />
  );
}
```

## Props

### `PageHeader`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | Yes | Page title content. |
| `description` | `ReactNode` | No | Supporting description shown below the title. |
| `breadcrumbs` | `ReactNode` | No | Breadcrumbs or other navigation rendered above the title. |
| `actions` | `ReactNode` | No | Primary and secondary page actions. |
| `badge` | `ReactNode` | No | Optional badge or status next to the title. |
| `metadata` | `ReactNode` | No | Optional metadata row below the description. |
| `titleAs` | `"h1" \| "h2"` | No | Heading level for the title. Defaults to \`"h1"\`. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Types

- `PageHeaderProps`
