# Checkbox Component

**Status:** Stable

Accessible checkbox with checked, indeterminate, disabled, and form states plus optional label and description.

## Usage Example

```tsx
import { Checkbox } from "@wtasnorg/ui";

function Example() {
  return (
    <Checkbox
      label="Email notifications"
      description="Receive updates about your account."
      defaultChecked
    />
  );
}
```

## Props

### `Checkbox`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `className` | `string` | No | — |
| `label` | `ReactNode` | No | Primary label rendered next to the checkbox. |
| `description` | `ReactNode` | No | Supporting description rendered below the label. |
| `asChild` | `boolean` | No | — |
| `defaultChecked` | `CheckedState` | No | — |
| `checked` | `CheckedState` | No | — |
| `required` | `boolean` | No | — |
| `onCheckedChange` | `((checked: CheckedState) => void)` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Types

- `CheckboxProps`
