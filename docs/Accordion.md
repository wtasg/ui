# Accordion Component

**Status:** Stable

Collapsible content panels with single or multiple expansion modes and a rotating chevron indicator.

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
