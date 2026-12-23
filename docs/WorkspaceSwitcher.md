# WorkspaceSwitcher Component

**Status:** Stable

Accessible workspace/organization switcher built on \`Popover\` with sanitized avatars, role badges, quick search filtering, and a create-workspace action.

## Props

### `WorkspaceSwitcher`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `workspaces` | `WorkspaceOption[]` | Yes | Available workspaces/organizations. |
| `activeWorkspaceId` | `string` | Yes | Currently active workspace ID. |
| `onSelectWorkspace` | `(workspace: WorkspaceOption) => void` | Yes | Called when a user selects a workspace. |
| `onCreateWorkspace` | `(() => void)` | No | Optional action callback for creating a new workspace. |
| `createLabel` | `string` | No | Label for the create action button. |
| `searchPlaceholder` | `string` | No | Placeholder for the quick search input. |
| `ariaLabel` | `string` | No | Accessible label for the trigger button. |
| `className` | `string` | No | Optional className for the trigger button. |

## Types

- `WorkspaceOption`
- `WorkspaceSwitcherProps`
