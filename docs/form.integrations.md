# form.integrations Hook

**Status:** Stable

Lazy React Hook Form and Zod integration helpers including on-demand schema validation, a resolver factory, and the useFormAdapter hook.

## Usage Example

```tsx
import { createContactFormZodSchema, useFormAdapter } from "@wtasnorg/ui";

async function Example() {
  const schema = await createContactFormZodSchema();
  const form = useFormAdapter({ schema });
  return <form onSubmit={form.handleSubmit(console.log)} />;
}
```

## Subcomponents & Utilities

### `createContactFormZodSchema`

_Utility_

Lazily creates the shared contact form Zod schema. Zod is loaded on demand so importing the package root never initializes a schema or pulls Zod into consumer bundles that only use components.


### `createZodResolver`

_Utility_

Creates a React Hook Form resolver backed by any Zod-compatible schema.


### `validateContactFormWithZod`

_Utility_

Validate contact form data asynchronously with the shared Zod schema.


## Types

- `SchemaIssueLike`
- `SchemaLike` — Minimal structural contract shared by Zod schemas and compatible validators. Keeping this structural avoids pulling Zod's runtime or types into consumers that do not use the form integration helpers.
- `UseFormAdapterOptions`
