# Run transit

An agent carrying a job like a flight: dashed route, progress bar with a riding marker and ETA. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/run-transit
```

## Usage

```tsx
import { RunTransit } from "@kumi/ui/run-transit"

export default function RunTransitDemo() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <RunTransit
        origin={{ label: "Intake" }}
        destination={{ label: "Production" }}
        progress={0.62}
        eta={7}
      />
      <RunTransit
        origin={{ label: "Intake" }}
        destination={{ label: "Review" }}
        progress={0.35}
        eta="00:14:20"
        elapsed="00:09:05"
        delayed
      />
    </div>
  )
}
```

## API

- `origin` / `destination` — `{ label }` endpoints of the route.
- `progress` — 0–1 fraction travelled.
- `eta` / `elapsed` / `remaining` — number of minutes or a ready-made clock string.
- `delayed` / `className`.

## Accessibility

- The bar is a `progressbar` with `aria-valuenow` and `aria-valuetext`; elapsed, ETA and percent are printed text.
- Delayed state is a text badge ("DELAYED") plus the amber tone, never colour alone.

## Motion

- The route fill and riding marker ease from zero to the real progress once on mount, then tween `width`/`left` with `--ease-smooth` as progress changes.
- The delayed badge and destination marker transition colour; ETA labels pop on change.
- `prefers-reduced-motion` removes the tween entirely and renders the final position.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`agent-workbench`](#/docs/agent-workbench) — Agent workbench
- [`approval-card`](#/docs/approval-card) — Approval card
