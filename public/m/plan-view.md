# Plan View

Full execution plan surface: titled header with status and telemetry id, an overall progress bar, and the step list. Composes `task-checklist` for the steps.

## Installation

```bash
npx shadcn@latest add @kumi/plan-view
```

## Usage

```tsx
import { PlanView } from "@kumi/ui/plan-view"

<PlanView
  title="Checkout refactor"
  planId="#P-1042"
  steps={[
    { id: "s1", label: "Explore repository", state: "done" },
    { id: "s2", label: "Implement changes", state: "pending" },
  ]}
  onStepToggle={(id, done) => updateStep(id, done)}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | `"Execution plan"` | Heading and `aria-label` |
| `planId` | string | — | Telemetry id rendered in dotmatrix type |
| `subtitle` | string | — | Secondary line under the title |
| `status` | `"running" \| "done" \| "pending" \| "blocked" \| "failed"` | derived from steps | Status pill; derived when omitted |
| `steps` | `PlanViewStep[]` | — | Steps with `id`, `label`, `state`, optional `detail` |
| `meta` | string | — | Footer telemetry line (ETA, agents…) |
| `onStepToggle` | `(id, done) => void` | — | When set, done/pending steps become toggleable |
| `variant` | `"card" \| "plain"` | `"card"` | `plain` drops the card chrome for embedding |
| `className` | string | — | Merged after the component classes |

## Variants

- `card` — opaque matte panel (`rounded-2xl`, hairline border) for standalone use.
- `plain` — bare column for embedding inside another surface.

## Accessibility

- Step state is written out in text (`sr-only` suffix) and via the checkbox state — never color alone.
- Toggleable steps are real checkboxes reachable with Tab and operable with Space; running/blocked steps stay disabled and readable.
- The embedded checklist's bar exposes `progressbar` semantics with a `done of total steps done` label, and its count badge updates as steps toggle.
- All interactive elements keep a visible `focus-visible` ring.

## Motion

- The status badge pops and retones with the plan, the icon tile carries the status hue, and the meta line re-enters when it changes.
- Progress fills ease smoothly instead of snapping.
- Reduced motion settles to the final state.

## When to use

- Showing a whole agent plan with its headline status, progress, and footer telemetry.

## When not to use

- Bare step list without a plan header — use `plan-steps` or `task-checklist`.
- A single progress readout — use `plan-progress`.
