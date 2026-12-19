# Stack Component

**Status:** Stable

Flexbox layout primitive for arranging items vertically or horizontally with consistent spacing.

## Props

### `Stack`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `panel` | `boolean \| PanelFrameConfig` | No | Opt-in panel chrome flags (floatable, left/right fixed, maximizable, minimizable, closeable). |
| `gap` | `"none" \| "default" \| "xs" \| "sm" \| "lg" \| "xl" \| "2xl" \| null` | No | — |
| `direction` | `"horizontal" \| "vertical" \| null` | No | — |
| `align` | `"start" \| "center" \| "end" \| "stretch" \| "baseline" \| null` | No | — |
| `justify` | `"start" \| "center" \| "end" \| "between" \| "around" \| "evenly" \| null` | No | — |
| `wrap` | `boolean \| null` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Subcomponents & Utilities

### `stackVariants`

_Utility_

Utility exported from `src/packages/ui/src/primitives/Stack.tsx`.


## Types

- `StackProps`
