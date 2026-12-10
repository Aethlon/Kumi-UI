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

- Column headers tween their dot, label and active state over 200 ms with `--ease-snappy`; the header keeps a 44px target on touch and a visible press (`active:scale-[0.99]`).
- File and tool chips enter once with a short stagger (`s02-list-in`, ≤ 300 ms) and the output block pops in (`s02-pop-in`) when it appears; neither loops.
- Counts re-pop when they change, and the tool status dots tween through the shared status vocabulary.
- prefers-reduced-motion is honoured globally: entrances collapse to their end state, so the data is always visible.
- Transitions are eased tweens only — never spring physics.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`agent-ledger`](#/docs/agent-ledger) — Agent ledger
- [`agent-cursors`](#/docs/agent-cursors) — Agent cursors
