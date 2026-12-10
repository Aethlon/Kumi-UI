# Run Metrics

Dotmatrix metric grid for one run: steps, tokens, cost and duration. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/run-metrics
```

## Usage

```tsx
import { RunMetrics } from "@kumi/ui/run-metrics"

export default function RunMetricsDemo() {
  const [steps, setSteps] = React.useState(12)
  const [tokens, setTokens] = React.useState(48210)

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <RunMetrics
        steps={steps}
        tokens={tokens}
        cost={`$${((steps * 0.42) / 100).toFixed(2)}`}
        duration="01:48"
        subtitle="RUN-0420"
      />
      <div className="flex flex-wrap items-center gap-1.5">
        <Button
          size="sm"
          variant="secondary"
          onClick={() => {
            setSteps((s) => s + 1)
            setTokens((t) => t + 1840)
          }}
        >
          Simulate step
        </Button>
        <Button
    // …
  )
}
```

## API

- `metrics` — explicit `{ id?, label, value, detail? }` cells; when omitted, cells derive from `steps`, `tokens`, `cost` and `duration`.
- `title` / `subtitle` / `variant` (`default | quiet | inset`) / `size` (`sm | md | lg`) / `className`.

## Accessibility

- Each metric is a labelled text cell with dotmatrix tabular numerals; the count pill is written out as text.
- Metric values are never colour-only, and the grid reflows to two columns at narrow widths without horizontal overflow.

## Motion

- The telemetry grid staggers in once on mount (`s02-list-in`, ≤290ms), and each value re-keys on change so a metric delta fades/slides instead of snapping.
- The metric-count pill pops when the number of cells changes; the running pill keeps its sky live dot.
- `prefers-reduced-motion` collapses every entrance to the end state.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`run-progress`](#/docs/run-progress) — Run Progress
- [`run-replay`](#/docs/run-replay) — Run Replay
