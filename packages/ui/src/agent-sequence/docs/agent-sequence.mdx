# Agent sequence

Sequence diagram of calls, replies and retry loops between run participants. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-sequence
```

## Usage

```tsx
import { AgentSequence } from "@kumi/ui/agent-sequence"

export default function AgentSequenceDemo() {
  return (
    <AgentSequence
      title="Run #A013F — handoffs"
      participants={[
        { id: "orchestrator", label: "Orchestrator" },
        { id: "researcher", label: "Researcher" },
        { id: "coder", label: "Coder" },
        { id: "reviewer", label: "Reviewer" },
      ]}
      messages={[
        { from: "orchestrator", to: "researcher", label: "dispatch · retrieve relay contracts", type: "call" },
        { from: "researcher", to: "orchestrator", label: "128 chunks · 3 files", type: "reply" },
        { from: "orchestrator", to: "coder", label: "implement heartbeat fix", type: "call" },
        { from: "coder", to: "orchestrator", label: "test suite · 2 failing", type: "retry" },
        { from: "coder", to: "orchestrator", label: "retry · bun test relay", type: "retry" },
        { from: "coder", to: "orchestrator", label: "214 passing", type: "reply" },
        { from: "orchestrator", to: "reviewer", label: "review diff · PR #412", type: "call" },
        { from: "reviewer", to: "orchestrator", label: "approved · 1 nit", type: "reply" },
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

- Message hops stage in once on mount (`s02-list-in`, ≤300ms); the selected hop's line weight and chip fill tween in 200ms `--ease-snappy` while unreached hops dim during playback.
- Participant boxes cross-fade their fill as the active hop moves between actors.
- `prefers-reduced-motion` collapses every entrance and transition to the final frame; hop selection still works without motion.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`agent-state-machine`](#/docs/agent-state-machine) — Agent state machine
- [`agent-trail`](#/docs/agent-trail) — Agent trail
