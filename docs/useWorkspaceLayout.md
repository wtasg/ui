# useWorkspaceLayout Component

**Status:** Stable

Manages serializable workspace layout state with persistence, schema migration, named presets, undo/redo history, and CommandPalette action helpers.

## Subcomponents & Utilities

### `useWorkspaceLayout`

_Hook_

Manages serializable workspace layout state with persistence, schema migration, named presets, undo/redo history, and CommandPalette action helpers.


### `createWorkspaceLayout`

_Utility_

Helper to create a clean WorkspaceLayoutSchema with sensible defaults.


### `validateWorkspaceLayout`

_Utility_

Validate and normalize an untrusted parsed value into a safe WorkspaceLayoutSchema. Returns null if the shape is invalid.


## Types

- `UseWorkspaceLayoutOptions`
- `WorkspaceCommandPanelMeta`
- `WorkspaceFloatingPanelState`
- `WorkspaceLayoutSchema`
- `WorkspacePreset`
- `WorkspaceSlotId`
