# BeverageHeroFeature Component

**Status:** Stable

Beverage hero composition with eyebrow, heading, description, actions, and background variants.

## Props

### `BeverageHeroFeature`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `eyebrow` | `ReactNode` | No | — |
| `heading` | `ReactNode` | Yes | — |
| `description` | `ReactNode` | No | — |
| `primaryActionLabel` | `string` | No | — |
| `secondaryActionLabel` | `string` | No | — |
| `onPrimaryAction` | `(() => void)` | No | — |
| `onSecondaryAction` | `(() => void)` | No | — |
| `panel` | `boolean \| PanelFrameConfig` | No | Opt-in panel chrome flags (floatable, left/right fixed, maximizable, minimizable, closeable). |
| `background` | `"primary" \| "default" \| "muted" \| null` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Subcomponents & Utilities

### `beverageHeroFeatureVariants`

_Utility_

Utility exported from `src/packages/ui/src/features/BeverageHeroFeature.tsx`.


## Types

- `BeverageHeroFeatureProps`
