# Template Card

A reusable prompt as a card: the preview keeps `{placeholder}` tokens highlighted in brand, a dotmatrix count tracks adoptions, and the Use button carries an applied state.

## Installation

```bash
npx shadcn@latest add @kumi/template-card
```

## Usage

```tsx
import { TemplateCard } from "@kumi/ui/template-card"

export default function TemplateCardDemo() {
  return (
    <TemplateCard
      title="Incident explainer"
      category="Support"
      template="Write a {tone} explainer about {topic} for {audience}."
      values={{ tone: "brief", topic: "signup webhooks", audience: "backend engineers" }}
      useCount={1284}
      onUse={({ useCount }) => console.log("applied", useCount)}
    />
  )
}
```

Passing a value for a token substitutes it (still brand-highlighted, now with a hairline) and flips its chip under the preview from muted to brand. Omitting the value leaves `{name}` visible so the missing variable is obvious.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | — | Template name in the card header (required). |
| `template` | string | — | Prompt text; `{name}` segments are placeholder tokens (required). |
| `category` | string | — | Category label rendered as a badge beside the title. |
| `icon` | ReactNode | — | Optional leading glyph in a muted tile. |
| `values` | `Record<string, string>` | — | Current values substituted for `{name}` tokens. |
| `useCount` | number | `0` | Initial adoption count, shown in dotmatrix; increments on apply. |
| `applied` | boolean | — | Controlled applied state (pair with `onAppliedChange`). |
| `defaultApplied` | boolean | `false` | Initial applied state when uncontrolled. |
| `disabled` | boolean | `false` | Disables the Use button (an empty template disables it too). |
| `onUse` | `(detail) => void` | — | Fired on the transition into applied with `{ title, template, useCount, values }`. |
| `onAppliedChange` | `(applied) => void` | — | Fired on apply and un-apply. |
| `variant` | `"default" \| "quiet"` | `"default"` | Card surface: raised card, or flat muted with no shadow. |
| `size` | `"default" \| "compact"` | `"default"` | Padding and gap scale. |
| `className` | string | — | Merged after the component classes. |
| `children` | ReactNode | — | Extra content between the variables row and the footer. |

## Variants

- **default / default** — raised card on the standard surface ladder.
- **quiet / compact** — flat muted well for secondary or empty drafts.
- **Applied** — the card earns a brand hairline (`data-applied="true"`) and the button reads "Applied" with a check.

## Accessibility

- The card is an `<article>` labelled by its `title` (override with `aria-label`).
- The Use button is a native button with `aria-pressed`; it is at least 28px tall, keyboard reachable, and carries the standard `focus-visible` ring from Button.
- Placeholder tokens remain readable text — values are substituted as text, never colour-only meaning; missing values are announced via their `title` and listed as `{name}` chips.
- Colour transitions use eased tweens and collapse under `prefers-reduced-motion` (`motion-reduce:transition-none`).

## When to use

- A prompt library or gallery where each template must be previewed, scanned for its variables, and adopted in one tap.
- Showing adoption counts (`1,284 USES`) as telemetry beside the action.

## When not to use

- Editing template text — use a text field or the prompt composer, then render the saved result here.
- Running a prompt — use the composer/send controls; this card only applies a template.

## Related

- [`badge`](#/docs/badge) — Category and status labels composed in the header.
- [`button`](#/docs/button) — The Use / Applied action composed in the footer.
