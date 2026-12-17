# cn

**Status:** Stable

Utility for merging conditional class names with clsx and deduplicating Tailwind utilities with tailwind-merge.

## Subcomponents & Utilities

### `cn`

_Utility_

Merges class names using clsx and tailwind-merge. Handles conditional classes, arrays, and deduplicates Tailwind utilities.


## Usage Example

```tsx
import { cn } from "@wtasnorg/ui";

function Example({ active }: { active: boolean }) {
  return <div className={cn("rounded-md px-3 py-2", active ? "bg-primary-600 text-white" : "bg-neutral-100")} />;
}
```
