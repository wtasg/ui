# form.integrations Hook

**Status:** Stable

React Hook Form and Zod integration helpers including schema validation, a Zod resolver factory, and the useFormAdapter hook.

## Usage Example

```tsx
import { contactFormZodSchema, useFormAdapter } from "@wtasnorg/ui";

function Example() {
  const form = useFormAdapter({ schema: contactFormZodSchema });
  return <form onSubmit={form.handleSubmit(console.log)} />;
}
```

## Subcomponents & Utilities

### `contactFormZodSchema`

_Utility_

Utility exported from `src/packages/ui/src/forms/form.integrations.ts`.


### `createZodResolver`

_Utility_

Creates a React Hook Form resolver backed by any Zod schema.


### `validateContactFormWithZod`

_Utility_

Validate contact form data asynchronously with the shared Zod schema.


## Types

- `SchemaIssueLike`
- `UseFormAdapterOptions`
