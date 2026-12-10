# Run window

Interactive UTC execution window slider on a 24h ruler. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/run-window
```

## Usage

```tsx
import { RunWindow } from "@kumi/ui/run-window"

export default function RunWindowDemo() {
  return <RunWindow agent="Index compact worker" defaultStartHour={3} defaultEndHour={9} nowHour={5.5} />
}
```

## API

- `agent` / `nowHour` / `showTelemetry` / `className` — identity, current UTC hour and whether the telemetry strip renders.
- `defaultStartHour` / `defaultEndHour` — initial window bounds (uncontrolled).
- `onChange(startHour, endHour)` — fires after a shift.

## Accessibility

- Shift controls are labelled buttons; window bounds and in/out-of-window state are printed as dotmatrix text.
- Ruler ticks are decorative (`aria-hidden`) while the same hours are printed below.

## Motion

- The allowed window and the now marker slide with a 300ms `--ease-smooth` transition as the window shifts.
- The window bar carries `--brand` (the active allowed path), the now marker `--rx-sky` (live clock), and the in-window pill its status hue; each is labelled in text too.
- Ruler ticks stagger in once; shift controls keep focus rings and grow to 44px on touch. Reduced motion removes the slide.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`running-now`](#/docs/running-now) — Running now
- [`scheduled-runs`](#/docs/scheduled-runs) — Scheduled runs
