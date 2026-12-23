# SplitPane Component

**Status:** Stable

Resizable horizontal or vertical split container with keyboard-accessible \`role="separator"\` handles, min/max constraints, collapsible panes, RTL-aware drag direction, and Escape gesture cancel.

## Props

### `SplitPane`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `orientation` | `SplitPaneOrientation` | No | Layout direction of panes. Horizontal places panes side by side; vertical stacks them. |
| `sizes` | `number[]` | No | Controlled pane sizes as percentages (summing to \~100). |
| `defaultSizes` | `number[]` | No | Uncontrolled initial pane sizes as percentages. |
| `onSizesChange` | `((sizes: number[]) => void)` | No | Fired continuously while dragging or adjusting via keyboard. |
| `onResizeEnd` | `((sizes: number[]) => void)` | No | Fired when a resize gesture finishes (pointer up or keyboard adjustment). |
| `keyboardStep` | `number` | No | Step size in percent for Arrow key resizing. Defaults to 2. |
| `keyboardStepLarge` | `number` | No | Large step size in percent for Shift+Arrow resizing. Defaults to 10. |
| `handleAriaLabel` | `string` | No | Accessible label prefix for resize handles. |
| `handleClassName` | `string` | No | Extra className applied to each resize handle separator. |
| `disabled` | `boolean` | No | Whether resizing is disabled. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `SplitPanePanel`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | No | Optional unique identifier for the pane. |
| `minSize` | `number` | No | Minimum size of the pane as a percentage (0-100). Defaults to 10. |
| `maxSize` | `number` | No | Maximum size of the pane as a percentage (0-100). Defaults to 100. |
| `defaultSize` | `number` | No | Default size of the pane as a percentage when uncontrolled. |
| `collapsible` | `boolean` | No | Whether the pane can be collapsed to 0% when dragged past threshold or toggled. |
| `collapseThreshold` | `number` | No | Size threshold (0-100) below which a collapsible pane collapses. Defaults to minSize / 2. |
| `collapsed` | `boolean` | No | Whether the pane is collapsed (for initial/controlled state via SplitPane). |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Subcomponents & Utilities

### `SplitPanePanel`

_Component_

Component exported from `src/packages/ui/src/components/SplitPane.tsx`.


### `normalizeSplitSizes`

_Utility_

Normalize an array of pane sizes so they sum to 100% and remain finite/non-negative.


### `resizeAdjacentPanes`

_Utility_

Adjust adjacent panes (index, index + 1) by delta percentage points while respecting min/max constraints and optional collapsing.


## Types

- `SplitPaneOrientation`
- `SplitPanePanelProps`
- `SplitPaneProps`
