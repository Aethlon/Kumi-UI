# Agent ledger

Everything the agent changed, with per-row undo and a change count. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-ledger
```

## Usage

```tsx
import { AgentLedger } from "@kumi/ui/agent-ledger"

export default function AgentLedgerDemo() {
  return (
    <AgentLedger
      title="Run #A013F · RELAY-0420"
      entries={[
        { id: "1", action: "Created", target: "checkout/retry-backoff.ts", time: "08:43:11" },
        { id: "2", action: "Edited", target: "checkout/retry.ts", time: "08:43:40" },
        { id: "3", action: "Edited", target: "runbook-0420.md", time: "08:44:02", undone: true },
        { id: "4", action: "Renamed", target: "telemetry/export.csv → export-0420.csv", time: "08:44:31" },
        { id: "5", action: "Deleted", target: "checkout/retry-legacy.ts", time: "08:45:05" },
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

- Entries re-stagger on filter change; undo/restore tweens the row opacity and swaps the emerald/amber indicator.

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

- [`agent-cursors`](#/docs/agent-cursors) — Agent cursors
- [`agent-fleet`](#/docs/agent-fleet) — Agent fleet
