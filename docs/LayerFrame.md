# LayerFrame Component

**Status:** Stable

Component-scoped layered container with centered Previous, Drawer, and Next controls in its top bar. Compatible with PanelFrame via the \`panel\` prop. Layer children are absolutely positioned and overlap, so the frame or stack needs an explicit height (for example via \`className="h-64"\`).

## Props

### `LayerFrame`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | Yes | — |
| `title` | `ReactNode` | No | Optional title shown on the left side of the component top bar. |
| `showControls` | `boolean` | No | Show or hide the component top bar (default: true). |
| `baseZIndex` | `number` | No | Starting z-index inside the isolated layer stack (default: 1). |
| `inactivePointerEvents` | `"none" \| "auto"` | No | Pointer events behavior for inactive layers (default: "none"). "auto" leaves inactive layers interactive and accessible. |
| `panel` | `boolean \| PanelFrameConfig` | No | Optional PanelFrame integration. When enabled, layer controls mount in PanelFrame's unified top bar. |
| `className` | `string` | No | Extra className on the outer frame element. |
| `headerClassName` | `string` | No | Extra className on the component top bar. |
| `ariaLabel` | `string` | No | Aria label for the layer region. |
| `activeId` | `string` | No | Controlled active layer id. |
| `defaultActiveId` | `string` | No | Initial active layer id when uncontrolled. |
| `onActiveIdChange` | `((id: string) => void)` | No | Called whenever the active layer changes. |
| `drawerOpen` | `boolean` | No | Controlled drawer open state. |
| `defaultDrawerOpen` | `boolean` | No | Initial drawer open state when uncontrolled (default: false). |
| `onDrawerOpenChange` | `((open: boolean) => void)` | No | Called whenever the drawer open state changes. |
| `loop` | `boolean` | No | Wrap around when cycling past the first or last layer (default: true). |
| `persistenceKey` | `string` | No | Optional localStorage key to persist active layer id. |
| `callbacks` | `LayerCallbacks` | No | Optional lifecycle callbacks. |

### `LayerStack`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | Yes | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `LayerItem`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `layerId` | `string` | Yes | Unique identifier for this layer. |
| `label` | `ReactNode` | Yes | Label displayed in the LayerDrawer. |
| `zIndex` | `number` | No | Optional base z-index override when inactive. |
| `children` | `ReactNode` | Yes | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Subcomponents & Utilities

### `LayerStack`

_Component_

Isolated stacking context container where LayerItem subcontainers overlap and are ordered via z-index. Also renders the LayerDrawer overlay when open. Requires an explicit height on this stack or its LayerFrame parent.


### `LayerItem`

_Component_

A single layered subcontainer positioned inside a LayerStack.


### `useLayerContext`

_Hook_

Hook exported from `src/packages/ui/src/components/LayerFrame.tsx`.


## Types

- `LayerEntry`
- `LayerFrameProps`
- `LayerStackProps`
- `LayerItemProps`
