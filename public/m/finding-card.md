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

- Colour transitions only (`--ease-snappy`), reduced-motion safe.

## When to use

- One finding stands alone: a detail pane, a report highlight, a triage queue head.

## When not to use

- A mixed-severity feed — use `findings-panel` for grouping and counts.
- Do not soften severity colour to match your theme; the rx tones are the signal.
