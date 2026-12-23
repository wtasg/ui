# Sidebar Component

**Status:** Stable

Collapsible application navigation sidebar supporting nested groups, active indicators, badges, desktop icon-rail tooltips, persistence, RTL logical positioning, and a mobile Sheet drawer fallback.

## Props

### `Sidebar`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `groups` | `SidebarNavGroup[]` | Yes | Grouped navigation items. |
| `header` | `ReactNode` | No | Optional header slot (e.g., logo or WorkspaceSwitcher). |
| `footer` | `ReactNode` | No | Optional footer slot (e.g., user profile or billing link). |
| `collapsed` | `boolean` | No | Controlled collapsed (icon-only rail) state for desktop. |
| `defaultCollapsed` | `boolean` | No | Initial collapsed state when uncontrolled. |
| `onCollapsedChange` | `((collapsed: boolean) => void)` | No | Callback invoked when collapsed state changes. |
| `persistenceKey` | `string` | No | Optional localStorage key to persist desktop collapsed state. |
| `showCollapseToggle` | `boolean` | No | Show collapse/expand toggle button in sidebar. Defaults to true. |
| `mobileOpen` | `boolean` | No | Controlled mobile drawer open state. |
| `onMobileOpenChange` | `((open: boolean) => void)` | No | Callback invoked when mobile drawer open state changes. |
| `ariaLabel` | `string` | No | Accessible label for the navigation landmark. |
| `className` | `string` | No | Extra className for the desktop sidebar container. |

## Types

- `SidebarNavGroup`
- `SidebarNavItem`
- `SidebarProps`
