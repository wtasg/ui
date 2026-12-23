# OAuthButtons Component

**Status:** Stable

Accessible OAuth/SSO provider button group with loading and error feedback.

## Props

### `OAuthButtons`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `providers` | `OAuthProviderOption[]` | Yes | Provider definitions to render. |
| `onProviderSelect` | `(providerId: string) => void \| Promise<void>` | Yes | Called when a user clicks a provider button. |
| `loadingProviderId` | `string \| null` | No | ID of a provider currently in a loading state. |
| `error` | `string \| null` | No | Optional error message shown above the buttons. |
| `layout` | `"grid" \| "stack"` | No | Layout direction of provider buttons. |
| `className` | `string` | No | Optional className on the container. |

### `PasskeyButton`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | No | — |
| `loading` | `boolean` | No | — |
| `disabled` | `boolean` | No | — |
| `onClick` | `() => void \| Promise<void>` | Yes | — |
| `className` | `string` | No | — |

## Subcomponents & Utilities

### `PasskeyButton`

_Component_

Passkey / WebAuthn-ready action button.


## Types

- `OAuthButtonsProps`
- `OAuthProviderOption`
- `PasskeyButtonProps`
