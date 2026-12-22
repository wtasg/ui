# UsageMeter Component

**Status:** Stable

Usage metering panel for subscription quotas with warning and overage thresholds, customizable formatting, and accessible progress feedback.

## Usage Example

```tsx
import { UsageMeter } from "@wtasnorg/ui";

function Example() {
  return <UsageMeter label="API requests" used={8400} limit={10000} unit="requests" />;
}
```

## Props

### `UsageMeter`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | Yes | Usage category label, such as \`"API requests"\`. |
| `used` | `number` | Yes | Amount currently consumed. |
| `limit` | `number \| null` | No | Plan limit. Omit or pass \`null\` for unlimited usage. |
| `unit` | `string` | No | Optional unit suffix, such as \`"requests"\` or \`"GB"\`. |
| `description` | `ReactNode` | No | Supporting description under the label. |
| `warningThreshold` | `number` | No | Percentage at which usage is flagged as approaching the limit. Defaults to \`80\`. |
| `formatValue` | `((value: number) => string)` | No | Custom value formatter. Defaults to localized numbers. |
| `showPercentage` | `boolean` | No | Shows the usage percentage beside the label. Defaults to \`true\`. |
| `locale` | `string` | No | Locale used by the default number formatter. Defaults to \`"en-US"\`. |
| `ariaLabel` | `string` | No | Accessible label for the progress bar. Defaults to \`"Usage"\`. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Types

- `UsageMeterProps`
