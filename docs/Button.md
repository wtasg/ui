# Button Component

**Status:** Stable

Button component for triggering actions or navigating to links, with priorities, shapes, sizes, icons, and loading states.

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

## Props

### `Button`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | No | — |
| `shape` | `"link" \| "rectangle" \| "square" \| "round" \| "circle" \| "squircle"` | No | — |
| `priority` | `"link" \| "primary" \| "secondary" \| "tertiary" \| "ghost" \| "danger" \| "success" \| "warning"` | No | — |
| `size` | `"default" \| "xs" \| "sm" \| "md" \| "lg" \| "xl" \| "icon"` | No | — |
| `disabled` | `boolean` | No | — |
| `loading` | `boolean` | No | — |
| `fullWidth` | `boolean` | No | — |
| `href` | `string` | No | — |
| `target` | `HTMLAttributeAnchorTarget` | No | — |
| `rel` | `string` | No | — |
| `onClick` | `MouseEventHandler<ButtonElement>` | No | — |
| `className` | `string` | No | — |
| `leftIcon` | `ReactNode` | No | — |
| `rightIcon` | `ReactNode` | No | — |
| `ariaLabel` | `string` | No | — |
| `variant` | `"link" \| "primary" \| "secondary" \| "tertiary" \| "ghost" \| "danger" \| "success" \| "warning" \| "default" \| "destructive" \| "outline" \| "minimal" \| "gradient" \| "elevated" \| "glass"` | No | — |
| `radius` | `"default" \| "px4" \| "percent4" \| "full"` | No | — |
| `asChild` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `ButtonGroup`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | Yes | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `ButtonLink`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `href` | `string` | Yes | — |
| `children` | `ReactNode` | No | — |
| `shape` | `"link" \| "rectangle" \| "square" \| "round" \| "circle" \| "squircle"` | No | — |
| `priority` | `"link" \| "primary" \| "secondary" \| "tertiary" \| "ghost" \| "danger" \| "success" \| "warning"` | No | — |
| `size` | `"default" \| "xs" \| "sm" \| "md" \| "lg" \| "xl" \| "icon"` | No | — |
| `disabled` | `boolean` | No | — |
| `loading` | `boolean` | No | — |
| `fullWidth` | `boolean` | No | — |
| `target` | `HTMLAttributeAnchorTarget` | No | — |
| `rel` | `string` | No | — |
| `onClick` | `MouseEventHandler<ButtonElement>` | No | — |
| `className` | `string` | No | — |
| `leftIcon` | `ReactNode` | No | — |
| `rightIcon` | `ReactNode` | No | — |
| `ariaLabel` | `string` | No | — |
| `variant` | `"link" \| "primary" \| "secondary" \| "tertiary" \| "ghost" \| "danger" \| "success" \| "warning" \| "default" \| "destructive" \| "outline" \| "minimal" \| "gradient" \| "elevated" \| "glass"` | No | — |
| `radius` | `"default" \| "px4" \| "percent4" \| "full"` | No | — |
| `asChild` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `IconButton`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `icon` | `ReactNode` | No | — |
| `children` | `ReactNode` | No | — |
| `shape` | `"link" \| "rectangle" \| "square" \| "round" \| "circle" \| "squircle"` | No | — |
| `priority` | `"link" \| "primary" \| "secondary" \| "tertiary" \| "ghost" \| "danger" \| "success" \| "warning"` | No | — |
| `size` | `"default" \| "xs" \| "sm" \| "md" \| "lg" \| "xl" \| "icon"` | No | — |
| `disabled` | `boolean` | No | — |
| `loading` | `boolean` | No | — |
| `fullWidth` | `boolean` | No | — |
| `href` | `string` | No | — |
| `target` | `HTMLAttributeAnchorTarget` | No | — |
| `rel` | `string` | No | — |
| `onClick` | `MouseEventHandler<ButtonElement>` | No | — |
| `className` | `string` | No | — |
| `leftIcon` | `ReactNode` | No | — |
| `rightIcon` | `ReactNode` | No | — |
| `ariaLabel` | `string` | No | — |
| `variant` | `"link" \| "primary" \| "secondary" \| "tertiary" \| "ghost" \| "danger" \| "success" \| "warning" \| "default" \| "destructive" \| "outline" \| "minimal" \| "gradient" \| "elevated" \| "glass"` | No | — |
| `radius` | `"default" \| "px4" \| "percent4" \| "full"` | No | — |
| `asChild` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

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
