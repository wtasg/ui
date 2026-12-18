# Input Component

**Status:** Stable

Text input component with sizes and default/error variants.

## Usage Example

```tsx
import { Input } from "@wtasnorg/ui";

function Example() {
  return <Input type="text" placeholder="Enter your name..." />;
}
```

## Props

### `Input`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "error" \| null` | No | — |
| `inputSize` | `"default" \| "sm" \| "lg" \| null` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Subcomponents & Utilities

### `inputVariants`

_Utility_

Utility exported from `src/packages/ui/src/primitives/Input.tsx`.


## Types

- `InputProps` — Props for the Input component.
