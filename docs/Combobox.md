# Combobox Component

**Status:** Stable

Searchable combobox with filtering, keyboard navigation, descriptions, disabled options, and optional clear action.

## Props

### `Combobox`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `options` | `ComboboxOption[]` | Yes | — |
| `value` | `string \| null` | No | — |
| `defaultValue` | `string \| null` | No | — |
| `onChange` | `((value: string \| null) => void)` | No | — |
| `inputValue` | `string` | No | — |
| `defaultInputValue` | `string` | No | — |
| `onInputChange` | `((value: string) => void)` | No | — |
| `placeholder` | `string` | No | — |
| `inputLabel` | `string` | No | Accessible name for the search input. Defaults to \`placeholder\`. |
| `emptyMessage` | `string` | No | — |
| `disabled` | `boolean` | No | — |
| `allowClear` | `boolean` | No | — |
| `name` | `string` | No | — |
| `id` | `string` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Types

- `ComboboxOption`
- `ComboboxProps`
