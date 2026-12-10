# Agent state machine

Run states as nodes with curved transitions and per-edge counts. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-state-machine
```

## Usage

```tsx
import { AgentStateMachine } from "@kumi/ui/agent-state-machine"

export default function AgentStateMachineDemo() {
  return (
    <AgentStateMachine
      title="Run #A013F — states"
      nodes={[
        { id: "queued", label: "Queued", state: "done" },
        { id: "researching", label: "Researching", state: "done" },
        { id: "planning", label: "Planning", state: "done" },
        { id: "implementing", label: "Implementing", state: "current" },
        { id: "awaiting-approval", label: "Awaiting approval", state: "pending" },
        { id: "reviewing", label: "Reviewing", state: "pending" },
        { id: "done", label: "Done", state: "pending" },
      ]}
      transitions={[
        { from: "queued", to: "researching", count: 1 },
        { from: "researching", to: "planning", count: 1 },
        { from: "planning", to: "implementing", count: 1 },
        { from: "implementing", to: "awaiting-approval", count: 3 },
        { from: "implementing", to: "implementing", count: 4 },
        { from: "implementing", to: "researching", count: 2 },
        { from: "awaiting-approval", to: "reviewing", count: 2 },
        { from: "reviewing", to: "implementing", count: 1 },
        { from: "reviewing", to: "done", count: 1 },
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

- Nodes and transitions stage in once on mount (`s02-list-in`, ≤300ms); selecting a node tweens the edge weight, node stroke and count badges in 200ms `--ease-snappy`.
- The current state carries a slow breathing ring; it is the only continuous motion.
- `prefers-reduced-motion` collapses every entrance and transition to the final frame.

## Color

- Each node keeps a 2.5px state indicator: emerald for done, sky for current, muted for pending. The state word is printed in the node, so hue is never the only signal.
- The active path (edges touching the selected state) uses `--brand`; idle edges stay muted.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`agent-trail`](#/docs/agent-trail) — Agent trail
- [`agent-router`](#/docs/agent-router) — Agent router
