# Tabs Component

**Status:** Stable

Accessible tabs with keyboard navigation, disabled triggers, and animated content panels.

## Subcomponents & Utilities

### `TabsList`

_Component_

TabsList acts as the container for trigger buttons.


### `TabsTrigger`

_Component_

TabsTrigger is the button that activates a specific tab panel.


### `TabsContent`

_Component_

TabsContent is the container for the content associated with a tab key.


## Usage Example

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@wtasnorg/ui";

function Example() {
  return (
    <Tabs defaultValue="preview">
      <TabsList>
        <TabsTrigger value="preview">Preview</TabsTrigger>
        <TabsTrigger value="code">Code</TabsTrigger>
      </TabsList>
      <TabsContent value="preview">Preview content</TabsContent>
      <TabsContent value="code">Code content</TabsContent>
    </Tabs>
  );
}
```
