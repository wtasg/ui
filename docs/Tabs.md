# Tabs Component

**Status:** Stable

Accessible tabs with keyboard navigation, disabled triggers, and animated content panels.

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

## Props

### `Tabs`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |
| `value` | `string` | No | The value for the selected tab, if controlled |
| `defaultValue` | `string` | No | The value of the tab to select by default, if uncontrolled |
| `dir` | `Direction` | No | The direction of navigation between toolbar items. |
| `orientation` | `Orientation` | No | The orientation the tabs are layed out. Mainly so arrow navigation is done accordingly (left &amp; right vs. up &amp; down) |
| `onValueChange` | `((value: string) => void)` | No | A function called when a new tab is selected |
| `activationMode` | `ActivationMode` | No | Whether a tab is activated automatically or manually. |
| `panel` | `boolean \| PanelFrameConfig` | No | Opt-in panel chrome flags (floatable, left/right fixed, maximizable, minimizable, closeable). |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `TabsList`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |
| `loop` | `boolean` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `TabsTrigger`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |
| `value` | `string` | Yes | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `TabsContent`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | No | — |
| `value` | `string` | Yes | — |
| `forceMount` | `true` | No | Used to force mounting when more control is needed. Useful when controlling animation with React animation libraries. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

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
