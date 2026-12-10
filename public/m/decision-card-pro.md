# Decision Card Pro

A record of a decision **already made** — the chosen option, why, what was considered instead, what follows from it, and who owns it. This differs from the shipped `DecisionCard`, which is an interactive prompt asking a user to pick an answer now.

## Installation

```bash
npx shadcn@latest add @kumi/decision-card-pro
```

## Usage

```tsx
import { DecisionCardPro } from "@kumi/ui/decision-card-pro"

<DecisionCardPro
  title="Where should retention purges run?"
  chosen="Run purges in-region on the existing scheduler."
  rationale="Keeps data residency simple and reuses the legal-hold flag."
  alternatives={[
    { id: "a1", label: "Dedicated purge service", tradeoff: "Cleaner isolation, but a new service to operate." },
    { id: "a2", label: "Existing scheduler", tradeoff: "Fastest safe path.", chosen: true },
  ]}
  owner={{ name: "Mara Jensen", role: "Data steward" }}
  decidedAt="2026-09-14"
  status="implemented"
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | required | The question that was decided |
| `chosen` | string | required | The option adopted, shown in the decision panel |
| `rationale` | string | required | Why this option won |
| `alternatives` | `DecisionAlternative[]` | `[]` | Considered options with `tradeoff`; `chosen: true` marks the adopted one |
| `consequences` | string[] | `[]` | Follow-ups unlocked by the decision |
| `owner` / `decidedAt` | object / string | required | Footer attribution; date in dot-matrix |
| `status` | `"implemented" \| "proposed" \| "superseded"` | `"implemented"` | Lifecycle badge |
| `defaultAlternativesOpen` | boolean | `false` | Initial alternatives state |

## Accessibility

- Alternatives toggle uses `aria-expanded`; chosen/rejected is text as well as icon and colour.
- Status is an uppercase dot-matrix badge, not colour alone.
- Focus rings follow the library standard; motion stops under `prefers-reduced-motion`.

## When to use

- ADRs, decision logs, post-hoc explanations of agent or team choices.

## When not to use

- Asking a user to decide now — use `DecisionCard`; announcing a judgement outcome — use `VerdictCard`.
