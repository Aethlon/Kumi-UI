# Step Dots

Dotted-matrix stepper for a short sequential run — one dot column per step, emerald once completed, breathing violet on the current step, and a dotted connector between steps.

## When to use

- Use it to show where a run sits in a short sequence (queuing, asking engines, checking claims, report ready) and to let the user jump between steps.
- Do not use it for a single determinate bar (use Progress or Batch Progress), or for long navigable page sequences where a numbered stepper or tabs would read better.

## Install

Registry (copy-in source):

```bash
npx shadcn@latest add @kumi/step-dots
```

Or from npm, bundled with types and the token stylesheet:

```bash
npm install @aethlon/kumi-ui
```

## Usage

```tsx
import * as React from "react"

import { StepDots } from "@kumi/ui/step-dots"

export function RunStepper() {
  const [current, setCurrent] = React.useState(1)

  return (
    <StepDots
      steps={[
        { id: "queuing", label: "Queuing", description: "Waiting for a free engine slot." },
        { id: "asking", label: "Asking engines", description: "Sending the question to each engine." },
        { id: "claims", label: "Checking claims", description: "Cross-checking sourced claims." },
        { id: "report", label: "Report ready", description: "The cited report is ready." },
      ]}
      current={current}
      onStepChange={setCurrent}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` | `StepDotsStep[]` | `—` | Steps to render in order. Empty renders nothing. |
| `current` | `number` | `—` | Zero-based index of the current step (clamped into range for display). |
| `onStepChange` | `(index: number) => void` | `—` | Called with the next index when a step is activated, or when `ArrowLeft` / `ArrowRight` moves the selection. Without it, non-current steps render disabled. |
| `variant` | `"default" \| "quiet"` | `"default"` | Card chrome, or quiet (no border/background) for embedding in a surface. |
| `size` | `"sm" \| "md"` | `"md"` | Dot size in each three-dot column. |
| className | string | — | Merged after the component classes |

### Step fields

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | `—` | Stable step identity. |
| `label` | `string` | `—` | Step title shown under the dot cluster, and spoken with its state. |
| `description` | `string` | `—` | Optional supporting copy for the step. Render it yourself (e.g. under the stepper) for the current step. |

## Variants

- `variant="quiet"` drops the card chrome so the trail can sit inside another surface.
- `size` sets the dot size only; the button semantics and 44px targets are identical at every size.
- Done steps are emerald filled dot columns, the current step is violet brand dots with a breathe animation and a glow ring, and upcoming steps use the faint track tone — the neon dotted family shared with Batch Progress.

## Accessibility

- Each step is a real `<button>` with a minimum 44px target (`min-h-11 min-w-11`), a visible `focus-visible:ring-3` ring, and native Tab plus Enter/Space activation.
- The current step carries `aria-current="step"`; every button's `aria-label` is `"<label>, <state>"` where state is `completed`, `current step`, or `upcoming`.
- `ArrowRight` and `ArrowLeft` on the stepper move the selection (clamped at both ends) when `onStepChange` is provided; the handler composes with any `onKeyDown` you pass.
- Non-current labels are hidden below `sm` to keep the trail readable on narrow screens; the current label always shows. Dot clusters and connectors are decorative (`aria-hidden`) — state is carried by the button labels.
- The current-step breathe collapses under `prefers-reduced-motion` (`motion-safe:` guard), and transitions use the snappy ease with `motion-reduce:transition-none`.
- Without `onStepChange`, non-current steps render disabled so a read-only stepper never promises interaction it cannot honour.

## Do / Don't

- Do drive `current` from your real run state; clamp is a display safeguard, not a data fixer.
- Do restate the current step in text nearby (the step's `description`) — never convey position by colour alone.
- Don't use it for steps the user must complete in order with validation; pair it with your own gating in `onStepChange` if forward jumps need approval.
- Don't put more than about six steps in one trail; past that, group the run into fewer, larger stages.
