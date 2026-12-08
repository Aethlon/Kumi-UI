# Petri net

Places and transitions with tokens — fire an enabled transition to move a token through the net. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/petri-net
```

## Usage

```tsx
import { PetriNet } from "@kumi/ui/petri-net"

export default function PetriNetDemo() {
  return (
    <PetriNet
      places={[
        { id: "requested", label: "Refresh requested", tokens: 2 },
        { id: "refreshing", label: "Refreshing token", tokens: 0 },
        { id: "stored", label: "Session stored", tokens: 1 },
        { id: "expired", label: "Session expired", tokens: 0 },
      ]}
      transitions={[
        { id: "start", label: "Start refresh", inputs: ["requested"], outputs: ["refreshing"] },
        { id: "store", label: "Store session", inputs: ["refreshing"], outputs: ["stored"] },
        { id: "expire", label: "Expire session", inputs: ["stored"], outputs: ["expired"] },
        { id: "requeue", label: "Requeue refresh", inputs: ["expired"], outputs: ["requested"] },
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

- [`agent-card`](#/docs/agent-card) — Agent card
- [`tool-call`](#/docs/tool-call) — Tool call
