# ThemeProvider Component

**Status:** Stable

Provides theme, resolved dark mode, high-contrast, and text-direction state through semantic design tokens and Radix DirectionProvider.

## Usage Example

```tsx
import { Button, Card, ThemeProvider } from "@wtasnorg/ui";

function Example() {
  return (
    <ThemeProvider theme="dark" contrast="high" direction="rtl">
      <Card>
        <Button>Save changes</Button>
      </Card>
    </ThemeProvider>
  );
}
```

## Props

### `ThemeProvider`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | No | — |
| `theme` | `Theme` | No | — |
| `defaultTheme` | `Theme` | No | — |
| `onThemeChange` | `((theme: Theme) => void)` | No | — |
| `contrast` | `Contrast` | No | — |
| `defaultContrast` | `Contrast` | No | — |
| `onContrastChange` | `((contrast: Contrast) => void)` | No | — |
| `direction` | `Direction` | No | — |
| `defaultDirection` | `Direction` | No | — |
| `onDirectionChange` | `((direction: Direction) => void)` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Subcomponents & Utilities

### `useTheme`

_Hook_

Returns the active theme, contrast, direction, and update helpers.


## Types

- `Contrast`
- `Direction`
- `ResolvedTheme`
- `Theme`
- `ThemeContextValue`
- `ThemeProviderProps`
