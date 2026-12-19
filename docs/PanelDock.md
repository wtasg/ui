# PanelDock Component

**Status:** Stable

Shared dock provider and floating footer tray that collects restore triggers for minimized or closed panels and groups status buckets of 2+ items into expandable drawers.

## Usage Example

```tsx
import { Card, CardHeader, CardTitle, PanelDockProvider } from "@wtasnorg/ui";

function Example() {
  return (
    <PanelDockProvider>
      <Card panel={{ title: "Metrics", minimizable: true, defaultMinimized: true }}>
        <CardHeader>
          <CardTitle>Weekly summary</CardTitle>
        </CardHeader>
      </Card>
      <Card panel={{ title: "Activity", minimizable: true, defaultMinimized: true }}>
        <CardHeader>
          <CardTitle>Recent activity</CardTitle>
        </CardHeader>
      </Card>
    </PanelDockProvider>
  );
}
```

## Props

### `PanelDockProvider`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | Yes | — |
| `showTray` | `boolean` | No | Automatically render the floating footer tray (default: true). |
| `trayProps` | `PanelDockTrayProps` | No | Props forwarded to the automatically rendered PanelDockTray. |

### `PanelDockTray`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `zIndex` | `number` | No | z-index layer for the floating footer dock (default: 60). |
| `groupThreshold` | `number` | No | Minimum items per status group before collapsing into a drawer (default: 2). |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Subcomponents & Utilities

### `PanelDockTray`

_Component_

Floating footer menu that displays restore triggers for any minimized or closed panels registered with the enclosing PanelDockProvider. When a status group reaches \`groupThreshold\` items (default: 2), its triggers collapse into a drawer inside the dock. Renders nothing when no panels are minimized or closed.


### `usePanelDock`

_Hook_

Returns the nearest PanelDock context, or null when used standalone.


## Types

- `DockedPanelEntry`
- `PanelDockContextValue`
- `PanelDockProviderProps`
- `PanelDockTrayProps`
