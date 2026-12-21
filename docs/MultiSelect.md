# MultiSelect Component

**Status:** Stable

Accessible multi-select combobox with removable tags, filtering, keyboard navigation, controlled or uncontrolled state, disabled options, and selection limits.

## Usage Example

```tsx
import { MultiSelect } from "@wtasnorg/ui";

function Example() {
  return (
    <MultiSelect
      inputLabel="Assign reviewers"
      defaultValue={["design"]}
      options={[
        { value: "design", label: "Design" },
        { value: "engineering", label: "Engineering" },
        { value: "support", label: "Support" },
      ]}
    />
  );
}
```

## Props

### `MultiSelect`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `options` | `MultiSelectOption[]` | Yes | Available options. |
| `value` | `string[]` | No | Controlled selected values. |
| `defaultValue` | `string[]` | No | Initial selected values for uncontrolled usage. |
| `onChange` | `((value: string[]) => void)` | No | Called with the next selected values. |
| `placeholder` | `string` | No | Placeholder shown when the search input is empty. |
| `inputLabel` | `string` | No | Accessible name for the search input. Defaults to \`placeholder\`. |
| `emptyMessage` | `string` | No | Message shown when filtering returns no options. |
| `disabled` | `boolean` | No | Disables selection, removal, and clearing. |
| `maxSelected` | `number` | No | Maximum number of selected values. |
| `allowClear` | `boolean` | No | Shows a clear-all action when values are selected. |
| `name` | `string` | No | Form field name. Renders one hidden input per selected value. |
| `id` | `string` | No | Input element id. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Types

- `MultiSelectOption` — Option displayed in a {@link MultiSelect}.
- `MultiSelectProps`
