# AppShell Component

**Status:** Stable

Authenticated application shell providing skip-to-content navigation, semantic landmarks (\`header\`, \`main\`, \`aside\`), collapsible sidebar slot, optional inspector rail, and optional footer/dock slot.

## Props

### `AppShell`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `header` | `ReactNode` | No | Optional top header bar content. |
| `sidebar` | `ReactNode` | No | Optional left sidebar element (e.g., &lt;Sidebar /&gt;). |
| `inspector` | `ReactNode` | No | Optional right inspector/panel aside slot. |
| `footer` | `ReactNode` | No | Optional footer or PanelDockTray slot. |
| `children` | `ReactNode` | Yes | Main application content. |
| `onOpenMobileNav` | `(() => void)` | No | Optional callback for opening mobile sidebar navigation. |
| `commandItems` | `CommandPaletteItem[]` | No | Optional CommandPalette items; enables global Cmd/Ctrl+K shortcut automatically. |
| `commandOpen` | `boolean` | No | Controlled CommandPalette open state. |
| `onCommandOpenChange` | `((open: boolean) => void)` | No | Callback invoked when CommandPalette open state changes. |
| `skipLinkLabel` | `string` | No | Label for the skip-to-content link. |
| `inspectorAriaLabel` | `string` | No | Accessible label for the inspector aside landmark. |
| `className` | `string` | No | Optional className on the outer shell container. |

## Subcomponents & Utilities

### `createAppCommandItems`

_Utility_

Helper that builds \`CommandPaletteItem\[\]\` from sidebar routes (supporting both \`onSelect\` and sanitized \`href\` links), workspaces, theme toggle, and custom actions for zero-boilerplate \`Cmd/Ctrl+K\` wiring.


## Types

- `AppShellProps`
- `CreateAppCommandItemsOptions`
