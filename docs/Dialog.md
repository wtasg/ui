# Dialog Component

**Status:** Stable

Accessible modal dialog with overlay, portal, header/footer helpers, title, description, and close controls.

## Usage Example

```tsx
import { Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@wtasnorg/ui";

function Example() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Example dialog</DialogTitle>
          <DialogDescription>This is a modal dialog example.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button priority="tertiary">Cancel</Button>
          </DialogClose>
          <Button>Confirm</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
```

## Props

### `Dialog`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | No | — |
| `open` | `boolean` | No | — |
| `defaultOpen` | `boolean` | No | — |
| `onOpenChange` | `((open: boolean) => void)` | No | — |
| `modal` | `boolean` | No | — |

### `DialogPortal`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | No | — |
| `container` | `Element \| DocumentFragment \| null` | No | Specify a container element to portal the content into. |
| `forceMount` | `true` | No | Used to force mounting when more control is needed. Useful when controlling animation with React animation libraries. |

### `DialogOverlay`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |
| `forceMount` | `true` | No | Used to force mounting when more control is needed. Useful when controlling animation with React animation libraries. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `DialogClose`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `DialogTrigger`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `DialogContent`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |
| `forceMount` | `true` | No | Used to force mounting when more control is needed. Useful when controlling animation with React animation libraries. |
| `deferPointerDownOutside` | `boolean` | No | When \`true\`, a \`'pointerdown'\` event outside of the layered element will wait for the interaction's click event before dispatching, allowing third-party code to stop propagation of later events and cancel dismissal. |
| `onEscapeKeyDown` | `((event: KeyboardEvent) => void)` | No | Event handler called when the escape key is down. Can be prevented. |
| `onPointerDownOutside` | `((event: PointerDownOutsideEvent) => void)` | No | Event handler called when the a \`pointerdown\` event happens outside of the \`DismissableLayer\`. Can be prevented. |
| `onFocusOutside` | `((event: FocusOutsideEvent) => void)` | No | Event handler called when the focus moves outside of the \`DismissableLayer\`. Can be prevented. |
| `onInteractOutside` | `((event: PointerDownOutsideEvent \| FocusOutsideEvent) => void)` | No | Event handler called when an interaction happens outside the \`DismissableLayer\`. Specifically, when a \`pointerdown\` event happens outside or focus moves outside of it. Can be prevented. |
| `onOpenAutoFocus` | `((event: Event) => void)` | No | Event handler called when auto-focusing on open. Can be prevented. |
| `onCloseAutoFocus` | `((event: Event) => void)` | No | Event handler called when auto-focusing on close. Can be prevented. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `DialogTitle`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `DialogDescription`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Subcomponents & Utilities

### `DialogPortal`

_Component_

DialogPortal renders the dialog content into a React portal.


### `DialogOverlay`

_Component_

DialogOverlay provides a semi-transparent backdrop behind the active dialog content.


### `DialogClose`

_Component_

DialogClose is the button that closes the dialog.


### `DialogTrigger`

_Component_

DialogTrigger is the button that opens the dialog.


### `DialogContent`

_Component_

DialogContent represents the main modal container holding title, body, and action buttons.


### `DialogHeader`

_Component_

DialogHeader represents the top header section of the modal container.


### `DialogFooter`

_Component_

DialogFooter represents the bottom footer section containing action buttons.


### `DialogTitle`

_Component_

DialogTitle provides an accessible label and title for the modal screen.


### `DialogDescription`

_Component_

DialogDescription provides an accessible helper description for the modal screen content.
