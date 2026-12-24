# ApiKeysPanel Component

**Status:** Stable

Composable API keys management panel combining \`CopyField\`, \`DataTable\`, \`ConfirmDialog\`, and \`CodeBlock\`.

## Props

### `ApiKeysPanel`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `keys` | `ApiKeyItem[]` | Yes | Existing API keys to display. |
| `newlyCreatedSecret` | `string \| null` | No | Newly created full secret value shown once with a masked CopyField. |
| `exampleCode` | `string` | No | Optional usage snippet rendered below the table. |
| `onCreateKey` | `(() => void \| Promise<void>)` | No | Callback invoked when the user requests creating a new key. |
| `onRotateKey` | `((keyId: string) => void \| Promise<void>)` | No | Callback invoked when the user rotates a key. |
| `onRevokeKey` | `((keyId: string) => void \| Promise<void>)` | No | Callback invoked when the user confirms revoking a key. |
| `className` | `string` | No | Additional CSS classes applied to the panel root container. |

## Types

- `ApiKeyItem`
- `ApiKeysPanelProps`
