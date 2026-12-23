# OnboardingChecklist Component

**Status:** Stable

Interactive onboarding checklist built on \`Progress\` with completable tasks, optional task actions, dismiss button, and completion feedback.

## Props

### `OnboardingChecklist`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `title` | `string` | No | Heading shown at the top of the checklist. |
| `description` | `string` | No | Optional short subtitle. |
| `tasks` | `OnboardingTask[]` | Yes | Onboarding tasks. |
| `onToggleTask` | `((taskId: string, completed: boolean) => void)` | No | Called when a user toggles a task's completed state. |
| `onDismiss` | `(() => void)` | No | Optional dismiss/skip callback. |
| `completedMessage` | `string` | No | Message displayed when all tasks are complete. |
| `className` | `string` | No | — |

## Types

- `OnboardingChecklistProps`
- `OnboardingTask`
