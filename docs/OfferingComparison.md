# OfferingComparison Component

**Status:** Stable

Composable product offering and pricing comparison cards with a shared display title, group-owned minimum heights, equal-height growing cards without internal scrolling, a recommended outline, and typed link, popup, and state action rows.

## Usage Example

```tsx
import { OfferingCard, OfferingCardActions, OfferingCardBody, OfferingCardFooter, OfferingComparison } from "@wtasnorg/ui";

function Example() {
  return (
    <OfferingComparison title="Choose your plan" height="short">
      <OfferingCard>
        <OfferingCardBody>
          <h3>Starter</h3>
          <p>$0 per month</p>
        </OfferingCardBody>
        <OfferingCardFooter>
          <OfferingCardActions
            actions={[
              { id: "starter-guide", kind: "link", label: "Read the guide", href: "/guides/getting-started" },
            ]}
          />
        </OfferingCardFooter>
      </OfferingCard>
      <OfferingCard recommended>
        <OfferingCardBody>
          <h3>Team</h3>
          <p>$24 per seat / month</p>
        </OfferingCardBody>
        <OfferingCardFooter>
          <OfferingCardActions
            actions={[
              { id: "team-details", kind: "popup", label: "Learn more", onSelect: () => console.log("open details dialog") },
              { id: "team-accept", kind: "action", label: "Accept plan", emphasis: "primary", onSelect: () => console.log("accept") },
            ]}
          />
        </OfferingCardFooter>
      </OfferingCard>
    </OfferingComparison>
  );
}
```

## Props

### `OfferingComparison`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | No | Shared display title shown above every card in the comparison. |
| `headingAs` | `OfferingComparisonHeading` | No | Heading level for the shared title. Defaults to "h2". |
| `height` | `OfferingComparisonHeight` | No | Minimum height applied to every card. Defaults to "normal". |
| `scrollLabel` | `string` | No | Accessible name for the scrollable card region when no title is rendered. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `OfferingCard`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `recommended` | `boolean` | No | Applies the recommended outline and announces the card as recommended. |
| `recommendedLabel` | `string \| null` | No | Screen-reader text paired with \`recommended\`. Pass \`null\` when the card already contains an equivalent visible label. |
| `variant` | `"ghost" \| "default" \| "elevated" \| "outlined" \| null` | No | — |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `OfferingCardActions`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `actions` | `readonly OfferingCardAction[]` | Yes | Typed action data rendered as buttons or same-tab links. \`link\` actions navigate in the same tab, \`popup\` actions expose \`aria-haspopup="dialog"\` with an info cue while the consumer owns the dialog, and \`action\` actions are native buttons for state changes. Emphasis defaults to \`"secondary"\`. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Subcomponents & Utilities

### `OfferingCard`

_Component_

Composable offering card that grows with its content without internal scrolling.


### `OfferingCardMedia`

_Component_

Optional media slot pinned to the top of an offering card.


### `OfferingCardBody`

_Component_

Flexible content region that grows to fill the space above the footer.


### `OfferingCardFooter`

_Component_

Bottom action area pinned with flex layout while remaining in normal document flow.


### `OfferingCardActions`

_Component_

Renders typed card actions with consistent semantics, emphasis, loading, and disabled states.


## Types

- `OfferingCardAction` — An action attached to an offering card. Links navigate in the same tab, popup actions signal dialog semantics and show an info icon, and plain actions cover state changes and application-owned navigation.
- `OfferingCardActionEmphasis` — Action emphasis mapped to the corresponding Button styling.
- `OfferingCardActionsProps`
- `OfferingCardBodyProps` — Flexible content region that grows to fill the space above the footer.
- `OfferingCardFooterProps` — Bottom action area pinned with flex \`mt-auto\` so it stays at the bottom of equal-height cards while remaining in normal layout flow as content grows.
- `OfferingCardMediaProps` — Optional media slot pinned to the top of an offering card.
- `OfferingCardProps` — Composable offering card. Compose the optional media, body, footer, and tags inside it; the card grows with its content and never scrolls internally.
- `OfferingComparisonHeading` — Heading element used for the comparison's shared title.
- `OfferingComparisonHeight` — Supported minimum card heights for an offering comparison.
- `OfferingComparisonProps`
