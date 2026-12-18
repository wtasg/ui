# DatePicker Component

**Status:** Stable

Popover date picker combining Calendar with a formatted trigger, optional label, and clear action.

## Usage Example

```tsx
import { DatePicker } from "@wtasnorg/ui";

function Example() {
  const [date, setDate] = React.useState<Date | null>(new Date());
  return <DatePicker label="Due date" value={date} onChange={setDate} />;
}
```

## Props

### `DatePicker`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `value` | `Date \| null` | No | — |
| `defaultValue` | `Date \| null` | No | — |
| `onChange` | `((date: Date \| null) => void)` | No | — |
| `placeholder` | `string` | No | — |
| `disabled` | `boolean` | No | — |
| `minDate` | `Date` | No | — |
| `maxDate` | `Date` | No | — |
| `formatDate` | `((date: Date) => string)` | No | — |
| `label` | `ReactNode` | No | — |
| `id` | `string` | No | — |
| `className` | `string` | No | — |

## Types

- `DatePickerProps`
