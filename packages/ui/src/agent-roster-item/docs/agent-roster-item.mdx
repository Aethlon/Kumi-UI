# Agent Roster Item

Single roster row with agent mark, role, current task, model and status pill. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-roster-item
```

## Usage

```tsx
import { AgentRosterItem, type AgentRosterItemData } from "@/components/ui/agent-roster-item"

export default function AgentRosterItemDemo() {
  const [selected, setSelected] = React.useState("Researcher")

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <ul className="grid gap-1" aria-label="Agent roster">
        {AGENTS.map((agent) => (
          <AgentRosterItem
            key={agent.name}
            agent={agent}
            selected={selected === agent.name}
            onSelect={(next) => setSelected(next.name)}
          />
        ))}
      </ul>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED / {selected.toUpperCase()}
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

- Selection tweens the muted well, the status pill and the trailing arrow (200ms `--ease-snappy`); the arrow slides 2px into place instead of popping.
- Pressable rows dip to `scale(0.99)` on press and keep a 44px touch target on small screens.
- Running sigils carry the only continuous motion (a slow twinkle); everything else settles.
- `prefers-reduced-motion` collapses every transition to the instant end state, and the selected state still renders.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`agent-row`](#/docs/agent-row) — Agent Row
- [`agent-settings`](#/docs/agent-settings) — Agent Settings
