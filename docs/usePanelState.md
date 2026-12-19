# usePanelState Hook

**Status:** Stable

Hook for managing floatable, left/right fixed, maximizable, minimizable, and closeable panel state.

## Usage Example

```tsx
import { usePanelState } from "@wtasnorg/ui";

function Example() {
  const panel = usePanelState({
    floatable: true,
    fixed: "right",
    maximizable: true,
    minimizable: true,
    closeable: true,
  });
  if (panel.closed) return <button onClick={panel.restore}>Restore</button>;
  return (
    <div>
      <button onClick={panel.toggleFloat}>Float</button>
      <button onClick={() => panel.dock("right")}>Dock Right</button>
      <button onClick={panel.toggleMaximize}>Maximize</button>
      <button onClick={panel.toggleMinimize}>Minimize</button>
      <button onClick={panel.close}>Close</button>
    </div>
  );
}
```

## Subcomponents & Utilities

### `clampPanelPosition`

_Utility_

Clamp floating panel coordinates so its header stays reachable in the viewport.


### `hasAnyPanelFlag`

_Utility_

Utility exported from `src/packages/ui/src/hooks/usePanelState.ts`.


## Types

- `PanelCallbacks`
- `PanelEventName`
- `PanelFlags`
- `PanelPlacement`
- `PanelPosition`
- `PanelRestoreSource`
- `PanelStateOptions`
