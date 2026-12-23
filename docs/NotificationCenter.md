# NotificationCenter Component

**Status:** Stable

Accessible popover notification center with unread badge, All/Unread tabs, mark-as-read and mark-all-read actions, EmptyState fallback, and sanitized notification links.

## Props

### `NotificationCenter`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `notifications` | `NotificationItem[]` | Yes | Notification entries to render. |
| `onMarkAsRead` | `((id: string) => void)` | No | Called when a user marks a single notification as read. |
| `onMarkAllRead` | `(() => void)` | No | Called when a user marks all notifications as read. |
| `emptyTitle` | `string` | No | Optional empty state title. |
| `ariaLabel` | `string` | No | Accessible label for the bell trigger button. |
| `className` | `string` | No | Extra className for the trigger button. |

## Types

- `NotificationCenterProps`
- `NotificationItem`
