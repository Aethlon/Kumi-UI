# Reasoning trace

An elapsed-time waterfall of reasoning steps: timeline nodes with status, a duration bar normalised to the slowest step, and a cumulative clock (`240MS · +0.65S`). Selecting a step expands its detail. This is the timing view — for the compact collapsible one-liner, use `reasoning-summary`.

## Installation

```bash
npx shadcn@latest add @kumi/reasoning-trace
```

## Usage

```tsx
import { ReasoningTrace } from "@kumi/ui/reasoning-trace"

<ReasoningTrace
  steps={[
    { id: "s1", label: "Parse the question", elapsedMs: 240, status: "done" },
    { id: "s2", label: "Retrieve chunks", elapsedMs: 412, status: "active" },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` | `ReasoningTraceStep[]` | — | label, elapsedMs, status (`done`/`active`/`pending`/`error`), detail |
| `title` | `string` | `"Reasoning trace"` | Header label |
| `totalMs` | `number` | step sum | Explicit total for the header readout |
| `selectedId` / `defaultSelectedId` | `string` | active step | Controlled or initial expanded step |
| `onStepSelect` | `(step) => void` | — | Fires when a step is toggled |
| `variant` / `size` | `"default" \| "quiet"` / `"sm" \| "md"` | `default` / `md` | Panel chrome and padding |

## Accessibility

- Steps are buttons with `aria-expanded`; duration bars are meters with printed elapsed and cumulative times.
- Status is an icon plus bar tone, never colour alone.

## Motion

- Bars animate width on eased layout tweens; the active node breathes via the shared token animation and collapses under reduced-motion.

## When to use

- Debugging slow or stuck agent runs.

## When not to use

- Compact chat summaries — use `reasoning-summary`.
