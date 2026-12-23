# TeamMembersTable Component

**Status:** Stable

Team members &amp; roles administration table combining \`DataTable\`, \`Avatar\`, \`Badge\`, \`InviteMemberDialog\`, and destructive removal \`ConfirmDialog\`.

## Props

### `TeamMembersTable`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `members` | `TeamMember[]` | Yes | — |
| `roles` | `string[]` | No | — |
| `onRoleChange` | `((memberId: string, role: string) => void \| Promise<void>)` | No | — |
| `onRemoveMember` | `((memberId: string) => void \| Promise<void>)` | No | — |
| `onInviteMember` | `((payload: { email: string; role: string; }) => void \| Promise<void>)` | No | — |
| `className` | `string` | No | — |

### `InviteMemberDialog`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | Yes | — |
| `onOpenChange` | `(open: boolean) => void` | Yes | — |
| `roles` | `string[]` | No | — |
| `onInvite` | `(payload: { email: string; role: string; }) => void \| Promise<void>` | Yes | — |

## Subcomponents & Utilities

### `InviteMemberDialog`

_Component_

Accessible dialog for inviting a new team member with email and role selection.


## Types

- `InviteMemberDialogProps`
- `TeamMember`
- `TeamMemberStatus`
- `TeamMembersTableProps`
