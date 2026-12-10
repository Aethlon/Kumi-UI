# Decision loop

Staged loop with a fail path back to the start, an evaluate gate and action or human outcome. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/decision-loop
```

## Usage

```tsx
import { DecisionLoop } from "@kumi/ui/decision-loop"

export default function DecisionLoopDemo() {
  return (
    <DecisionLoop
      title="Release confidence loop"
      outcome="pending"
      evaluateLabel="All checks green?"
      actionLabel="Promote to production"
      humanLabel="Page the on-call"
      stages={[
        { label: "Observe", detail: "Collect signals from the last hour", state: "done" },
        { label: "Propose", detail: "Draft the next release candidate", state: "done" },
        { label: "Evaluate", detail: "Run the quality gate on the candidate", state: "current" },
        { label: "Act", detail: "Promote, or loop back with findings", state: "pending" },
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
- Stage nodes cross-fade their tone and icon, the stage list staggers in once, and the pass/fail outcome cards tween their ring and background.
- Transitions are eased tweens only — never spring physics.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`agent-flame-graph`](#/docs/agent-flame-graph) — Agent flame graph
- [`agent-lanes`](#/docs/agent-lanes) — Agent lanes
