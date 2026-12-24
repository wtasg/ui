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
| `children` | `ReactNode` | No | Visible label or content rendered inside the button. |
| `shape` | `"link" \| "rectangle" \| "square" \| "round" \| "circle" \| "squircle"` | No | Geometric shape of the button (\`rectangle\`, \`square\`, \`round\`, \`circle\`, \`squircle\`, \`link\`). |
| `priority` | `"link" \| "primary" \| "secondary" \| "tertiary" \| "ghost" \| "danger" \| "success" \| "warning"` | No | Semantic emphasis level (\`primary\`, \`secondary\`, \`tertiary\`, \`ghost\`, \`danger\`, \`success\`, \`warning\`, \`link\`). |
| `size` | `"default" \| "xs" \| "sm" \| "md" \| "lg" \| "xl" \| "icon"` | No | Visual size scale (\`xs\`, \`sm\`, \`md\`, \`lg\`, \`xl\`, plus legacy \`default\` and \`icon\`). |
| `disabled` | `boolean` | No | Disables interaction and sets \`disabled\` (or \`aria-disabled\` on links). |
| `loading` | `boolean` | No | Shows a loading spinner, marks \`aria-busy\`, and disables interaction. |
| `fullWidth` | `boolean` | No | Expands the button to fill the full width of its container. |
| `href` | `string` | No | Renders the button as an anchor (\`&lt;a&gt;\`) element with sanitized URL validation. |
| `target` | `HTMLAttributeAnchorTarget` | No | Target browsing context when rendered as a link (\`href\` set). |
| `rel` | `string` | No | Link relationship tokens; hardened automatically with \`noopener noreferrer\` for \`\_blank\`. |
| `onClick` | `MouseEventHandler<ButtonElement>` | No | Click handler invoked when the button or link is enabled. |
| `className` | `string` | No | Additional Tailwind or custom CSS classes merged into the button. |
| `leftIcon` | `ReactNode` | No | Optional icon or element rendered before the label. |
| `rightIcon` | `ReactNode` | No | Optional icon or element rendered after the label. |
| `ariaLabel` | `string` | No | Accessible label override, useful for icon-only buttons. |
| `variant` | `"link" \| "primary" \| "secondary" \| "tertiary" \| "ghost" \| "danger" \| "success" \| "warning" \| "default" \| "destructive" \| "outline" \| "minimal" \| "gradient" \| "elevated" \| "glass"` | No | Legacy visual style alias mapped to \`priority\`. |
| `radius` | `"default" \| "px4" \| "percent4" \| "full"` | No | Legacy border radius alias mapped to \`shape\`. |
| `asChild` | `boolean` | No | Merges button styles and behavior directly onto its single React element child via Radix Slot. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `ButtonGroup`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | Yes | Grouped \`Button\` elements rendered side-by-side with attached borders. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `ButtonLink`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `href` | `string` | Yes | Destination URL for the styled link button (validated before rendering). |
| `children` | `ReactNode` | No | Visible label or content rendered inside the button. |
| `shape` | `"link" \| "rectangle" \| "square" \| "round" \| "circle" \| "squircle"` | No | Geometric shape of the button (\`rectangle\`, \`square\`, \`round\`, \`circle\`, \`squircle\`, \`link\`). |
| `priority` | `"link" \| "primary" \| "secondary" \| "tertiary" \| "ghost" \| "danger" \| "success" \| "warning"` | No | Semantic emphasis level (\`primary\`, \`secondary\`, \`tertiary\`, \`ghost\`, \`danger\`, \`success\`, \`warning\`, \`link\`). |
| `size` | `"default" \| "xs" \| "sm" \| "md" \| "lg" \| "xl" \| "icon"` | No | Visual size scale (\`xs\`, \`sm\`, \`md\`, \`lg\`, \`xl\`, plus legacy \`default\` and \`icon\`). |
| `disabled` | `boolean` | No | Disables interaction and sets \`disabled\` (or \`aria-disabled\` on links). |
| `loading` | `boolean` | No | Shows a loading spinner, marks \`aria-busy\`, and disables interaction. |
| `fullWidth` | `boolean` | No | Expands the button to fill the full width of its container. |
| `target` | `HTMLAttributeAnchorTarget` | No | Target browsing context when rendered as a link (\`href\` set). |
| `rel` | `string` | No | Link relationship tokens; hardened automatically with \`noopener noreferrer\` for \`\_blank\`. |
| `onClick` | `MouseEventHandler<ButtonElement>` | No | Click handler invoked when the button or link is enabled. |
| `className` | `string` | No | Additional Tailwind or custom CSS classes merged into the button. |
| `leftIcon` | `ReactNode` | No | Optional icon or element rendered before the label. |
| `rightIcon` | `ReactNode` | No | Optional icon or element rendered after the label. |
| `ariaLabel` | `string` | No | Accessible label override, useful for icon-only buttons. |
| `variant` | `"link" \| "primary" \| "secondary" \| "tertiary" \| "ghost" \| "danger" \| "success" \| "warning" \| "default" \| "destructive" \| "outline" \| "minimal" \| "gradient" \| "elevated" \| "glass"` | No | Legacy visual style alias mapped to \`priority\`. |
| `radius` | `"default" \| "px4" \| "percent4" \| "full"` | No | Legacy border radius alias mapped to \`shape\`. |
| `asChild` | `boolean` | No | Merges button styles and behavior directly onto its single React element child via Radix Slot. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `IconButton`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `icon` | `ReactNode` | No | Icon element rendered inside the square/circle icon button. |
| `children` | `ReactNode` | No | Alternative accessible content when not passing \`icon\`. |
| `shape` | `"link" \| "rectangle" \| "square" \| "round" \| "circle" \| "squircle"` | No | Geometric shape of the button (\`rectangle\`, \`square\`, \`round\`, \`circle\`, \`squircle\`, \`link\`). |
| `priority` | `"link" \| "primary" \| "secondary" \| "tertiary" \| "ghost" \| "danger" \| "success" \| "warning"` | No | Semantic emphasis level (\`primary\`, \`secondary\`, \`tertiary\`, \`ghost\`, \`danger\`, \`success\`, \`warning\`, \`link\`). |
| `size` | `"default" \| "xs" \| "sm" \| "md" \| "lg" \| "xl" \| "icon"` | No | Visual size scale (\`xs\`, \`sm\`, \`md\`, \`lg\`, \`xl\`, plus legacy \`default\` and \`icon\`). |
| `disabled` | `boolean` | No | Disables interaction and sets \`disabled\` (or \`aria-disabled\` on links). |
| `loading` | `boolean` | No | Shows a loading spinner, marks \`aria-busy\`, and disables interaction. |
| `fullWidth` | `boolean` | No | Expands the button to fill the full width of its container. |
| `href` | `string` | No | Renders the button as an anchor (\`&lt;a&gt;\`) element with sanitized URL validation. |
| `target` | `HTMLAttributeAnchorTarget` | No | Target browsing context when rendered as a link (\`href\` set). |
| `rel` | `string` | No | Link relationship tokens; hardened automatically with \`noopener noreferrer\` for \`\_blank\`. |
| `onClick` | `MouseEventHandler<ButtonElement>` | No | Click handler invoked when the button or link is enabled. |
| `className` | `string` | No | Additional Tailwind or custom CSS classes merged into the button. |
| `leftIcon` | `ReactNode` | No | Optional icon or element rendered before the label. |
| `rightIcon` | `ReactNode` | No | Optional icon or element rendered after the label. |
| `ariaLabel` | `string` | No | Accessible label override, useful for icon-only buttons. |
| `variant` | `"link" \| "primary" \| "secondary" \| "tertiary" \| "ghost" \| "danger" \| "success" \| "warning" \| "default" \| "destructive" \| "outline" \| "minimal" \| "gradient" \| "elevated" \| "glass"` | No | Legacy visual style alias mapped to \`priority\`. |
| `radius` | `"default" \| "px4" \| "percent4" \| "full"` | No | Legacy border radius alias mapped to \`shape\`. |
| `asChild` | `boolean` | No | Merges button styles and behavior directly onto its single React element child via Radix Slot. |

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
