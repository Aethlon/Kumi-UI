# Agent workbench

One agent at work: requester, agent and Given / Tools / Output columns. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-workbench
```

## Usage

```tsx
import { AgentWorkbench } from "@kumi/ui/agent-workbench"

export default function AgentWorkbenchDemo() {
  return (
    <AgentWorkbench
      requester={{ name: "Maya Chen", detail: "RUN #A013F · RELAY-0420" }}
      agent={{ name: "Coder", role: "Implementation" }}
      files={["checkout/retry.ts", "runbook-0420.md", "telemetry/export.csv"]}
      tools={[
        { name: "search_code", status: "done" },
        { name: "edit_file", status: "running" },
        { name: "run_tests", status: "idle" },
      ]}
      activeStep="tools"
      output={{
        title: "Patch ready for review",
        body: "Caps retry backoff at 2s with jitter and stops the checkout retry storm behind RELAY-0420.",
        meta: "2 FILES · RUN #A013F",
      }}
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

- [`agent-ledger`](#/docs/agent-ledger) — Agent ledger
- [`agent-cursors`](#/docs/agent-cursors) — Agent cursors
