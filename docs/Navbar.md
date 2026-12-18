# Navbar Component

**Status:** Stable

Responsive navigation header with sticky behavior, desktop links, actions, mobile menu toggle, and custom renderers.

## Props

### `Navbar`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `logo` | `ReactNode` | No | Logo or brand element |
| `items` | `NavItem[]` | No | Navigation items |
| `actions` | `ReactNode` | No | Right-side actions (buttons, avatar, etc.) |
| `sticky` | `boolean` | No | Whether the navbar is sticky |
| `renderNav` | `((items: NavItem[]) => ReactNode)` | No | Custom navigation renderer |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Types

- `NavbarProps`
- `NavItem`
