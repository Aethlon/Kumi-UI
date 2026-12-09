# Approval gates

Stacked tool approval queue with inline argument edits. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/approval-gates
```

## Usage

```tsx
import { ApprovalGates } from "@/components/ui/approval-gates"

export default function ApprovalGatesDemo() {
  return (
    <ApprovalGates
      gates={[
        {
          id: "g1",
          tool: "pg.migrate",
          action: "Apply index CONCURRENTLY on spans(trace_id)",
          args: '{ "table": "spans", "concurrent": true, "timeoutMs": 30000 }',
          risk: "high",
        },
        {
          id: "g2",
          tool: "deploy.canary",
          action: "Shift 10% eu-west traffic to build #420",
          args: '{ "region": "eu-west", "weight": 0.1 }',
          risk: "medium",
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

- [`away-summary`](#/docs/away-summary) — Away summary
- [`case-model`](#/docs/case-model) — Case model
