# Agent router

A request routed across agent candidates with confidence scores — and a sent-to-a-person fallback when confidence runs low. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-router
```

## Usage

```tsx
import { AgentRouter } from "@kumi/ui/agent-router"

export default function AgentRouterDemo() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <AgentRouter
        request="Investigate the RELAY-0420 latency spike and patch the retry storm in checkout."
        agents={[
          { name: "Orchestrator", role: "Plans and delegates", confidence: 0.42 },
          { name: "Researcher", role: "Reads traces and the runbook", confidence: 0.88, chosen: true },
          { name: "Coder", role: "Writes the patch", confidence: 0.76 },
          { name: "Reviewer", role: "Checks the diff", confidence: 0.35 },
        ]}
      />
      <AgentRouter
        title="Low-confidence route"
        request="Refund the duplicate charge on invoice INV-88 from run #A013F?"
        agents={[
          { name: "Researcher", role: "Reads traces and the runbook", confidence: 0.38 },
          { name: "Coder", role: "Writes the patch", confidence: 0.29 },
          { name: "Reviewer", role: "Checks the diff", confidence: 0.31 },
        ]}
      />
    </div>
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

- [`agent-workbench`](#/docs/agent-workbench) — Agent workbench
- [`agent-ledger`](#/docs/agent-ledger) — Agent ledger
