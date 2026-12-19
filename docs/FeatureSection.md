# FeatureSection Component

**Status:** Stable

Responsive feature grid with icon, title, and description items.

## Props

### `FeatureSection`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `heading` | `ReactNode` | No | Section heading |
| `subtitle` | `ReactNode` | No | Section subtitle |
| `features` | `FeatureItem[]` | No | Array of feature items |
| `panel` | `boolean \| PanelFrameConfig` | No | Opt-in panel chrome flags (floatable, left/right fixed, maximizable, minimizable, closeable). |
| `spacing` | `"default" \| "sm" \| "lg" \| null` | No | — |
| `columns` | `2 \| 4 \| 3 \| null` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Subcomponents & Utilities

### `featureSectionVariants`

_Utility_

Utility exported from `src/packages/ui/src/layouts/FeatureSection.tsx`.


## Types

- `FeatureSectionProps`
- `FeatureItem`
