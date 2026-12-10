# Run Log Panel

Scrollable run log with level badges and a level filter chip row. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/run-log-panel
```

## Usage

```tsx
import { RunLogPanel, type RunLogLine } from "@kumi/ui/run-log-panel"

export default function RunLogPanelDemo() {
  const [lines, setLines] = React.useState<RunLogLine[]>(SEED)
  const [count, setCount] = React.useState(0)

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <RunLogPanel lines={lines} subtitle="RUN-0420" />
      <div className="flex flex-wrap items-center gap-1.5">
        <Button
          size="sm"
          variant="secondary"
          disabled={count >= NEXT.length}
          onClick={() => {
            const next = NEXT[count]
            if (!next) return
            setLines((rows) => [...rows, next])
            setCount((n) => n + 1)
          }}
        >
          Append line
        </Button>
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          LINES / {lines.length}
        </p>
      </div>
    </div>
  )
}
```

## API

- `lines` — `RunLogLine[]` (`{ id?, time, level, message, source? }`); `level` is `info | success | warn | error | debug`.
- `title` / `subtitle` — header copy; the visible/total counter is always shown.
- `initialFilter` / `filterable` — starting level filter and whether the chip row renders.
- `variant` (`default | quiet | inset`) / `size` (`sm | md | lg`) / `className`.

## Accessibility

- The log is `role="log"` (a polite live region) and is focusable with a visible focus ring; lines keep the level as printed text inside their badge, never colour alone.
- Filter chips are real buttons with `aria-pressed`.
- The body scrolls inside the panel with `overscroll-contain`.

## Motion

- The newest line enters once with a 220ms eased tween; the severity rail carries the hue (sky info, emerald ok, amber warn, rose error, muted debug) beside the printed level badge.
- Filter changes swap the visible set and pop the `visible/total` counter.
- `prefers-reduced-motion` collapses entrances to the end state.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`run-metrics`](#/docs/run-metrics) — Run Metrics
- [`run-progress`](#/docs/run-progress) — Run Progress
