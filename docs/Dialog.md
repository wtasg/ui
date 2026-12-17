# Dialog Component

**Status:** Stable

Accessible modal dialog with overlay, portal, header/footer helpers, title, description, and close controls.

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
