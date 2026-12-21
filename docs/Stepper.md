# Stepper Component

**Status:** Stable

Multi-step progress indicator with automatic complete/current/upcoming states, error states, horizontal or vertical layouts, and optional step navigation.

## Usage Example

```tsx
import { useState } from "react";
import { Stepper } from "@wtasnorg/ui";

function Example() {
  const [step, setStep] = useState(1);
  return (
    <Stepper
      currentStep={step}
      onStepChange={setStep}
      steps={[
        { id: "account", label: "Account" },
        { id: "workspace", label: "Workspace" },
        { id: "billing", label: "Billing" },
      ]}
    />
  );
}
```

## Props

### `Stepper`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `steps` | `StepperStep[]` | Yes | Ordered steps to display. |
| `currentStep` | `number` | Yes | Zero-based index of the current step. |
| `onStepChange` | `((stepIndex: number) => void)` | No | Called when a step is activated. Omit to render a read-only stepper. |
| `orientation` | `"horizontal" \| "vertical"` | No | Layout direction. Defaults to \`"horizontal"\`. |
| `ariaLabel` | `string` | No | Accessible label for the ordered list. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Types

- `StepperProps`
- `StepperStep` — A single step in a {@link Stepper}.
- `StepperStepStatus` — Visual and semantic state of an individual step.
