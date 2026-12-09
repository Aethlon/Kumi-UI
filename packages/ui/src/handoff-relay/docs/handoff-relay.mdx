# Handoff relay

Replayable baton relay across agent roles with chronological log. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/handoff-relay
```

## Usage

```tsx
import { HandoffRelay } from "@/components/ui/handoff-relay"

export default function HandoffRelayDemo() {
  return (
    <HandoffRelay
      hops={[
        { id: "h1", agent: "Triage", role: "Intake", log: "Classified ticket SEV-2 and pulled trace", duration: "0.4s" },
        { id: "h2", agent: "Scout", role: "Lookup", log: "Isolated retry spike to checkout/retry.ts", duration: "1.8s" },
        { id: "h3", agent: "Patcher", role: "Edit", log: "Added jittered exponential backoff cap", duration: "2.3s" },
        { id: "h4", agent: "Verifier", role: "QA", log: "Verified 42/42 regression specs", duration: "1.5s" },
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

- [`handoff-swimlanes`](#/docs/handoff-swimlanes) — Handoff swimlanes
- [`plan-vs-actual`](#/docs/plan-vs-actual) — Plan vs actual
