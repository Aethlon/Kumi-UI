# Plan Progress

Headline progress readout for a plan: title with a status tone pill, the `Progress` bar, and a dotmatrix `done/total · percent` line with the current step. Purely presentational — the caller owns the counts.

## Installation

```bash
npx shadcn@latest add @kumi/plan-progress
```

## Usage

```tsx
import { PlanProgress } from "@kumi/ui/plan-progress"

<PlanProgress title="Checkout refactor" done={3} total={5} currentStep="Implement changes" />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | `"Progress"` | Heading and `aria-label` |
| `done` | number | — | Completed steps; clamped to `0..total` |
| `total` | number | — | Total steps; `0` renders as `0%` |
| `currentStep` | string | — | Step in flight, shown at the row end |
| `statusLabel` | string | derived | Overrides the tone word (e.g. `"Paused"`) |
| `tone` | `"neutral" \| "running" \| "done" \| "blocked"` | derived | Pill tone; derived from counts when omitted |
| `variant` | `"card" \| "plain"` | `"card"` | `plain` drops the card chrome |
| `className` | string | — | Merged after the component classes |

## Variants

- `card` — opaque matte panel (`rounded-2xl`, hairline border).
- `plain` — bare readout for embedding above a `plan-steps` list.

## Accessibility

- The bar carries `progressbar` semantics with a `done of total steps done` label.
- The count line is a polite live region, so advancing the plan is announced.
- Tone is always paired with a written word, never color alone.

## Motion

- The bar fills with an eased tween, the percent readout pops on change, and the tone dot retones (breathing only while running).
- Reduced motion renders the final bar and readout.

## When to use

- A compact header above a step list (`plan-steps`, `task-checklist`).

## When not to use

- A whole plan card with steps, subtitle, and footer — `plan-view` already includes this readout.
