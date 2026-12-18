# NavigationMenu Component

**Status:** Stable

Responsive navigation menu with flyout content, shared trigger styling, viewport, and indicator helpers.

## Props

### `NavigationMenu`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |
| `value` | `string` | No | — |
| `defaultValue` | `string` | No | — |
| `dir` | `Direction` | No | — |
| `orientation` | `Orientation` | No | — |
| `onValueChange` | `((value: string) => void)` | No | — |
| `activationMode` | `ActivationMode` | No | Whether an item is activated automatically or manually. - \`"automatic"\`: hovering or focusing a trigger opens its item, and moving away closes it after a short delay. - \`"manual"\`: clicking a trigger toggles the item; hover and focus are ignored |
| `delayDuration` | `number` | No | The duration from when the pointer enters the trigger until the tooltip gets opened. When \`activationMode\` is \`manual\`, this prop is ignored. |
| `skipDelayDuration` | `number` | No | How much time a user has to enter another trigger without incurring a delay again. When \`activationMode\` is \`manual\`, this prop is ignored. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `NavigationMenuList`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `NavigationMenuItem`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `value` | `string` | No | — |
| `asChild` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `NavigationMenuContent`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |
| `forceMount` | `true` | No | Used to force mounting when more control is needed. Useful when controlling animation with React animation libraries. |
| `onEscapeKeyDown` | `((event: KeyboardEvent) => void)` | No | Event handler called when the escape key is down. Can be prevented. |
| `onPointerDownOutside` | `((event: PointerDownOutsideEvent) => void)` | No | Event handler called when the a \`pointerdown\` event happens outside of the \`DismissableLayer\`. Can be prevented. |
| `deferPointerDownOutside` | `boolean` | No | When \`true\`, a \`'pointerdown'\` event outside of the layered element will wait for the interaction's click event before dispatching, allowing third-party code to stop propagation of later events and cancel dismissal. |
| `onFocusOutside` | `((event: FocusOutsideEvent) => void)` | No | Event handler called when the focus moves outside of the \`DismissableLayer\`. Can be prevented. |
| `onInteractOutside` | `((event: PointerDownOutsideEvent \| FocusOutsideEvent) => void)` | No | Event handler called when an interaction happens outside the \`DismissableLayer\`. Specifically, when a \`pointerdown\` event happens outside or focus moves outside of it. Can be prevented. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `NavigationMenuTrigger`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `NavigationMenuLink`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |
| `onSelect` | `((event: Event) => void)` | No | — |
| `active` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `NavigationMenuIndicator`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |
| `forceMount` | `true` | No | Used to force mounting when more control is needed. Useful when controlling animation with React animation libraries. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `NavigationMenuViewport`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |
| `forceMount` | `true` | No | Used to force mounting when more control is needed. Useful when controlling animation with React animation libraries. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Subcomponents & Utilities

### `NavigationMenuList`

_Component_

Component exported from `src/packages/ui/src/components/NavigationMenu.tsx`.


### `NavigationMenuItem`

_Component_

Component exported from `src/packages/ui/src/components/NavigationMenu.tsx`.


### `NavigationMenuContent`

_Component_

Component exported from `src/packages/ui/src/components/NavigationMenu.tsx`.


### `NavigationMenuTrigger`

_Component_

Component exported from `src/packages/ui/src/components/NavigationMenu.tsx`.


### `NavigationMenuLink`

_Component_

Component exported from `src/packages/ui/src/components/NavigationMenu.tsx`.


### `NavigationMenuIndicator`

_Component_

Component exported from `src/packages/ui/src/components/NavigationMenu.tsx`.


### `NavigationMenuViewport`

_Component_

Component exported from `src/packages/ui/src/components/NavigationMenu.tsx`.


### `navigationMenuTriggerStyle`

_Utility_

Utility exported from `src/packages/ui/src/components/NavigationMenu.tsx`.
