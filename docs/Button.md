# Button Component

**Status:** Stable

Button component for triggering actions or navigating to links, with priorities, shapes, sizes, icons, and loading states.

## Subcomponents & Utilities

### `ButtonGroup`

_Component_

ButtonGroup groups multiple buttons together in a contiguous flex container.


### `ButtonLink`

_Component_

ButtonLink component that acts as a wrapper around Button specifically optimized for links.


### `IconButton`

_Component_

IconButton renders a button enclosing a single icon with a defaults circular shape.


### `buttonVariants`

_Utility_

Utility exported from `src/packages/ui/src/primitives/Button.tsx`.


## Types

- `ButtonGroupProps`
- `ButtonLinkProps`
- `ButtonPriority`
- `ButtonProps`
- `ButtonShape`
- `ButtonSize`
- `IconButtonProps`

## Usage Example

```tsx
import { Button, ButtonGroup, ButtonLink, IconButton } from "@wtasnorg/ui";

function Example() {
  return (
    <ButtonGroup>
      <Button priority="primary" size="default">Save</Button>
      <Button priority="secondary" size="default">Cancel</Button>
      <ButtonLink href="/docs" priority="tertiary">Docs</ButtonLink>
      <IconButton ariaLabel="Add item" icon={<span aria-hidden="true">+</span>} />
    </ButtonGroup>
  );
}
```
