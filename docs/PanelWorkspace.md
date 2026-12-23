# PanelWorkspace Component

**Status:** Stable

Declarative multi-slot workspace layout engine composing SplitPane, PanelFrame, tabbed slots, drag-and-drop reparenting, floating panels, undo/redo, presets, keyboard window management, and optional CommandPalette integration.

## Props

### `PanelWorkspace`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `panels` | `WorkspacePanelDefinition[]` | Yes | Definitions of all panels that can appear in the workspace. |
| `workspace` | `{ readonly layout: WorkspaceLayoutSchema; readonly presets: WorkspacePreset[]; readonly canUndo: boolean; readonly canRedo: boolean; readonly movePanel: (panelId: string, targetSlot: WorkspaceSlotId, targetIndex?: number \| undefined) => void; ... 18 more ...; readonly getWorkspaceCommandItems: (panels?: WorkspaceCom...` | No | Optional externally managed controller returned by useWorkspaceLayout(). |
| `showToolbar` | `boolean` | No | Show the built-in workspace toolbar (presets, undo/redo, reset, command palette). |
| `showDockTray` | `boolean` | No | Show the floating dock tray for minimized and closed panels. |
| `enableCommandPalette` | `boolean` | No | Enable Ctrl/Cmd+K command palette shortcut for workspace actions. |
| `ariaLabel` | `string` | No | Accessible label for the workspace region. |
| `className` | `string` | No | Extra className for the outer workspace container. |
| `defaultLayout` | `WorkspaceLayoutSchema` | No | Default layout used on first load and by resetLayout(). |
| `schemaVersion` | `number` | No | Schema version expected by the application. Defaults to defaultLayout.version. |
| `migrate` | `((raw: unknown, fromVersion: number) => WorkspaceLayoutSchema)` | No | Optional migration function invoked when persisted/imported layout version differs. |
| `persistenceKey` | `string` | No | Optional localStorage key for layout persistence. |
| `presetsPersistenceKey` | `string` | No | Optional localStorage key for named presets persistence. |
| `defaultPresets` | `WorkspacePreset[]` | No | Initial named presets registered with the workspace. |
| `layout` | `WorkspaceLayoutSchema` | No | Controlled layout object. |
| `onLayoutChange` | `((layout: WorkspaceLayoutSchema) => void)` | No | Callback invoked whenever the layout changes. |
| `maxHistory` | `number` | No | Maximum undo/redo history entries. Defaults to 30. |

## Types

- `PanelWorkspaceProps`
- `WorkspaceController`
- `WorkspacePanelDefinition`
