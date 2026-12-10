# Run Trace

Mini span waterfall for one run with selectable rows and a detail readout. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/run-trace
```

## Usage

```tsx
import { RunTrace, type RunTraceSpan } from "@/components/ui/run-trace"

export default function RunTraceDemo() {
  const [span, setSpan] = React.useState("none")

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <RunTrace spans={SPANS} subtitle="RUN-0420" onSelect={(next) => setSpan(next.label)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED / {span.toUpperCase()}
      </p>
    </div>
  )
}
```

## API

- `spans` — `RunTraceSpan[]` (`{ id?, label, start, duration, depth?, tone?, meta? }`), all percentages of the trace window.
- `title` / `subtitle` / `onSelect(span, index)` / `variant` (`default | quiet | inset`) / `size` (`sm | md | lg`) / `className`.

## Accessibility

- Rows are real buttons with `aria-pressed` and an `aria-label` stating start and duration; the detail readout is `aria-live="polite"`.
- Bar hues are always paired with a printed label and meta, and the tone repeats as a dot in the detail line.
- Rows grow to 44px on touch and keep visible focus rings.

## Motion

- Span bars grow from zero once on mount, staggered 30ms per row (capped at 10 rows, ≤300ms total); the delay is removed under reduced motion.
- Selecting a span tweens its row surface and detail readout; the detail row collapses via grid rows on exit while the last selection stays readable.
- Bar hues are semantic (sky plan, violet memory, emerald draft, amber verify, rose error), never the only signal.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`sandbox-panel`](#/docs/sandbox-panel) — Sandbox Panel
- [`source-list`](#/docs/source-list) — Source list
