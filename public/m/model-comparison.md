# Model Comparison

Side-by-side model table for context, prices, latency, and quality, with the best value in each row marked. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/model-comparison
```

## Usage

```tsx
import { ModelComparison, type ModelComparisonModel } from "@/components/ui/model-comparison"



const FLASH: ModelComparisonModel = {
  id: "flash",
  label: "Flash",
  provider: "Aethlon",
  contextWindow: 256_000,
  inputPricePer1M: 0.15,
  outputPricePer1M: 0.6,
  latencyMs: 420,
  quality: 78,
}
const FRONTIER: ModelComparisonModel = {
  id: "frontier",
  label: "Frontier",
  provider: "North",
  contextWindow: 1_000_000,
  inputPricePer1M: 5,
  outputPricePer1M: 15,
  latencyMs: 2400,
  quality: 96,
}
const BALANCED: ModelComparisonModel = {
  id: "balanced",
  label: "Balanced",
    // …
  )
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- Run state is written out in text (running, paused, blocked, done) — never color alone.
- Approve / deny actions are real buttons reachable with Tab and operable with Enter or Space.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Icon-only controls carry an aria-label, and state is never conveyed by color alone.
- Keyboard: `Tab` — Reach decision actions (approve, deny, undo).

## Motion

- State morphs (pending → approved, running → complete) fade and shift a few pixels with ease-smooth.
- Spinners and breathing dots are the only continuous motion, and they stop when the state settles.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`model-list`](#/docs/model-list) — Model List
- [`model-metrics`](#/docs/model-metrics) — Model Metrics
