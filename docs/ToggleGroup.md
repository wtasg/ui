# ToggleGroup Component

**Status:** Stable

Accessible single or multiple toggle group with variant and size-aware toggle items.

## Props

### `ToggleGroup`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | No | Whether the group is disabled from user interaction. |
| `asChild` | `boolean` | No | — |
| `type` | `"multiple" \| "single"` | Yes | — |
| `value` | `string \| string[]` | No | The controlled stateful value of the item that is pressed. The controlled stateful value of the items that are pressed. |
| `defaultValue` | `string \| string[]` | No | The value of the item that is pressed when initially rendered. Use \`defaultValue\` if you do not need to control the state of a toggle group. The value of the items that are pressed when initially rendered. Use \`defaultValue\` if you do not need to control the state of a toggle group. |
| `dir` | `Direction` | No | — |
| `orientation` | `Orientation` | No | — |
| `loop` | `boolean` | No | — |
| `onValueChange` | `((value: string) => void) \| ((value: string[]) => void)` | No | The callback that fires when the value of the toggle group changes. The callback that fires when the state of the toggle group changes. |
| `rovingFocus` | `boolean` | No | Whether the group should maintain roving focus of its buttons. |
| `size` | `"default" \| "sm" \| "lg" \| null` | No | — |
| `variant` | `"default" \| "outline" \| null` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `ToggleGroupItem`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |
| `value` | `string` | Yes | A string value for the toggle group item. All items within a toggle group should use a unique value. |
| `size` | `"default" \| "sm" \| "lg" \| null` | No | — |
| `variant` | `"default" \| "outline" \| null` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Subcomponents & Utilities

### `ToggleGroupItem`

_Component_

Component exported from `src/packages/ui/src/components/ToggleGroup.tsx`.


### `toggleGroupItemVariants`

_Utility_

Utility exported from `src/packages/ui/src/components/ToggleGroup.tsx`.


### `toggleGroupVariants`

_Utility_

Utility exported from `src/packages/ui/src/components/ToggleGroup.tsx`.


## Types

- `ToggleGroupItemProps`
- `ToggleGroupProps`
