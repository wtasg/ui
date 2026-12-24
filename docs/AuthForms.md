# AuthForms Component

**Status:** Stable

Accessible sign-in form with \`autocomplete="email"\` and \`"current-password"\`, built-in client validation, loading state, and \`role="alert"\` error feedback.

## Props

### `SignInForm`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `onSubmit` | `(values: SignInFormValues) => void \| Promise<void>` | Yes | Async or sync handler invoked with validated email and password values. |
| `providersSlot` | `ReactNode` | No | Optional slot for OAuthButtons / PasskeyButton above or below the form. |
| `footer` | `ReactNode` | No | Optional footer slot (e.g., "Forgot password?" or "Create account" links). |
| `submitLabel` | `string` | No | Label text displayed on the submit button. |
| `className` | `string` | No | Additional CSS classes applied to the form element. |

### `SignUpForm`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `onSubmit` | `(values: SignUpFormValues) => void \| Promise<void>` | Yes | Async or sync handler invoked with validated name, email, and password values. |
| `minPasswordLength` | `number` | No | Minimum required password length enforced during client-side validation. |
| `providersSlot` | `ReactNode` | No | Optional slot for OAuthButtons / PasskeyButton above or below the form. |
| `footer` | `ReactNode` | No | Optional footer slot (e.g., "Already have an account?" link). |
| `submitLabel` | `string` | No | Label text displayed on the submit button. |
| `className` | `string` | No | Additional CSS classes applied to the form element. |

### `ForgotPasswordForm`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `onSubmit` | `(email: string) => void \| Promise<void>` | Yes | Async or sync handler invoked with the validated email address. |
| `submitLabel` | `string` | No | Label text displayed on the submit button. |
| `successMessage` | `string` | No | Confirmation message shown after the reset request succeeds. |
| `fallbackErrorMessage` | `string` | No | Fallback error text when the rejected error has no message. |
| `className` | `string` | No | Additional CSS classes applied to the form element. |

### `ResetPasswordForm`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `onSubmit` | `(password: string) => void \| Promise<void>` | Yes | Async or sync handler invoked with the confirmed new password. |
| `minPasswordLength` | `number` | No | Minimum required password length enforced during client-side validation. |
| `submitLabel` | `string` | No | Label text displayed on the submit button. |
| `className` | `string` | No | Additional CSS classes applied to the form element. |

### `MagicLinkForm`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `onSubmit` | `(email: string) => void \| Promise<void>` | Yes | Async or sync handler invoked with the validated email address. |
| `submitLabel` | `string` | No | Label text displayed on the submit button. |
| `successMessage` | `string` | No | Confirmation message shown after the magic link request succeeds. |
| `className` | `string` | No | Additional CSS classes applied to the form element. |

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
