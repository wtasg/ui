# Select Component

**Status:** Stable

Accessible custom select built on Radix Select with trigger, portal content, groups, labels, items, and separators.

## Usage Example

```tsx
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@wtasnorg/ui";

function Example() {
  return (
    <Select defaultValue="design">
      <SelectTrigger aria-label="Team">
        <SelectValue placeholder="Select a team" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="design">Design</SelectItem>
        <SelectItem value="engineering">Engineering</SelectItem>
      </SelectContent>
    </Select>
  );
}
```

## Props

### `Select`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | No | — |
| `open` | `boolean` | No | — |
| `defaultOpen` | `boolean` | No | — |
| `onOpenChange` | `((open: boolean) => void)` | No | — |
| `dir` | `Direction` | No | — |
| `name` | `string` | No | — |
| `autoComplete` | `string` | No | — |
| `disabled` | `boolean` | No | — |
| `required` | `boolean` | No | — |
| `form` | `string` | No | — |
| `value` | `string` | No | — |
| `defaultValue` | `string` | No | — |
| `onValueChange` | `((value: string) => void)` | No | — |

### `SelectContent`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |
| `align` | `"start" \| "center" \| "end"` | No | — |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | No | — |
| `sideOffset` | `number` | No | — |
| `alignOffset` | `number` | No | — |
| `arrowPadding` | `number` | No | — |
| `avoidCollisions` | `boolean` | No | — |
| `collisionBoundary` | `Boundary \| Boundary[]` | No | — |
| `collisionPadding` | `number \| Partial<Record<"top" \| "right" \| "bottom" \| "left", number>>` | No | — |
| `collisionStrategy` | `CollisionStrategy` | No | — |
| `sticky` | `Sticky` | No | — |
| `hideWhenDetached` | `boolean` | No | — |
| `updatePositionStrategy` | `UpdatePositionStrategy` | No | — |
| `forceMount` | `true` | No | Used to force mounting when more control is needed. Useful when controlling animation with React animation libraries. |
| `onCloseAutoFocus` | `((event: Event) => void)` | No | Event handler called when auto-focusing on close. Can be prevented. |
| `onEscapeKeyDown` | `((event: KeyboardEvent) => void)` | No | Event handler called when the escape key is down. Can be prevented. |
| `onPointerDownOutside` | `((event: PointerDownOutsideEvent) => void)` | No | Event handler called when the a \`pointerdown\` event happens outside of the \`DismissableLayer\`. Can be prevented. |
| `position` | `Position` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `SelectGroup`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `SelectItem`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | No | — |
| `asChild` | `boolean` | No | — |
| `value` | `string` | Yes | — |
| `textValue` | `string` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `SelectLabel`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `SelectSeparator`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `SelectTrigger`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `SelectValue`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `placeholder` | `ReactNode` | No | — |
| `asChild` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Subcomponents & Utilities

### `SelectContent`

_Component_

Component exported from `src/packages/ui/src/primitives/Select.tsx`.


### `SelectGroup`

_Component_

Component exported from `src/packages/ui/src/primitives/Select.tsx`.


### `SelectItem`

_Component_

Component exported from `src/packages/ui/src/primitives/Select.tsx`.


### `SelectLabel`

_Component_

Component exported from `src/packages/ui/src/primitives/Select.tsx`.


### `SelectSeparator`

_Component_

Component exported from `src/packages/ui/src/primitives/Select.tsx`.


### `SelectTrigger`

_Component_

Component exported from `src/packages/ui/src/primitives/Select.tsx`.


### `SelectValue`

_Component_

Component exported from `src/packages/ui/src/primitives/Select.tsx`.
