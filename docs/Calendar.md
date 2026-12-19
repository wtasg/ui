# Calendar Component

**Status:** Stable

Accessible month calendar for single date selection with min/max bounds, weekend disabling, and controlled month navigation.

## Usage Example

```tsx
import { Calendar } from "@wtasnorg/ui";

function Example() {
  return <Calendar defaultMonth={new Date(2027, 0, 1)} onChange={(date) => console.log(date)} />;
}
```

## Props

### `Calendar`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `value` | `Date \| null` | No | — |
| `defaultValue` | `Date \| null` | No | — |
| `onChange` | `((date: Date) => void)` | No | — |
| `month` | `Date` | No | — |
| `defaultMonth` | `Date` | No | — |
| `onMonthChange` | `((month: Date) => void)` | No | — |
| `minDate` | `Date` | No | — |
| `maxDate` | `Date` | No | — |
| `disabled` | `boolean` | No | — |
| `disableWeekends` | `boolean` | No | — |
| `panel` | `boolean \| PanelFrameConfig` | No | Opt-in panel chrome flags (floatable, left/right fixed, maximizable, minimizable, closeable). |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Types

- `CalendarProps`
