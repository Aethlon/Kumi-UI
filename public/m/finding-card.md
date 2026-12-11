# Finding Card

A single **finding**: severity-led card with an inset accent bar, a severity badge, an evidence link, dotmatrix provenance, and an optional acknowledge toggle. For many findings grouped by severity use [`findings-panel`](#/docs/findings-panel).

## Installation

```bash
npx shadcn@latest add @kumi/finding-card
```

## Usage

```tsx
import { FindingCard } from "@kumi/ui/finding-card"

export function Example() {
  return (
    <FindingCard
      title="Checkout retries rose after deploy"
      description="Retry volume climbed 18% in one gateway region."
      severity="warning"
      time="08:42"
      source="RUN #A013F"
      evidenceHref="#evidence"
      onAcknowledge={() => {}}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | — | Finding headline (required). |
| `description` | ReactNode | — | Supporting explanation. |
| `severity` | `"info" \| "warning" \| "critical"` | `"info"` | Drives accent bar, icon, badge text and `data-severity`. |
| `evidenceHref` | string | — | Renders the evidence action as a link. |
| `onEvidenceClick` | () => void | — | Renders the evidence action as a button when no href is set. |
| `evidenceLabel` | string | `"View evidence"` | Evidence action label. |
| `acknowledged` / `onAcknowledge` | boolean / () => void | false | Toggle with `aria-pressed`; state is consumer-owned. |
| `time` / `source` | string | — | Dotmatrix meta line. |
| `variant` / `density` | see variants | `default` / `comfortable` | Surface and spacing. |

## Variants

- `variant`: `default`, `accent` (brand hairline), `quiet`.
- `density`: `comfortable` or `compact`.
- Severity is a data prop, not a variant: info sky, warning amber, critical rose — always paired with the text badge.

## Accessibility

- Severity is conveyed by icon + text badge + accent bar, never colour alone.
- Evidence and acknowledge actions are native link/button elements with visible focus rings.

## Motion

- Colour tweens (`--ease-snappy`) plus a one-shot check pop on acknowledge, reduced-motion safe (see Motion & touch).

## Motion & touch

- Evidence link/button and the acknowledge toggle keep 44px targets (`min-h-11`) with 150ms `--ease-snappy` colour tweens and press feedback; the acknowledge check pops once with `s02-check-pop` when the finding is acknowledged.
- Severity colour (`--rx-sky`/`--rx-amber`/`--rx-rose`) sits on the accent bar, icon and badge beside the printed severity word — never colour alone, and never on body text.
- The example autoplays a calm 2.6s cycle through info → warning → critical (resetting acknowledgement), pauses on hover/focus, hands over permanently on interaction, and stays static under `prefers-reduced-motion`.

## When to use

- One finding stands alone: a detail pane, a report highlight, a triage queue head.

## When not to use

- A mixed-severity feed — use `findings-panel` for grouping and counts.
- Do not soften severity colour to match your theme; the rx tones are the signal.
