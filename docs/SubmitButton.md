# SubmitButton Component

**Status:** Stable

Submit button with loading and loading-label support built on Button.

## Props

### `SubmitButton`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `loading` | `boolean` | No | Shows a loading spinner, marks \`aria-busy\`, and disables interaction. |
| `loadingLabel` | `string` | No | — |
| `children` | `ReactNode` | No | Visible label or content rendered inside the button. |
| `shape` | `"link" \| "rectangle" \| "square" \| "round" \| "circle" \| "squircle"` | No | Geometric shape of the button (\`rectangle\`, \`square\`, \`round\`, \`circle\`, \`squircle\`, \`link\`). |
| `priority` | `"link" \| "primary" \| "secondary" \| "tertiary" \| "ghost" \| "danger" \| "success" \| "warning"` | No | Semantic emphasis level (\`primary\`, \`secondary\`, \`tertiary\`, \`ghost\`, \`danger\`, \`success\`, \`warning\`, \`link\`). |
| `size` | `"default" \| "xs" \| "sm" \| "md" \| "lg" \| "xl" \| "icon"` | No | Visual size scale (\`xs\`, \`sm\`, \`md\`, \`lg\`, \`xl\`, plus legacy \`default\` and \`icon\`). |
| `disabled` | `boolean` | No | Disables interaction and sets \`disabled\` (or \`aria-disabled\` on links). |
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

## Types

- `SubmitButtonProps`
