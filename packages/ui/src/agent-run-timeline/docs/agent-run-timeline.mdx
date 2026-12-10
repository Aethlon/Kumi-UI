# Agent run timeline

Live run events with tool calls, controls and step progress. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-run-timeline
```

## Usage

```tsx
import { AgentRunTimeline } from "@kumi/ui/agent-run-timeline"

export default function AgentRunTimelineDemo() {
  return (
    <AgentRunTimeline
      runId="RUN-8F31K2"
      progress={{ done: 3, total: 5 }}
      onRetry={() => undefined}
      onCancel={() => undefined}
      events={[
        {
          time: "00:00:04",
          title: "Plan approved",
          description: "Operator approved the 5-step consolidation plan.",
        },
        {
          time: "00:00:31",
          title: "Searched the repository",
          description: "Found 14 billing routes across 6 files.",
          tool: { name: "search_files", status: "complete", duration: "0.8s" },
        },
        {
          time: "00:01:12",
          title: "Read the settings panels",
          tool: { name: "read_file", status: "complete", duration: "1.4s" },
        },
        {
          time: "00:02:03",
          title: "Running the test suite",
          description: "Checkout and billing specs in progress.",
          tool: { name: "run_tests", status: "running", duration: "12s" },
        },
      ]}
    />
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

- Timeline rows stagger in once on mount (`s02-list-in`, ≤300ms) and the run-state readout cross-fades on pause, resume and cancel.
- Step progress and its `done / total` counter tween through `TaskChecklist` (progress fill 300–500ms, counter 240ms).
- Running markers breathe; completed markers settle. `prefers-reduced-motion` collapses every entrance and transition to the end state.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`kanban-board`](#/docs/kanban-board) — Kanban Board
- [`petri-net`](#/docs/petri-net) — Petri net
