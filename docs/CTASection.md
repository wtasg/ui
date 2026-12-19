# CTASection Component

**Status:** Stable

Call-to-action banner with default, outline, dark, and gradient variants.

## Props

### `CTASection`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `heading` | `ReactNode` | No | CTA heading |
| `description` | `ReactNode` | No | CTA description |
| `actions` | `ReactNode` | No | Action buttons |
| `panel` | `boolean \| PanelFrameConfig` | No | Opt-in panel chrome flags (floatable, left/right fixed, maximizable, minimizable, closeable). |
| `variant` | `"default" \| "outline" \| "gradient" \| "dark" \| null` | No | — |
| `spacing` | `"default" \| "sm" \| "lg" \| null` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Subcomponents & Utilities

### `ctaSectionVariants`

_Utility_

Utility exported from `src/packages/ui/src/layouts/CTASection.tsx`.


## Types

- `CTASectionProps`
