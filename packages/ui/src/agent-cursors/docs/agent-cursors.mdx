# Agent cursors

Multiplayer-style document with drifting agent pointers and hover comments. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-cursors
```

## Usage

```tsx
import { AgentCursors } from "@kumi/ui/agent-cursors"

export default function AgentCursorsDemo() {
  return (
    <AgentCursors
      title="RELAY-0420 · Postmortem draft"
      text={`Latency on checkout spiked to 1.8s at 08:41 UTC after the retry policy shipped without a backoff cap. The orchestrator routed run #A013F to the researcher first, who traced the storm to a tight retry loop in checkout/retry.ts.

The coder's patch caps backoff at two seconds with jitter and adds a circuit breaker after five consecutive failures. Reviewer sign-off is still pending on the rollback note, which needs to land before this ships to production.`}
      cursors={[
        {
          name: "Researcher",
          x: 14,
          y: 20,
          comment: "Trace matches the 08:41 spike in RELAY-0420 — see telemetry/export.csv.",
        },
        {
          name: "Coder",
          x: 52,
          y: 48,
          comment: "Backoff cap landed in checkout/retry.ts. Tests green on run #A013F.",
        },
        {
          name: "Reviewer",
          x: 72,
          y: 12,
          comment: "Needs a rollback note before this ships.",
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

- [`agent-fleet`](#/docs/agent-fleet) — Agent fleet
- [`agent-findings`](#/docs/agent-findings) — Agent findings
