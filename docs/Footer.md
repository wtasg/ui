# Footer Component

**Status:** Stable

Multi-column page footer with brand content, link columns, social links, and bottom content.

## Props

### `Footer`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `logo` | `ReactNode` | No | Logo or brand element |
| `description` | `ReactNode` | No | Footer description/tagline |
| `columns` | `FooterColumn[]` | No | Navigation columns |
| `socialLinks` | `ReactNode` | No | Social links or icons |
| `bottomContent` | `ReactNode` | No | Bottom bar content (copyright, etc.) |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Types

- `FooterProps`
- `FooterColumn`
