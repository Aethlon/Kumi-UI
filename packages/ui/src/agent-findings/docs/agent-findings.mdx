# Agent findings

Swarm progress beside a findings feed that slides in as agents report. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-findings
```

## Usage

```tsx
import { AgentFindings } from "@kumi/ui/agent-findings"

export default function AgentFindingsDemo() {
  return (
    <AgentFindings
      title="Run #A013F · RELAY-0420"
      agents={[
        { agent: "Researcher", progress: 1, status: "complete" },
        { agent: "Coder", progress: 0.64, status: "running" },
        { agent: "Reviewer", progress: 0.12, status: "running" },
        { agent: "Orchestrator", progress: 0.85, status: "running" },
      ]}
      findings={[
        {
          id: "f1",
          agent: "Researcher",
          severity: "crit",
          text: "Retry loop in checkout/retry.ts has no backoff cap — this is the RELAY-0420 storm.",
          time: "08:41:52",
        },
        {
          id: "f2",
          agent: "Coder",
          severity: "warn",
          text: "Patch caps backoff at 2s with jitter; legacy retry path still reachable from flags.",
          time: "08:44:17",
        },
    // …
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

- Swarm meters fill from zero on mount; severity chips carry rose/amber/sky indicators; dismissed findings play their exit tween before unmounting.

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

- [`run-history`](#/docs/run-history) — Run history
- [`plan-viewer`](#/docs/plan-viewer) — Plan viewer
