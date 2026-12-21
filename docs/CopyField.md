# CopyField Component

**Status:** Stable

Read-only copyable field with clipboard feedback, optional masking and reveal controls, and accessibility labels for API keys, webhook URLs, and connection strings.

## Usage Example

```tsx
import { CopyField } from "@wtasnorg/ui";

function Example() {
  return (
    <CopyField
      label="Webhook signing secret"
      value="whsec_1234567890"
      copyLabel="Copy secret"
      description="Keep this secret secure and rotate it if it is exposed."
    />
  );
}
```

## Props

### `CopyField`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `value` | `string` | Yes | Value shown in the read-only field and copied to the clipboard. |
| `label` | `ReactNode` | No | Visible field label. When omitted, an accessible label is still applied. |
| `description` | `ReactNode` | No | Supporting description below the field. |
| `copyLabel` | `string` | No | Text for the copy button before copying. |
| `copiedLabel` | `string` | No | Text for the copy button immediately after a successful copy. |
| `copyFailedLabel` | `string` | No | Text for the copy button after a copy failure. |
| `onCopy` | `((value: string) => void)` | No | Called after the value is successfully copied. |
| `disabled` | `boolean` | No | Disables copying and value reveal controls. |
| `maskValue` | `boolean` | No | Masks the displayed value while still copying the full value. |
| `revealable` | `boolean` | No | Shows a control to reveal a masked value. |
| `id` | `string` | No | Input element id. |
| `name` | `string` | No | Optional form field name. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Types

- `CopyFieldProps`
