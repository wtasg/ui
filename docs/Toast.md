# Toast Component

**Status:** Stable

Notification toast system with provider, viewport, titles, descriptions, actions, close controls, and variants.

## Props

### `ToastProvider`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | No | — |
| `label` | `string` | No | An author-localized label for each toast. Used to help screen reader users associate the interruption with a toast. |
| `duration` | `number` | No | Time in milliseconds that each toast should remain visible for. |
| `swipeDirection` | `SwipeDirection` | No | Direction of pointer swipe that should close the toast. |
| `swipeThreshold` | `number` | No | Distance in pixels that the swipe must pass before a close is triggered. |
| `announcerContainer` | `Element \| DocumentFragment` | No | An optional container where the toast announcements should be appended. This is useful when working with focus traps or modal dialogs that make other elements inert. |

### `ToastViewport`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |
| `label` | `string` | No | An author-localized label for the toast viewport to provide context for screen reader users when navigating page landmarks. The available \`{hotkey}\` placeholder will be replaced for you. |
| `hotkey` | `string[]` | No | The keys to use as the keyboard shortcut that will move focus to the toast viewport. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `Toast`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |
| `type` | `ToastType` | No | — |
| `onPause` | `(() => void)` | No | — |
| `forceMount` | `true` | No | Used to force mounting when more control is needed. Useful when controlling animation with React animation libraries. |
| `onEscapeKeyDown` | `((event: KeyboardEvent) => void)` | No | — |
| `defaultOpen` | `boolean` | No | — |
| `open` | `boolean` | No | — |
| `onOpenChange` | `((open: boolean) => void)` | No | — |
| `duration` | `number` | No | Time in milliseconds that toast should remain visible for. Overrides value given to \`ToastProvider\`. |
| `onResume` | `(() => void)` | No | — |
| `onSwipeStart` | `((event: SwipeEvent) => void)` | No | — |
| `onSwipeMove` | `((event: SwipeEvent) => void)` | No | — |
| `onSwipeCancel` | `((event: SwipeEvent) => void)` | No | — |
| `onSwipeEnd` | `((event: SwipeEvent) => void)` | No | — |
| `variant` | `"success" \| "warning" \| "default" \| "destructive" \| null` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `ToastTitle`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `ToastDescription`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `ToastClose`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `ToastAction`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |
| `altText` | `string` | Yes | A short description for an alternate way to carry out the action. For screen reader users who will not be able to navigate to the button easily/quickly. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Subcomponents & Utilities

### `ToastProvider`

_Component_

Component exported from `src/packages/ui/src/components/Toast.tsx`.


### `ToastViewport`

_Component_

Component exported from `src/packages/ui/src/components/Toast.tsx`.


### `ToastTitle`

_Component_

Component exported from `src/packages/ui/src/components/Toast.tsx`.


### `ToastDescription`

_Component_

Component exported from `src/packages/ui/src/components/Toast.tsx`.


### `ToastClose`

_Component_

Component exported from `src/packages/ui/src/components/Toast.tsx`.


### `ToastAction`

_Component_

Component exported from `src/packages/ui/src/components/Toast.tsx`.


### `toastVariants`

_Utility_

Utility exported from `src/packages/ui/src/components/Toast.tsx`.


## Types

- `ToastActionElement`
