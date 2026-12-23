# auth.validation

**Status:** Stable

Lightweight email validator with zero runtime Zod dependency.

## Subcomponents & Utilities

### `isValidAuthEmail`

_Utility_

Lightweight email validator with zero runtime Zod dependency.


### `createSignInZodSchema`

_Utility_

Lazily construct a Zod schema for sign-in forms. Keeps \`zod\` out of module evaluation until explicitly called.


### `createSignUpZodSchema`

_Utility_

Lazily construct a Zod schema for sign-up forms.
