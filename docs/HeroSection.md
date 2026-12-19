# HeroSection Component

**Status:** Stable

Page hero section with heading, subtitle, actions, optional background, height, and alignment options.

## Props

### `HeroSection`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `heading` | `ReactNode` | No | Main heading |
| `subtitle` | `ReactNode` | No | Subtitle or description |
| `actions` | `ReactNode` | No | Call-to-action buttons or elements |
| `backgroundElement` | `ReactNode` | No | Background element (image, gradient, etc.) |
| `panel` | `boolean \| PanelFrameConfig` | No | Opt-in panel chrome flags (floatable, left/right fixed, maximizable, minimizable, closeable). |
| `align` | `"center" \| "right" \| "left" \| null` | No | — |
| `height` | `"default" \| "sm" \| "lg" \| "full" \| null` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Subcomponents & Utilities

### `heroVariants`

_Utility_

Utility exported from `src/packages/ui/src/layouts/HeroSection.tsx`.


## Types

- `HeroSectionProps`
