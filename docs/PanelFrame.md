# PanelFrame Component

**Status:** Stable

Composable panel chrome wrapper adding opt-in floatable, left/right fixed, maximizable, minimizable, and closeable controls via code flags, with sync/async event callbacks and built-in Toast error notifications.

## Usage Example

```tsx
import { Card, CardContent, CardHeader, CardTitle, PanelDockProvider, PanelFrame } from "@wtasnorg/ui";

function Example() {
  return (
    <PanelDockProvider>
      {/* Wrap any custom block */}
      <PanelFrame
        title="Inspector"
        floatable
        fixed="right"
        maximizable
        minimizable
        closeable
        callbacks={{
          onPanelMinimize: async () => {
            await fetch("/api/panel", { method: "POST" });
          },
        }}
      >
        <div className="p-4">Detachable panel content</div>
      </PanelFrame>

      {/* Or enable per-instance via the panel prop */}
      <Card panel={{ title: "Metrics", floatable: true, minimizable: true, closeable: true }}>
        <CardHeader>
          <CardTitle>Weekly summary</CardTitle>
        </CardHeader>
        <CardContent>Independent panel state per component instance.</CardContent>
      </Card>
    </PanelDockProvider>
  );
}
```

## Props

### `PanelFrame`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | Yes | — |
| `className` | `string` | No | — |
| `title` | `ReactNode` | No | Optional title displayed in the control bar. |
| `headerCenter` | `ReactNode` | No | Optional centered slot inside the control bar (e.g. LayerFrame controls). |
| `showControls` | `boolean` | No | Force-show or hide the control bar even when flags are set. |
| `dockWidth` | `string \| number` | No | Fixed rail width when docked left or right (default: "20rem"). |
| `zIndex` | `number` | No | z-index used when floating, docked, or maximized (default: 50). |
| `frameClassName` | `string` | No | Extra className applied to the outer frame element. |
| `headerClassName` | `string` | No | Extra className applied to the control header bar. |
| `bodyClassName` | `string` | No | Extra className applied to the content body wrapper. |
| `callbacks` | `PanelCallbacks` | No | Optional sync/async event callbacks (errors surface via a library Toast). |
| `errorToastTitle` | `string` | No | Title shown in the error Toast when a panel callback fails. |
| `placement` | `PanelPlacement` | No | — |
| `defaultPlacement` | `PanelPlacement` | No | — |
| `onPlacementChange` | `((placement: PanelPlacement) => void)` | No | — |
| `maximized` | `boolean` | No | — |
| `defaultMaximized` | `boolean` | No | — |
| `onMaximizedChange` | `((maximized: boolean) => void)` | No | — |
| `minimized` | `boolean` | No | — |
| `defaultMinimized` | `boolean` | No | — |
| `onMinimizedChange` | `((minimized: boolean) => void)` | No | — |
| `closed` | `boolean` | No | — |
| `defaultClosed` | `boolean` | No | — |
| `onClosedChange` | `((closed: boolean) => void)` | No | — |
| `defaultPosition` | `PanelPosition` | No | — |
| `defaultSize` | `PanelSize` | No | Optional initial size when floating or inline resizable. |
| `persistenceKey` | `string` | No | Optional localStorage key to persist panel state across reloads. |
| `floatable` | `boolean` | No | Allow detaching into a fixed-position draggable floating panel. |
| `fixed` | `false \| "right" \| "left"` | No | Pin to the left or right viewport edge (also enables dock toggle). |
| `maximizable` | `boolean` | No | Allow expanding to fill the viewport, restoring prior placement on exit. |
| `minimizable` | `boolean` | No | Allow collapsing the content body while keeping the header bar visible. |
| `closeable` | `boolean` | No | Allow closing (hiding) the component. |
| `resizable` | `boolean` | No | Allow user resizing of the panel via edge/corner handles and keyboard. |

## Subcomponents & Utilities

### `panelFrameVariants`

_Utility_

Utility exported from `src/packages/ui/src/components/PanelFrame.tsx`.


### `resolvePanelConfig`

_Utility_

Utility exported from `src/packages/ui/src/components/PanelFrame.tsx`.


### `wrapWithPanelFrame`

_Utility_

Helper to wrap an element in PanelFrame only when panel flags are enabled.


## Types

- `PanelFrameConfig`
- `PanelFrameProps`
