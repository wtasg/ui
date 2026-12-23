# auth.validation

**Status:** Stable

Lightweight email validator with zero runtime Zod dependency.

## Subcomponents & Utilities

### `isValidAuthEmail`

_Utility_

Lightweight email validator with zero runtime Zod dependency.


### `createSignInZodSchema`

_Utility_

Lazily construct a Zod schema for sign-in forms. Uses dynamic \`import("zod")\` so importing the package root or \`@wtasnorg/ui/auth\` never pulls Zod into consumer bundles unless explicitly invoked.


### `createSignUpZodSchema`

_Utility_

Lazily construct a Zod schema for sign-up forms. Uses dynamic \`import("zod")\` so \`zod\` stays a strictly optional peer dependency.
