# ProductSideScrollFeature Component

**Status:** Stable

Product carousel feature with optional category filters, product cards, and view-details callbacks.

## Props

### `ProductSideScrollFeature`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `heading` | `ReactNode` | No | — |
| `subtitle` | `ReactNode` | No | — |
| `categories` | `string[]` | No | — |
| `activeCategory` | `string` | No | — |
| `onCategoryChange` | `((category: string) => void)` | No | — |
| `items` | `ProductSideScrollItem[]` | Yes | — |
| `onViewDetails` | `((item: ProductSideScrollItem) => void)` | No | — |
| `panel` | `boolean \| PanelFrameConfig` | No | Opt-in panel chrome flags (floatable, left/right fixed, maximizable, minimizable, closeable). |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Types

- `ProductSideScrollFeatureProps`
- `ProductSideScrollItem`
