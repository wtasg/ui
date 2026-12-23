# AuthForms Component

**Status:** Stable

Accessible sign-in form with \`autocomplete="email"\` and \`"current-password"\`, built-in client validation, loading state, and \`role="alert"\` error feedback.

## Props

### `SignInForm`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `onSubmit` | `(values: SignInFormValues) => void \| Promise<void>` | Yes | — |
| `providersSlot` | `ReactNode` | No | Optional slot for OAuthButtons / PasskeyButton above or below the form. |
| `footer` | `ReactNode` | No | Optional footer slot (e.g., "Forgot password?" or "Create account" links). |
| `submitLabel` | `string` | No | — |
| `className` | `string` | No | — |

### `SignUpForm`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `onSubmit` | `(values: SignUpFormValues) => void \| Promise<void>` | Yes | — |
| `minPasswordLength` | `number` | No | — |
| `providersSlot` | `ReactNode` | No | — |
| `footer` | `ReactNode` | No | — |
| `submitLabel` | `string` | No | — |
| `className` | `string` | No | — |

### `ForgotPasswordForm`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `onSubmit` | `(email: string) => void \| Promise<void>` | Yes | — |
| `submitLabel` | `string` | No | — |
| `successMessage` | `string` | No | — |
| `fallbackErrorMessage` | `string` | No | — |
| `className` | `string` | No | — |

### `ResetPasswordForm`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `onSubmit` | `(password: string) => void \| Promise<void>` | Yes | — |
| `minPasswordLength` | `number` | No | — |
| `submitLabel` | `string` | No | — |
| `className` | `string` | No | — |

### `MagicLinkForm`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `onSubmit` | `(email: string) => void \| Promise<void>` | Yes | — |
| `submitLabel` | `string` | No | — |
| `successMessage` | `string` | No | — |
| `className` | `string` | No | — |

## Subcomponents & Utilities

### `SignUpForm`

_Component_

Accessible sign-up form with \`autocomplete="name"\`, \`"email"\`, and \`"new-password"\`.


### `ForgotPasswordForm`

_Component_

Accessible password-reset request form.


### `ResetPasswordForm`

_Component_

Accessible password reset form with confirmation matching.


### `MagicLinkForm`

_Component_

Accessible passwordless magic-link sign-in form.


## Types

- `ForgotPasswordFormProps`
- `MagicLinkFormProps`
- `ResetPasswordFormProps`
- `SignInFormProps`
- `SignInFormValues`
- `SignUpFormProps`
- `SignUpFormValues`
