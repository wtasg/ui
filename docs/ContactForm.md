# ContactForm Component

**Status:** Stable

Complete contact form with validation, loading state, success and failure messages, and optional reset after submission.

## Types

- `ContactFormProps`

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
