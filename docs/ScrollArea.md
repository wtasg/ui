# ScrollArea Component

**Status:** Stable

Custom scroll container with styled vertical, horizontal, or bidirectional Radix scrollbars.

## Props

### `ScrollArea`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `orientation` | `"both" \| "horizontal" \| "vertical"` | No | Controls which scrollbars are rendered. |
| `panel` | `boolean \| PanelFrameConfig` | No | Opt-in panel chrome flags (floatable, left/right fixed, maximizable, minimizable, closeable). |
| `asChild` | `boolean` | No | — |
| `type` | `ScrollAreaType` | No | — |
| `dir` | `Direction` | No | — |
| `scrollHideDelay` | `number` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `ScrollBar`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |
| `orientation` | `Orientation` | No | — |
| `forceMount` | `true` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Subcomponents & Utilities

### `ScrollBar`

_Component_

Component exported from `src/packages/ui/src/components/ScrollArea.tsx`.


## Types

- `ScrollAreaProps`
