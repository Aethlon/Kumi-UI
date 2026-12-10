# Agent issue stack

Interactive stack of findings surfaced by agents. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-issue-stack
```

## Usage

```tsx
import { AgentIssueStack } from "@/components/ui/agent-issue-stack"

export default function AgentIssueStackDemo() {
  return (
    <AgentIssueStack
      issues={[
        {
          id: "iss-1",
          title: "Unbounded retry storm when Redis socket closes cleanly",
          kind: "bug",
          priority: "P0",
          agent: "Patcher",
          pr: "PR #418",
          usersAffected: 1420,
        },
        {
          id: "iss-2",
          title: "Missing CSRF double-submit guard on webhook replay endpoint",
          kind: "security",
          priority: "P1",
          agent: "Security",
          pr: "PR #419",
          usersAffected: 380,
        },
        {
          id: "iss-3",
          title: "N+1 span lookup inflates cold trace query latency by 640 ms",
          kind: "perf",
          priority: "P2",
          agent: "Researcher",
          pr: "PR #421",
          usersAffected: 95,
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

- The top card re-stages on page/dismiss; priority (rose/amber/sky) and kind indicators carry the state with printed words.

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

- [`agent-loop`](#/docs/agent-loop) — Agent loop
- [`agent-overlap-map`](#/docs/agent-overlap-map) — Agent overlap map
