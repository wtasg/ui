# Slider Component

**Status:** Stable

Accessible single-value or range slider with optional value display and custom formatting.

## Props

### `Slider`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `className` | `string` | No | — |
| `value` | `number[]` | No | — |
| `defaultValue` | `number[]` | No | — |
| `onValueChange` | `((value: number[]) => void)` | No | — |
| `showValue` | `boolean` | No | Displays the current value next to the slider. |
| `formatValue` | `((value: number) => string)` | No | Custom formatter for the displayed value. |
| `disabled` | `boolean` | No | — |
| `asChild` | `boolean` | No | — |
| `form` | `string` | No | — |
| `name` | `string` | No | — |
| `dir` | `Direction` | No | — |
| `step` | `number` | No | — |
| `max` | `number` | No | — |
| `min` | `number` | No | — |
| `orientation` | `Orientation` | No | — |
| `inverted` | `boolean` | No | — |
| `thumbAlignment` | `ThumbAlignment` | No | How thumbs are positioned at the slider's edges and how they follow the pointer while dragging. - \`'edge-proportional'\`: Thumbs stop at the slider's edges, staying within its bounds. The value is proportional to the pointer's position along the whole slider, so pressing 25% of the way along always sets 25% of the range, regardless of thumb size or where a thumb was grabbed. To stay within bounds, a dragged thumb moves slightly less than the pointer. - \`'edge'\`: Thumbs stop at the slider's edges, staying within its bounds. Pressing the track moves a thumb's center to the pointer, and a dragged thumb keeps the point where it was grabbed under the pointer. - \`'center'\`: Thumbs are centered on the slider's edges at the minimum and maximum values, extending past them. |
| `minStepsBetweenThumbs` | `number` | No | — |
| `preserveThumbOrder` | `boolean` | No | When \`true\`, thumbs keep their relative order and won't cross over one another while dragging. Each thumb is constrained to the values of its neighbors instead of swapping positions when dragged past them. |
| `onValueCommit` | `((value: number[]) => void)` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Types

- `SliderProps`
