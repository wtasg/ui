# TestimonialSection Component

**Status:** Stable

Testimonial grid with quotes, authors, roles, and optional avatars.

## Props

### `TestimonialSection`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `heading` | `ReactNode` | No | Section heading |
| `subtitle` | `ReactNode` | No | Section subtitle |
| `testimonials` | `Testimonial[]` | No | Array of testimonials |
| `panel` | `boolean \| PanelFrameConfig` | No | Opt-in panel chrome flags (floatable, left/right fixed, maximizable, minimizable, closeable). |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Types

- `TestimonialSectionProps`
- `Testimonial`
