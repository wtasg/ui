# Tooltip Component

**Status:** Stable

Accessible hover and focus tooltip with configurable placement and animation.

## Props

### `Tooltip`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | No | — |
| `open` | `boolean` | No | — |
| `defaultOpen` | `boolean` | No | — |
| `onOpenChange` | `((open: boolean) => void)` | No | — |
| `delayDuration` | `number` | No | The duration from when the pointer enters the trigger until the tooltip gets opened. This will override the prop with the same name passed to Provider. |
| `disableHoverableContent` | `boolean` | No | When \`true\`, trying to hover the content will result in the tooltip closing as the pointer leaves the trigger. |

### `TooltipTrigger`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `TooltipContent`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |
| `aria-label` | `string` | No | A more descriptive label for accessibility purpose |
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
| `onPointerDownOutside` | `((event: PointerDownOutsideEvent) => void)` | No | Event handler called when the a \`pointerdown\` event happens outside of the \`Tooltip\`. Can be prevented. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `TooltipProvider`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | Yes | — |
| `delayDuration` | `number` | No | The duration from when the pointer enters the trigger until the tooltip gets opened. |
| `skipDelayDuration` | `number` | No | How much time a user has to enter another trigger without incurring a delay again. |
| `disableHoverableContent` | `boolean` | No | When \`true\`, trying to hover the content will result in the tooltip closing as the pointer leaves the trigger. |

## Subcomponents & Utilities

### `TooltipTrigger`

_Component_

Component exported from `src/packages/ui/src/components/Tooltip.tsx`.


### `TooltipContent`

_Component_

Component exported from `src/packages/ui/src/components/Tooltip.tsx`.


### `TooltipProvider`

_Component_

Component exported from `src/packages/ui/src/components/Tooltip.tsx`.
