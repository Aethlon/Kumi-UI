# Running now

Compact live run pill expanding into pausable background tasks. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/running-now
```

## Usage

```tsx
import { RunningNow } from "@kumi/ui/running-now"

export default function RunningNowDemo() {
  return (
    <RunningNow
      tasks={[
        { id: "r1", agent: "Patcher", step: "Waiting on prod migration", waitingOnUser: true },
        { id: "r2", agent: "Scout", step: "Indexing 124 telemetry logs" },
        { id: "r3", agent: "Auditor", step: "Scanning PR #418 permissions", paused: true },
      ]}
    />
  )
}
```

## API

- `tasks` — `RunningTask[]` (`{ id, agent, step, doneSteps?, totalSteps?, waitingOnUser?, paused? }`).
- `defaultOpen` / `labels` (`title`, `running`, `needsYou`, `open`) / `onOpen(id)` / `className`.

## Accessibility

- The trigger is a button with `aria-expanded` and `aria-controls`; the panel is `inert` and `aria-hidden` while collapsed.
- Task rows print the agent, step and status, and the counts are text; Pause/Resume buttons are labelled per agent.

## Motion

- The task panel is a grid-rows reveal (`0fr → 1fr` + opacity, 200ms) with a 240ms pop on the content; it stays mounted and inert while collapsed so the exit can finish.
- The live dot breathes in sky while tasks run, the needs-you chip is amber, and the step ring fills in brand (muted when paused); counts pop on change.
- Pause/Resume swaps icons with an eased pop, controls grow to 44px on touch, and reduced motion collapses the reveal to the end state.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`scheduled-runs`](#/docs/scheduled-runs) — Scheduled runs
- [`tool-call-card`](#/docs/tool-call-card) — Tool call card
