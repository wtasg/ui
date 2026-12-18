# Sheet Component

**Status:** Stable

Accessible drawer/sheet built on Radix Dialog with top, bottom, left, and right sides, header, footer, and close controls.

## Props

### `Sheet`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | No | — |
| `open` | `boolean` | No | — |
| `defaultOpen` | `boolean` | No | — |
| `onOpenChange` | `((open: boolean) => void)` | No | — |
| `modal` | `boolean` | No | — |

### `SheetClose`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `SheetContent`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |
| `forceMount` | `true` | No | Used to force mounting when more control is needed. Useful when controlling animation with React animation libraries. |
| `onCloseAutoFocus` | `((event: Event) => void)` | No | Event handler called when auto-focusing on close. Can be prevented. |
| `onEscapeKeyDown` | `((event: KeyboardEvent) => void)` | No | Event handler called when the escape key is down. Can be prevented. |
| `onPointerDownOutside` | `((event: PointerDownOutsideEvent) => void)` | No | Event handler called when the a \`pointerdown\` event happens outside of the \`DismissableLayer\`. Can be prevented. |
| `deferPointerDownOutside` | `boolean` | No | When \`true\`, a \`'pointerdown'\` event outside of the layered element will wait for the interaction's click event before dispatching, allowing third-party code to stop propagation of later events and cancel dismissal. |
| `onFocusOutside` | `((event: FocusOutsideEvent) => void)` | No | Event handler called when the focus moves outside of the \`DismissableLayer\`. Can be prevented. |
| `onInteractOutside` | `((event: PointerDownOutsideEvent \| FocusOutsideEvent) => void)` | No | Event handler called when an interaction happens outside the \`DismissableLayer\`. Specifically, when a \`pointerdown\` event happens outside or focus moves outside of it. Can be prevented. |
| `onOpenAutoFocus` | `((event: Event) => void)` | No | Event handler called when auto-focusing on open. Can be prevented. |
| `side` | `"top" \| "right" \| "bottom" \| "left" \| null` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `SheetDescription`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `SheetOverlay`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |
| `forceMount` | `true` | No | Used to force mounting when more control is needed. Useful when controlling animation with React animation libraries. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `SheetPortal`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | No | — |
| `container` | `Element \| DocumentFragment \| null` | No | Specify a container element to portal the content into. |
| `forceMount` | `true` | No | Used to force mounting when more control is needed. Useful when controlling animation with React animation libraries. |

### `SheetTitle`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `SheetTrigger`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Subcomponents & Utilities

### `SheetClose`

_Component_

Component exported from `src/packages/ui/src/components/Sheet.tsx`.


### `SheetContent`

_Component_

Component exported from `src/packages/ui/src/components/Sheet.tsx`.


### `SheetDescription`

_Component_

Component exported from `src/packages/ui/src/components/Sheet.tsx`.


### `SheetFooter`

_Component_

Component exported from `src/packages/ui/src/components/Sheet.tsx`.


### `SheetHeader`

_Component_

Component exported from `src/packages/ui/src/components/Sheet.tsx`.


### `SheetOverlay`

_Component_

Component exported from `src/packages/ui/src/components/Sheet.tsx`.


### `SheetPortal`

_Component_

Component exported from `src/packages/ui/src/components/Sheet.tsx`.


### `SheetTitle`

_Component_

Component exported from `src/packages/ui/src/components/Sheet.tsx`.


### `SheetTrigger`

_Component_

Component exported from `src/packages/ui/src/components/Sheet.tsx`.


### `sheetVariants`

_Utility_

Utility exported from `src/packages/ui/src/components/Sheet.tsx`.


## Types

- `SheetContentProps`
