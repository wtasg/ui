# ContactUsFeature Component

**Status:** Stable

Contact section composition combining a section heading, card, and ContactForm.

## Props

### `ContactUsFeature`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `heading` | `ReactNode` | No | — |
| `subtitle` | `ReactNode` | No | — |
| `submitLabel` | `string` | No | — |
| `onFormSubmit` | `((event: FormEvent<HTMLFormElement>) => void)` | No | — |
| `onSubmitData` | `((data: ContactFormData) => void \| Promise<void>)` | No | — |
| `panel` | `boolean \| PanelFrameConfig` | No | Opt-in panel chrome flags (floatable, left/right fixed, maximizable, minimizable, closeable). |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Types

- `ContactUsFeatureProps`
