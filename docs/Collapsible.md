# Collapsible Component

**Status:** Stable

Accessible collapsible content region with trigger and animated content helpers.

## Props

### `Collapsible`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `defaultOpen` | `boolean` | No | — |
| `open` | `boolean` | No | — |
| `disabled` | `boolean` | No | — |
| `onOpenChange` | `((open: boolean) => void)` | No | — |
| `asChild` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `CollapsibleContent`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |
| `forceMount` | `true` | No | Used to force mounting when more control is needed. Useful when controlling animation with React animation libraries. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `CollapsibleTrigger`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Subcomponents & Utilities

### `CollapsibleContent`

_Component_

Component exported from `src/packages/ui/src/components/Collapsible.tsx`.


### `CollapsibleTrigger`

_Component_

Component exported from `src/packages/ui/src/components/Collapsible.tsx`.
