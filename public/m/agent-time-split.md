# Agent time split

Tick breakdown of working, tool, wait, and idle durations. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-time-split
```

## Usage

```tsx
import { AgentTimeSplit } from "@/components/ui/agent-time-split"

export default function AgentTimeSplitDemo() {
  return (
    <AgentTimeSplit
      buckets={[
        { id: "work", label: "Working", seconds: 48, intensity: 1 },
        { id: "tools", label: "Tool calls", seconds: 32, intensity: 0.72 },
        { id: "wait", label: "Waiting on you", seconds: 19, intensity: 0.45 },
        { id: "idle", label: "Idle", seconds: 9, intensity: 0.22 },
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

- [`agent-timing`](#/docs/agent-timing) — Agent timing
- [`approval-gates`](#/docs/approval-gates) — Approval gates
