# Agent Fleet Item

Fleet row with sigil, host/version/uptime meta, load meter and status pill. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-fleet-item
```

## Usage

```tsx
import { AgentFleetItem, type AgentFleetItemData } from "@/components/ui/agent-fleet-item"

export default function AgentFleetItemDemo() {
  const [selected, setSelected] = React.useState("Researcher")

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <ul className="grid gap-1" aria-label="Agent fleet">
        {FLEET.map((agent) => (
          <AgentFleetItem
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

- The load meter fills from zero to its value; the row arrow reveals on hover and keyboard focus, and rows press to 0.99.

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

- [`agent-gallery-grid`](#/docs/agent-gallery-grid) — Agent Gallery Grid
- [`agent-grid`](#/docs/agent-grid) — Agent Grid
