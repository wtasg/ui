# StickyHeader Component

**Status:** Stable

Sticky or inline header with expanded and compact collapsed layouts for brand, navigation, breadcrumbs, and actions.

## Props

### `StickyHeader`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `brand` | `ReactNode` | No | Brand/logo area |
| `navigation` | `ReactNode` | No | Primary navigation content |
| `breadcrumbs` | `ReactNode` | No | Breadcrumb content used in the expanded layout |
| `account` | `ReactNode` | No | Account/settings content used in the expanded layout |
| `collapsedAction` | `ReactNode` | No | Optional trailing action for the collapsed layout |
| `collapsed` | `boolean` | No | Switches the component into its compact, scrolled state |
| `sticky` | `boolean` | No | Whether the header sticks to the top of the viewport |
| `collapseOnScroll` | `boolean` | No | Collapses automatically after scrolling past the threshold |
| `scrollThreshold` | `number` | No | Scroll offset in pixels that triggers automatic collapse |
| `onCollapsedChange` | `((collapsed: boolean) => void)` | No | Called when the collapsed state changes |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Types

- `StickyHeaderProps`
