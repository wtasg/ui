# CodeBlock Component

**Status:** Stable

Monospaced code block with optional header label and language, line numbers, highlighted lines, wrapping, and accessible copy-to-clipboard feedback.

## Usage Example

```tsx
import { CodeBlock } from "@wtasnorg/ui";

function Example() {
  return (
    <CodeBlock
      label="Install"
      language="bash"
      showLineNumbers
      code="npm install @wtasnorg/ui"
    />
  );
}
```

## Props

### `CodeBlock`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `code` | `string` | Yes | Source code to display and optionally copy. |
| `language` | `string` | No | Optional language label shown in the header. |
| `label` | `ReactNode` | No | Optional title or filename shown in the header. |
| `showLineNumbers` | `boolean` | No | Displays line numbers beside each line. |
| `copyable` | `boolean` | No | Shows the copy button. Defaults to true. |
| `copyLabel` | `string` | No | Copy button label before copying. |
| `copiedLabel` | `string` | No | Copy button label after a successful copy. |
| `copyFailedLabel` | `string` | No | Copy button label after a copy failure. |
| `onCopy` | `((code: string) => void)` | No | Called after the code is successfully copied. |
| `highlightLines` | `readonly number[]` | No | 1-based line numbers to highlight. |
| `wrap` | `boolean` | No | Wraps long lines instead of horizontal scrolling. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Types

- `CodeBlockProps`
