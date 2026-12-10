# Agent activity stream

Real-time execution events on a quiet rail. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-activity-stream
```

## Usage

```tsx
import { AgentActivityStream } from "@kumi/ui/agent-activity-stream"

export default function AgentActivityStreamDemo() {
  return (
    <AgentActivityStream
      events={[
        { time: "08:41:32", label: "Dispatch — playbook PB-09 compiled", actor: "ORCHESTRATOR" },
        { time: "08:41:40", label: "Vector search — 128 chunks retrieved", actor: "EXPLORER", live: true },
        { time: "08:41:43", label: "fetch_telemetry on RELAY-0420", actor: "BUILDER" },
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

- Events cascade in with a capped stagger (≤ 300ms total) so even a long stream settles quickly.
- The live indicator is the only continuous motion: it breathes, and on phones it switches to a calm, slower breath instead of flickering.
- Status dots tween their border, fill and halo over 200ms when an event goes live.
- prefers-reduced-motion is honoured globally (and via `useReducedMotion`), so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`human-input-request`](#/docs/human-input-request) — Human input request
- [`tool-result-card`](#/docs/tool-result-card) — Tool result card
