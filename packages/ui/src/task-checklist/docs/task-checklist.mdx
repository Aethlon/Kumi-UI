# Task checklist

Execution plan with done, running, pending and blocked steps, a progress bar and an optional per-step toggle.

## Installation

```bash
npx shadcn@latest add @kumi/task-checklist
```

## Usage

```tsx
import { TaskChecklist, type TaskStep } from "@kumi/ui/task-checklist"

const steps: TaskStep[] = [
  { label: "Explore repository", state: "done", detail: "0.8s" },
  { label: "Generate plan", state: "running" },
  { label: "Implement changes", state: "pending" },
]

<TaskChecklist steps={steps} onStepToggle={(index, done) => update(index, done)} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | `"Execution plan"` | Heading and progress label prefix |
| `steps` | `TaskStep[]` | — | `{ label, state, detail? }` where state is `done \| running \| pending \| blocked` |
| `onStepToggle` | `(index, done) => void` | — | Makes done/pending steps toggleable; without it boxes are read-only |
| `variant` | `"card" \| "plain"` | `"card"` | `plain` drops the Card chrome |
| `className` | string | — | Merged onto the root |

## Step states

- `done` / `pending` render a checkbox (checked for done).
- `running` renders the spinner; `blocked` renders the error status indicator.
- The progress bar and the `done / total` badge track the plan.

## Accessibility

- The progress bar is labelled `"<title>: N of M steps done"`; the count badge is a polite live region.
- Checkboxes are named by their step and are disabled (not dimmed) when read-only.
- State is never colour-only: a screen-reader-only `(state)` follows every label.
- Checkbox hit areas are 44px on touch.

## Motion

- Steps stage in on mount (`s02-list-in`, ≤290ms total).
- The progress fill transitions through the shared Progress primitive (`--duration-layout`, `--ease-smooth`).
- Counts roll in on change (keyed 240ms tween) and a checked box pops with `s02-check-pop`.
- `prefers-reduced-motion` collapses every animation to its final state.

## When to use

- Execution visibility: agent plans, tool sequences, approvals and handoffs.
- Every run state should be honest — running, pending, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`task-detail`](#/docs/task-detail) — Detail panel for a single task
- [`task-dispatcher`](#/docs/task-dispatcher) — Dispatch controls for a queue
