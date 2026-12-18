# Progress Component

**Status:** Stable

Accessible determinate or indeterminate progress bar with customizable indicator styling.

## Props

### `Progress`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `indicatorClassName` | `string` | No | Optional class name for the filled progress indicator. |
| `asChild` | `boolean` | No | — |
| `value` | `number \| null` | No | — |
| `max` | `number` | No | — |
| `getValueLabel` | `((value: number, max: number) => string)` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Types

- `ProgressProps`
