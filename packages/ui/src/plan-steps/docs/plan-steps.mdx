# Plan Steps

Vertical plan step list on a connector spine, with a written-out status word (Done / Running / Pending / Blocked) on every row. No progress bar or plan header — that is `plan-progress` / `plan-view`.

## Installation

```bash
npx shadcn@latest add @kumi/plan-steps
```

## Usage

```tsx
import { PlanSteps } from "@kumi/ui/plan-steps"

<PlanSteps
  steps={[
    { id: "s1", label: "Explore repository", state: "done", detail: "0.8s" },
    { id: "s2", label: "Implement changes", state: "pending" },
  ]}
  onStepToggle={(id, done) => updateStep(id, done)}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | — | Optional heading above the list |
| `steps` | `PlanStep[]` | — | Steps with `id`, `label`, `state`, optional dotmatrix `detail` |
| `onStepToggle` | `(id, done) => void` | — | When set, done/pending steps become toggleable checkboxes |
| `variant` | `"card" \| "plain"` | `"card"` | `plain` drops the card chrome for embedding |
| `className` | string | — | Merged after the component classes |

## Variants

- `card` — opaque matte panel (`rounded-2xl`, hairline border).
- `plain` — bare list for embedding under a `plan-progress` header.

## Accessibility

- Status is written out in text on every row — never color alone.
- Toggleable steps are real checkboxes (Tab + Space); without `onStepToggle` they render disabled but fully readable.
- Running steps expose a labelled spinner; blocked steps expose a labelled error indicator.

## Motion

- Steps stagger in; a step's status dot and word pop when its state changes and the connector retones.
- The row-level checkbox keeps a 44px touch target and presses with an active scale.
- Reduced motion settles every state change instantly.

## When to use

- A step-by-step execution trace where each step's state must read at a glance.

## When not to use

- Compact inline checklists — `task-checklist` is denser.
- A whole plan card with header/footer — `plan-view`.
