# useDisclosure Hook

**Status:** Stable

Hook for managing open, close, and toggle disclosure state.

## Usage Example

```tsx
import { useDisclosure } from "@wtasnorg/ui";

function Example() {
  const { isOpen, open, close, toggle } = useDisclosure();
  return (
    <div>
      <button onClick={toggle}>Toggle</button>
      {isOpen ? <button onClick={close}>Close</button> : <button onClick={open}>Open</button>}
    </div>
  );
}
```
