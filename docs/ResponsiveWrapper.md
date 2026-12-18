# ResponsiveWrapper Component

**Status:** Stable

Responsive container with desktop, tablet, and mobile layout modes plus an optional interactive preview toolbar.

## Props

### `ResponsiveWrapper`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | Yes | — |
| `containerClassName` | `string` | No | — |
| `maxWidthOverrides` | `Partial<Record<ResponsiveLayoutMode, string>>` | No | — |
| `paddingOverrides` | `Partial<Record<ResponsiveLayoutMode, string>>` | No | — |
| `layoutMode` | `ResponsiveLayoutMode` | No | — |
| `defaultLayoutMode` | `ResponsiveLayoutMode` | No | — |
| `onLayoutModeChange` | `((layoutMode: ResponsiveLayoutMode) => void)` | No | — |
| `preview` | `boolean` | No | — |
| `previewLabel` | `string` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Types

- `ResponsiveWrapperProps`
- `ResponsiveLayoutMode`
