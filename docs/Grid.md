# Grid Component

**Status:** Stable

Responsive CSS grid layout with configurable column counts and gaps.

## Props

### `Grid`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `panel` | `boolean \| PanelFrameConfig` | No | Opt-in panel chrome flags (floatable, left/right fixed, maximizable, minimizable, closeable). |
| `cols` | `6 \| 5 \| 2 \| 4 \| 1 \| 3 \| null` | No | — |
| `gap` | `"none" \| "default" \| "sm" \| "lg" \| "xl" \| null` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Subcomponents & Utilities

### `gridVariants`

_Utility_

Utility exported from `src/packages/ui/src/primitives/Grid.tsx`.


## Types

- `GridProps`
