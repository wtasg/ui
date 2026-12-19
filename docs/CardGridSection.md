# CardGridSection Component

**Status:** Stable

Section wrapper with a heading, subtitle, and responsive card grid.

## Props

### `CardGridSection`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `heading` | `ReactNode` | No | Section heading |
| `subtitle` | `ReactNode` | No | Section subtitle |
| `panel` | `boolean \| PanelFrameConfig` | No | Opt-in panel chrome flags (floatable, left/right fixed, maximizable, minimizable, closeable). |
| `spacing` | `"default" \| "sm" \| "lg" \| null` | No | — |
| `columns` | `2 \| 4 \| 3 \| null` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Subcomponents & Utilities

### `cardGridSectionVariants`

_Utility_

Utility exported from `src/packages/ui/src/layouts/CardGridSection.tsx`.


## Types

- `CardGridSectionProps`
