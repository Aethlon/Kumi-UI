# Delegate board

Task delegation board with projected agent load and auto-route. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/delegate-board
```

## Usage

```tsx
import { DelegateBoard } from "@/components/ui/delegate-board"

export default function DelegateBoardDemo() {
  return (
    <DelegateBoard
      agents={[
        { id: "atlas", name: "Atlas", busyMinutes: 6 },
        { id: "scout", name: "Scout", busyMinutes: 14 },
        { id: "relay", name: "Relay", busyMinutes: 2 },
      ]}
      tasks={[
        { id: "t1", title: "Verify eu-west canary metrics", estimateMinutes: 4 },
        { id: "t2", title: "Audit retry token bucket limits", estimateMinutes: 7 },
        { id: "t3", title: "Generate release summary notes", estimateMinutes: 3 },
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
- Queue rows and agent cards carry eased hover/press states, load meters tween their width, and the empty-queue note reveals inline with a grid-rows collapse.
- Transitions are eased tweens only — never spring physics.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`fan-out-grid`](#/docs/fan-out-grid) — Fan-out grid
- [`handoff-relay`](#/docs/handoff-relay) — Handoff relay
