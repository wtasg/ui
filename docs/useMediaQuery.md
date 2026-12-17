# useMediaQuery Hook

**Status:** Stable

Hook for subscribing to a CSS media query and returning whether it matches.

## Usage Example

```tsx
import { useMediaQuery } from "@wtasnorg/ui";

function Example() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  return <p>{isMobile ? "Mobile layout" : "Desktop layout"}</p>;
}
```
