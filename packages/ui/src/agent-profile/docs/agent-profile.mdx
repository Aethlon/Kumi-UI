# Agent Profile

Header card with agent identity, status, dotmatrix id and telemetry meta. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-profile
```

## Usage

```tsx
import { AgentProfile } from "@/components/ui/agent-profile"

export default function AgentProfileDemo() {
  const [last, setLast] = React.useState("none")

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <AgentProfile
        name="Researcher"
        role="Web research"
        idLabel="#A013F"
        description="Reads sources, cites claims and hands drafts back for review."
        status="running"
        meta={[
          { label: "Model", value: "spark-4" },
          { label: "Steps", value: "12 / 40" },
          { label: "Tool calls", value: "38" },
          { label: "Spend", value: "$0.42" },
        ]}
        actions={<AgentMenu agentName="Researcher" status="running" iconOnly onSelect={(id) => setLast(id)} />}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST ACTION / {last.toUpperCase()}
      </p>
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

- The card enters with a single `s02-pop-in` (eased overshoot bezier, never spring physics) and collapses instantly under `prefers-reduced-motion` via `motion-reduce:animate-none`.
- A status change re-keys the pill and replays that pop; the pill's breathing dot is the only continuous motion and stops when the state settles.
- Header wrapping is motion-free: actions wrap below the identity at narrow widths instead of overflowing.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`agent-roster-item`](#/docs/agent-roster-item) — Agent Roster Item
- [`agent-row`](#/docs/agent-row) — Agent Row
