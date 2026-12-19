# DropdownMenu Component

**Status:** Stable

Accessible dropdown menu with groups, labels, shortcuts, checkbox and radio items, submenus, and portals.

## Props

### `DropdownMenu`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | No | — |
| `dir` | `Direction` | No | — |
| `open` | `boolean` | No | — |
| `defaultOpen` | `boolean` | No | — |
| `onOpenChange` | `((open: boolean) => void)` | No | — |
| `modal` | `boolean` | No | — |

### `DropdownMenuTrigger`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `DropdownMenuContent`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |
| `align` | `"start" \| "center" \| "end"` | No | — |
| `loop` | `boolean` | No | Whether keyboard navigation should loop around |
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
| `onEscapeKeyDown` | `((event: KeyboardEvent) => void)` | No | — |
| `onPointerDownOutside` | `((event: PointerDownOutsideEvent) => void)` | No | — |
| `onFocusOutside` | `((event: FocusOutsideEvent) => void)` | No | — |
| `onInteractOutside` | `((event: PointerDownOutsideEvent \| FocusOutsideEvent) => void)` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `DropdownMenuItem`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | No | — |
| `asChild` | `boolean` | No | — |
| `onSelect` | `((event: Event) => void)` | No | — |
| `textValue` | `string` | No | — |
| `inset` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `DropdownMenuCheckboxItem`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | No | — |
| `asChild` | `boolean` | No | — |
| `onSelect` | `((event: Event) => void)` | No | — |
| `checked` | `CheckedState` | No | — |
| `onCheckedChange` | `((checked: boolean) => void)` | No | — |
| `textValue` | `string` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `DropdownMenuRadioItem`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | No | — |
| `asChild` | `boolean` | No | — |
| `value` | `string` | Yes | — |
| `onSelect` | `((event: Event) => void)` | No | — |
| `textValue` | `string` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `DropdownMenuLabel`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |
| `inset` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `DropdownMenuSeparator`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `DropdownMenuGroup`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `DropdownMenuPortal`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | No | — |
| `container` | `Element \| DocumentFragment \| null` | No | Specify a container element to portal the content into. |
| `forceMount` | `true` | No | Used to force mounting when more control is needed. Useful when controlling animation with React animation libraries. |

### `DropdownMenuSub`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | No | — |
| `open` | `boolean` | No | — |
| `defaultOpen` | `boolean` | No | — |
| `onOpenChange` | `((open: boolean) => void)` | No | — |

### `DropdownMenuSubContent`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |
| `align` | `AlignSubContent` | No | Controls the direction the subcontent appears from its anchor menu item Default: start |
| `loop` | `boolean` | No | Whether keyboard navigation should loop around |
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
| `onEscapeKeyDown` | `((event: KeyboardEvent) => void)` | No | — |
| `onPointerDownOutside` | `((event: PointerDownOutsideEvent) => void)` | No | — |
| `onFocusOutside` | `((event: FocusOutsideEvent) => void)` | No | — |
| `onInteractOutside` | `((event: PointerDownOutsideEvent \| FocusOutsideEvent) => void)` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `DropdownMenuSubTrigger`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | No | — |
| `asChild` | `boolean` | No | — |
| `textValue` | `string` | No | — |
| `inset` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `DropdownMenuRadioGroup`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |
| `value` | `string` | No | — |
| `onValueChange` | `((value: string) => void)` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Subcomponents & Utilities

### `DropdownMenuTrigger`

_Component_

Component exported from `src/packages/ui/src/components/DropdownMenu.tsx`.


### `DropdownMenuContent`

_Component_

Component exported from `src/packages/ui/src/components/DropdownMenu.tsx`.


### `DropdownMenuItem`

_Component_

Component exported from `src/packages/ui/src/components/DropdownMenu.tsx`.


### `DropdownMenuCheckboxItem`

_Component_

Component exported from `src/packages/ui/src/components/DropdownMenu.tsx`.


### `DropdownMenuRadioItem`

_Component_

Component exported from `src/packages/ui/src/components/DropdownMenu.tsx`.


### `DropdownMenuLabel`

_Component_

Component exported from `src/packages/ui/src/components/DropdownMenu.tsx`.


### `DropdownMenuSeparator`

_Component_

Component exported from `src/packages/ui/src/components/DropdownMenu.tsx`.


### `DropdownMenuShortcut`

_Component_

Component exported from `src/packages/ui/src/components/DropdownMenu.tsx`.


### `DropdownMenuGroup`

_Component_

Component exported from `src/packages/ui/src/components/DropdownMenu.tsx`.


### `DropdownMenuPortal`

_Component_

Component exported from `src/packages/ui/src/components/DropdownMenu.tsx`.


### `DropdownMenuSub`

_Component_

Component exported from `src/packages/ui/src/components/DropdownMenu.tsx`.


### `DropdownMenuSubContent`

_Component_

Component exported from `src/packages/ui/src/components/DropdownMenu.tsx`.


### `DropdownMenuSubTrigger`

_Component_

Component exported from `src/packages/ui/src/components/DropdownMenu.tsx`.


### `DropdownMenuRadioGroup`

_Component_

Component exported from `src/packages/ui/src/components/DropdownMenu.tsx`.
