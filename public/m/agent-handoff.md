# Agent handoff

Relay view of context kept and trimmed at each handoff. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-handoff
```

## Usage

```tsx
import { AgentHandoff } from "@/components/ui/agent-handoff"

export default function AgentHandoffDemo() {
  return (
    <AgentHandoff
      handoffs={[
        {
          from: "Planner",
          to: "Researcher",
          summary: "Passed checkout latency spike reproducer and target logs.",
          tokens: "4.2K TOK",
          kept: ["trace-id:#A013F", "retry.ts:L42", "slo-budget"],
          dropped: ["raw-env-dump", "idle-threads"],
        },
        {
          from: "Researcher",
          to: "Patcher",
          summary: "Sent confirmed backoff bug & regression test spec.",
          tokens: "2.8K TOK",
          kept: ["root-cause", "backoff-cap:5s", "unit-spec"],
          dropped: ["eu-west-archive"],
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

- The detail sheet re-stages on every relay change; carried (emerald) and trimmed (amber) indicators animate while the counts roll.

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

- [`agent-issue-stack`](#/docs/agent-issue-stack) — Agent issue stack
- [`agent-loop`](#/docs/agent-loop) — Agent loop
