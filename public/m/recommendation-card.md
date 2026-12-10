# Recommendation Card

An actionable recommendation scored by impact versus effort, with a derived priority badge, expected benefit, and accept/dismiss actions that collapse to an undoable summary row.

## Installation

```bash
npx shadcn@latest add @kumi/recommendation-card
```

## Usage

```tsx
import { RecommendationCard } from "@kumi/ui/recommendation-card"

<RecommendationCard
  title="Add hold checks to purge runbooks"
  summary="Every purge job should verify the legal-hold flag before deleting."
  impact="high"
  effort="low"
  confidence={78}
  horizon="now"
  expectedBenefit="Removes the last manual step before the Q3 audit."
  owner="Platform"
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` / `summary` | string | required | The recommendation and why |
| `impact` / `effort` | `"high" \| "medium" \| "low"` | required | Three-step meters; together they derive the priority badge |
| `confidence` | number (0–100) | — | Clamped dot-matrix percentage |
| `horizon` | `"now" \| "next" \| "later"` | `"next"` | Sequencing hint |
| `expectedBenefit` / `owner` | string | — | Payoff line and accountable team |
| `onAccept` / `onDismiss` | `() => void` | — | Fired on the corresponding action; both offer Undo |

Priority derivation: impact minus effort ≥ 2 → “High priority”; ≥ 0 → “Worth doing”; otherwise “Defer”.

## Accessibility

- Meters expose `role="img"` labels (“Impact: high”) plus visible level text — never colour alone.
- Accept/dismiss are real buttons; the resolved state is a live, undoable summary.
- Focus rings follow the library standard; motion stops under `prefers-reduced-motion`.

## When to use

- Review queues, AI suggestion triage, roadmap workshops.

## When not to use

- Final judgements — use `VerdictCard`; decisions already taken — use `DecisionCardPro`.
