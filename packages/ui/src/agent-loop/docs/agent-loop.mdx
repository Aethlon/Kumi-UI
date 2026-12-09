# Agent loop

Multi-stage execution pipeline with counted loopback arcs. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-loop
```

## Usage

```tsx
import { AgentLoop } from "@/components/ui/agent-loop"

export default function AgentLoopDemo() {
  return (
    <AgentLoop
      stages={[
        { id: "plan", label: "Plan", agent: "Planner", status: "done", duration: "1.4s" },
        { id: "build", label: "Build", agent: "Coder", status: "done", duration: "9.2s" },
        { id: "qa", label: "QA", agent: "Tester", status: "done", duration: "4.6s" },
        { id: "review", label: "Review", agent: "Reviewer", status: "running", duration: "2.1s" },
        { id: "sec", label: "Security", agent: "Auditor", status: "pending" },
      ]}
      loops={[
        { from: "qa", to: "build", count: 2, reason: "Typecheck retry" },
        { from: "review", to: "build", count: 1, reason: "Edge-case fix" },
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

- [`agent-overlap-map`](#/docs/agent-overlap-map) — Agent overlap map
- [`agent-plan`](#/docs/agent-plan) — Agent plan
