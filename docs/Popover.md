# Popover Component

**Status:** Stable

Accessible anchored popover with portal content, trigger, anchor, and close helpers.

## Props

### `Popover`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | No | — |
| `open` | `boolean` | No | — |
| `defaultOpen` | `boolean` | No | — |
| `onOpenChange` | `((open: boolean) => void)` | No | — |
| `modal` | `boolean` | No | — |

### `PopoverAnchor`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |
| `virtualRef` | `RefObject<Measurable \| null>` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `PopoverClose`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `PopoverContent`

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
| `deferPointerDownOutside` | `boolean` | No | When \`true\`, a \`'pointerdown'\` event outside of the layered element will wait for the interaction's click event before dispatching, allowing third-party code to stop propagation of later events and cancel dismissal. |
| `onFocusOutside` | `((event: FocusOutsideEvent) => void)` | No | Event handler called when the focus moves outside of the \`DismissableLayer\`. Can be prevented. |
| `onInteractOutside` | `((event: PointerDownOutsideEvent \| FocusOutsideEvent) => void)` | No | Event handler called when an interaction happens outside the \`DismissableLayer\`. Specifically, when a \`pointerdown\` event happens outside or focus moves outside of it. Can be prevented. |
| `onOpenAutoFocus` | `((event: Event) => void)` | No | Event handler called when auto-focusing on open. Can be prevented. |
| `loopFocus` | `boolean` | No | When \`true\`, tabbing from the last item will focus the first tabbable and shift+tab from the first item will focus the last tabbable. When \`false\`, tabbing out of the content follows the trigger's place in the tab order: tab from the last item focuses the next tabbable after the trigger, and shift+tab from the first item focuses the trigger. Only applies to non-modal popovers, modal popovers always loop focus. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `PopoverTrigger`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Subcomponents & Utilities

### `PopoverAnchor`

_Component_

Component exported from `src/packages/ui/src/components/Popover.tsx`.


### `PopoverClose`

_Component_

Component exported from `src/packages/ui/src/components/Popover.tsx`.


### `PopoverContent`

_Component_

Component exported from `src/packages/ui/src/components/Popover.tsx`.


### `PopoverTrigger`

_Component_

Component exported from `src/packages/ui/src/components/Popover.tsx`.
