# ContactForm Component

**Status:** Stable

Complete contact form with validation, loading state, success and failure messages, and optional reset after submission.

## Usage Example

```tsx
import { ContactForm, type ContactFormData } from "@wtasnorg/ui";

async function handleSubmit(data: ContactFormData) {
  await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

function Example() {
  return <ContactForm submitLabel="Send message" onSubmit={handleSubmit} />;
}
```

## Props

### `ContactForm`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `onSubmit` | `((data: ContactFormData) => void \| Promise<void>)` | No | — |
| `onSubmitEvent` | `((event: FormEvent<HTMLFormElement>) => void)` | No | — |
| `defaultValues` | `Partial<ContactFormData>` | No | — |
| `disabled` | `boolean` | No | — |
| `resetOnSuccess` | `boolean` | No | — |
| `submitLabel` | `string` | No | — |
| `submittingLabel` | `string` | No | — |
| `successMessage` | `ReactNode` | No | — |
| `failureMessage` | `ReactNode` | No | — |
| `idPrefix` | `string` | No | Optional prefix for generated field IDs. Defaults to a unique per-form prefix. |
| `validate` | `((data: ContactFormData) => void \| Partial<Record<keyof ContactFormData, string>> \| Promise<void \| Partial<Record<keyof ContactFormData, string>>>)` | No | Optional sync or async validation invoked after built-in validation passes. |
| `panel` | `boolean \| PanelFrameConfig` | No | Opt-in panel chrome flags (floatable, left/right fixed, maximizable, minimizable, closeable). |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Types

- `ContactFormProps`
