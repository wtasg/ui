# OtpInput Component

**Status:** Stable

Accessible, paste-friendly, keyboard-navigable one-time passcode (OTP) input with \`autoComplete="one-time-code"\` and Arrow/Backspace navigation.

## Props

### `OtpInput`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `length` | `number` | No | Number of verification code digits/characters. Defaults to 6. |
| `value` | `string` | No | Controlled value string. |
| `defaultValue` | `string` | No | Initial value when uncontrolled. |
| `onChange` | `((value: string) => void)` | No | Called whenever the OTP value changes. |
| `onComplete` | `((value: string) => void)` | No | Called when all \`length\` slots are filled. |
| `type` | `"numeric" \| "alphanumeric"` | No | Input mode: \`"numeric"\` restricts to 0-9; \`"alphanumeric"\` allows A-Z/0-9. |
| `disabled` | `boolean` | No | Disables all inputs. |
| `invalid` | `boolean` | No | Marks the group invalid for styling and aria-invalid. |
| `ariaLabel` | `string` | No | Accessible label for the OTP input group. |
| `className` | `string` | No | Optional className on the outer group wrapper. |

## Types

- `OtpInputProps`
