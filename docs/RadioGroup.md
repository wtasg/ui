# RadioGroup Component

**Status:** Stable

Mutually exclusive radio group and radio item components with optional labels and descriptions.

## Props

### `RadioGroup`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | No | — |
| `asChild` | `boolean` | No | — |
| `form` | `string` | No | — |
| `name` | `string` | No | — |
| `value` | `string \| null` | No | — |
| `defaultValue` | `string` | No | — |
| `dir` | `Direction` | No | — |
| `required` | `boolean` | No | — |
| `orientation` | `Orientation` | No | — |
| `loop` | `boolean` | No | — |
| `onValueChange` | `((value: string) => void)` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `RadioGroupItem`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `className` | `string` | No | — |
| `label` | `ReactNode` | No | — |
| `description` | `ReactNode` | No | — |
| `asChild` | `boolean` | No | — |
| `value` | `string` | Yes | — |
| `checked` | `boolean` | No | — |
| `required` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Subcomponents & Utilities

### `RadioGroupItem`

_Component_

Individual radio option with optional label and description.


## Types

- `RadioGroupItemProps`
- `RadioGroupProps`
