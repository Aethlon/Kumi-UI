# Verdict Card

The hero announcement of a judgement: outcome tile and badge, decider, timestamp, confidence, and the reasons behind it.

## Installation

```bash
npx shadcn@latest add @kumi/verdict-card
```

## Usage

```tsx
import { VerdictCard } from "@kumi/ui/verdict-card"

<VerdictCard
  title="Retention export approved"
  summary="The Q3 customer export may proceed under the seven-year schedule."
  outcome="approved"
  decidedBy={{ name: "Priya Nair", role: "Approver" }}
  decidedAt="2026-09-14 · 09:15 UTC"
  confidence={92}
  reasons={["Consent coverage verified for all 4,182 rows"]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` / `summary` | string | required | Headline and one-paragraph explanation |
| `outcome` | `"approved" \| "rejected" \| "needs-review" \| "escalated"` | required | Tile, badge and reason ticks follow the outcome |
| `decidedBy` | `{ name, role?, initials? }` | required | Avatar fallback + name line |
| `decidedAt` | string | required | Dot-matrix timestamp |
| `reasons` | string[] | `[]` | Expandable reason list |
| `confidence` | number (0–100) | — | Clamped; shown next to the badge when provided |
| `defaultReasonsOpen` | boolean | `true` | Initial reasons state |

## Accessibility

- The card is a labelled `section` (“Verdict: …”); outcome is icon + text, never colour alone.
- Reasons toggle uses `aria-expanded` and animates height/opacity (250ms eased tween, instant under reduced motion); collapsed reasons stay mounted but `aria-hidden`. Timestamp is plain dot-matrix text.
- Focus rings follow the library standard; transitions stop under `prefers-reduced-motion`.

## When to use

- Approval outcomes, moderation verdicts, quality-gate results.

## When not to use

- Open questions still being decided — use `DecisionCardPro`; per-claim judgements — use `ClaimCard`.
