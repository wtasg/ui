# Section Component

**Status:** Stable

Page section wrapper with configurable vertical spacing, backgrounds, and semantic elements.

## Props

### `Section`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `as` | `"article" \| "section" \| "div" \| "aside"` | No | — |
| `panel` | `boolean \| PanelFrameConfig` | No | Opt-in panel chrome flags (floatable, left/right fixed, maximizable, minimizable, closeable). |
| `spacing` | `"none" \| "default" \| "sm" \| "lg" \| "xl" \| null` | No | — |
| `background` | `"primary" \| "default" \| "muted" \| "accent" \| "dark" \| null` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Subcomponents & Utilities

### `sectionVariants`

_Utility_

Utility exported from `src/packages/ui/src/primitives/Section.tsx`.


## Types

- `SectionProps`
