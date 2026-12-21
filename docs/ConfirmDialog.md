# ConfirmDialog Component

**Status:** Stable

Accessible confirmation dialog built on Dialog with async confirmation, busy state, error handling, cancel support, and default or destructive styling.

## Usage Example

```tsx
import { useState } from "react";
import { Button, ConfirmDialog } from "@wtasnorg/ui";

function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Delete workspace</Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        variant="destructive"
        title="Delete workspace?"
        description="This action cannot be undone."
        confirmLabel="Delete"
        onConfirm={() => console.log("deleted")}
      />
    </>
  );
}
```

## Props

### `ConfirmDialog`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | No | Controlled open state. |
| `defaultOpen` | `boolean` | No | Initial open state for uncontrolled usage. |
| `onOpenChange` | `((open: boolean) => void)` | No | Called whenever the dialog requests an open-state change. |
| `trigger` | `ReactNode` | No | Optional trigger element that opens the dialog. |
| `title` | `ReactNode` | Yes | Dialog title. |
| `description` | `ReactNode` | No | Supporting dialog description. |
| `children` | `ReactNode` | No | Additional confirmation details rendered in the dialog body. |
| `confirmLabel` | `string` | No | Confirm button label. |
| `cancelLabel` | `string` | No | Cancel button label. |
| `onConfirm` | `(() => void \| Promise<void>)` | No | Called when the user confirms. Promises keep the dialog busy until settled. |
| `onCancel` | `(() => void)` | No | Called when the user cancels. |
| `variant` | `ConfirmDialogVariant` | No | Visual tone for the confirm button and icon. Defaults to \`"default"\`. |
| `icon` | `ReactNode` | No | Optional custom icon shown before the title. |
| `loading` | `boolean` | No | Shows the confirm button in a loading state. |
| `disabled` | `boolean` | No | Disables confirmation. |
| `closeOnConfirm` | `boolean` | No | Keeps the dialog open after a successful confirmation. |
| `errorMessage` | `string` | No | Fallback error message when confirmation rejects without an Error message. |
| `className` | `string` | No | Optional class name for the dialog content. |

## Types

- `ConfirmDialogProps` — Props for the ConfirmDialog component, including open state, labels, async confirmation, variant, and error handling.
- `ConfirmDialogVariant` — Visual tone of a {@link ConfirmDialog}.
