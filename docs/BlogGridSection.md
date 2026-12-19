# BlogGridSection Component

**Status:** Stable

Blog post grid with default card rendering or a custom renderer.

## Props

### `BlogGridSection`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `heading` | `ReactNode` | No | Section heading |
| `subtitle` | `ReactNode` | No | Section subtitle |
| `posts` | `BlogPost[]` | No | Array of blog posts |
| `renderPost` | `((post: BlogPost, index: number) => ReactNode)` | No | Render function for custom card rendering |
| `panel` | `boolean \| PanelFrameConfig` | No | Opt-in panel chrome flags (floatable, left/right fixed, maximizable, minimizable, closeable). |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Types

- `BlogGridSectionProps`
- `BlogPost`
