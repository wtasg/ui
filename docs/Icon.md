# Icon Component

**Status:** Stable

Accessible Lucide icon wrapper that is decorative by default and becomes a labelled image when a label is supplied.

## Usage Example

```tsx
import { Icon } from "@wtasnorg/ui";
import { Check } from "lucide-react";

function Example() {
  return <Icon icon={Check} label="Saved" className="text-[var(--ui-color-success-text)]" />;
}
```

## Props

### `Icon`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `size` | `string \| number` | No | — |
| `icon` | `LucideIcon` | Yes | — |
| `label` | `string` | No | — |
| `absoluteStrokeWidth` | `boolean` | No | — |
| `nonScalingStroke` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Types

- `IconProps`
- `LucideIcon`
- `LucideProps`
