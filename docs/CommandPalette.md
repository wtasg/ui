# CommandPalette Component

**Status:** Stable

Accessible command palette dialog with search filtering, grouping, keyboard navigation, and disabled items.

## Usage Example

```tsx
import { CommandPalette } from "@wtasnorg/ui";

function Example() {
  return (
    <CommandPalette
      defaultOpen
      items={[
        { id: "docs", label: "Open documentation", onSelect: () => console.log("docs") },
        { id: "new", label: "Create project", onSelect: () => console.log("new") },
      ]}
    />
  );
}
```

## Props

### `CommandPalette`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `items` | `CommandPaletteItem[]` | Yes | — |
| `open` | `boolean` | No | — |
| `defaultOpen` | `boolean` | No | — |
| `onOpenChange` | `((open: boolean) => void)` | No | — |
| `query` | `string` | No | — |
| `defaultQuery` | `string` | No | — |
| `onQueryChange` | `((query: string) => void)` | No | — |
| `placeholder` | `string` | No | — |
| `emptyMessage` | `string` | No | — |
| `title` | `string` | No | — |
| `description` | `string` | No | — |
| `inputLabel` | `string` | No | Accessible name for the search input. Defaults to \`title\`. |
| `className` | `string` | No | — |

## Types

- `CommandPaletteItem`
- `CommandPaletteProps`
