# Accordion Component

**Status:** Stable

Collapsible content panels with single or multiple expansion modes and a rotating chevron indicator.

## Usage Example

```tsx
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@wtasnorg/ui";

function Example() {
  return (
    <Accordion type="single" collapsible>
      <AccordionItem value="item-1">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>Yes. It adheres to the WAI-ARIA design pattern.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
```

## Props

### `Accordion`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | No | Whether or not an accordion is disabled from user interaction. |
| `asChild` | `boolean` | No | — |
| `type` | `"multiple" \| "single"` | Yes | — |
| `value` | `string \| string[]` | No | The controlled stateful value of the accordion item whose content is expanded. The controlled stateful value of the accordion items whose contents are expanded. |
| `defaultValue` | `string \| string[]` | No | The value of the item whose content is expanded when the accordion is initially rendered. Use \`defaultValue\` if you do not need to control the state of an accordion. The value of the items whose contents are expanded when the accordion is initially rendered. Use \`defaultValue\` if you do not need to control the state of an accordion. |
| `dir` | `Direction` | No | The language read direction. |
| `orientation` | `Orientation` | No | The layout in which the Accordion operates. |
| `onValueChange` | `((value: string) => void) \| ((value: string[]) => void)` | No | The callback that fires when the state of the accordion changes. |
| `collapsible` | `boolean` | No | Whether an accordion item can be collapsed after it has been opened. |
| `panel` | `boolean \| PanelFrameConfig` | No | Opt-in panel chrome flags (floatable, left/right fixed, maximizable, minimizable, closeable). |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `AccordionItem`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | No | Whether or not an accordion item is disabled from user interaction. |
| `asChild` | `boolean` | No | — |
| `value` | `string` | Yes | A string value for the accordion item. All items within an accordion should use a unique value. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `AccordionTrigger`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `AccordionContent`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |
| `forceMount` | `true` | No | Used to force mounting when more control is needed. Useful when controlling animation with React animation libraries. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Subcomponents & Utilities

### `AccordionItem`

_Component_

AccordionItem represents a single collapsible section item in the accordion.


### `AccordionTrigger`

_Component_

AccordionTrigger is the header button that toggles the expansion of its associated content panel.


### `AccordionContent`

_Component_

AccordionContent contains the expandable/collapsible body text or widgets.
