# HoverCard Component

**Status:** Stable

Accessible hover and focus card with portal content and configurable alignment.

## Props

### `HoverCard`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | No | — |
| `open` | `boolean` | No | — |
| `defaultOpen` | `boolean` | No | — |
| `onOpenChange` | `((open: boolean) => void)` | No | — |
| `openDelay` | `number` | No | — |
| `closeDelay` | `number` | No | — |

### `HoverCardContent`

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
| `onEscapeKeyDown` | `((event: KeyboardEvent) => void)` | No | Event handler called when the escape key is down. Can be prevented. |
| `onPointerDownOutside` | `((event: PointerDownOutsideEvent) => void)` | No | Event handler called when the a \`pointerdown\` event happens outside of the \`HoverCard\`. Can be prevented. |
| `onFocusOutside` | `((event: FocusOutsideEvent) => void)` | No | Event handler called when the focus moves outside of the \`HoverCard\`. Can be prevented. |
| `onInteractOutside` | `((event: PointerDownOutsideEvent \| FocusOutsideEvent) => void)` | No | Event handler called when an interaction happens outside the \`HoverCard\`. Specifically, when a \`pointerdown\` event happens outside or focus moves outside of it. Can be prevented. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `HoverCardTrigger`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Subcomponents & Utilities

### `HoverCardContent`

_Component_

Component exported from `src/packages/ui/src/components/HoverCard.tsx`.


### `HoverCardTrigger`

_Component_

Component exported from `src/packages/ui/src/components/HoverCard.tsx`.
