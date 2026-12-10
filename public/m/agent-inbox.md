# Agent inbox

Operator inbox for approvals, questions and errors, decided in place. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-inbox
```

## Usage

```tsx
import { AgentInbox } from "@kumi/ui/agent-inbox"

export default function AgentInboxDemo() {
  return (
    <AgentInbox
      items={[
        {
          id: "1",
          title: "Deploy RELAY-0420 to production",
          detail: "Atlas wants to restart the relay with the new configuration.",
          time: "09:12",
          kind: "approval",
        },
        {
          id: "2",
          title: "Which region should Scout scan first?",
          detail: "Two regions are within budget — eu-west and us-east.",
          time: "09:04",
          kind: "question",
        },
        {
          id: "3",
          title: "Trace ingest failed on worker-7",
          detail: "Relay could not write 312 spans — retry exhausted.",
          time: "08:57",
          kind: "error",
        },
        {
          id: "4",
          title: "Purge telemetry older than 90 days",
          detail: "Scout flagged 1.2 GB across three buckets.",
          time: "08:41",
          kind: "approval",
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

- Rows expand with a grid-rows 0fr→1fr reveal; decisions pop in, tab counts roll, and progress fills transition.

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

- [`agent-activity-log`](#/docs/agent-activity-log) — Agent activity log
- [`agent-finder`](#/docs/agent-finder) — Agent Finder
