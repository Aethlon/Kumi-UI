# Agent graph

Network of agents and tool calls with live pulse state. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-graph
```

## Usage

```tsx
import { AgentGraph } from "@/components/ui/agent-graph"

export default function AgentGraphDemo() {
  return (
    <AgentGraph
      nodes={[
        { id: "lead", label: "Orchestrator", kind: "agent", status: "running", calls: 12 },
        { id: "qa", label: "Verifier", kind: "agent", status: "attention", calls: 5 },
        { id: "sec", label: "Security", kind: "agent", status: "done", calls: 3 },
        { id: "git", label: "git.diff", kind: "tool", status: "done", calls: 8 },
        { id: "db", label: "sql.query", kind: "tool", status: "running", calls: 6 },
        { id: "vitest", label: "test.run", kind: "tool", status: "attention", calls: 2 },
      ]}
      edges={[
        { from: "lead", to: "git", active: false },
        { from: "lead", to: "db", active: true },
        { from: "qa", to: "vitest", active: true },
        { from: "sec", to: "git", active: false },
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

- Edges draw in once with stroke-dashoffset, nodes stagger in ≤300ms, and the live edge pulse parks under reduced motion.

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

- [`agent-handoff`](#/docs/agent-handoff) — Agent handoff
- [`agent-issue-stack`](#/docs/agent-issue-stack) — Agent issue stack
