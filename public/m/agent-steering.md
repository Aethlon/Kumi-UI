# Agent steering

Queue a note for a running agent or interrupt it now; applied notes join the plan. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-steering
```

## Usage

```tsx
import { AgentSteering } from "@kumi/ui/agent-steering"

export default function AgentSteeringDemo() {
  return (
    <AgentSteering
      notes={[
        {
          id: "n1",
          text: "Prefer the small patch over a rewrite",
          state: "queued",
        },
        {
          id: "n2",
          text: "Skip the telemetry purge until Priya confirms",
          state: "queued",
        },
        {
          id: "n3",
          text: "Ship behind the beta flag",
          state: "applied",
        },
      ]}
      planSteps={[
        "Read relay.ts contract",
        "Draft heartbeat patch",
        "Ship behind the beta flag",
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

- Notes and plan steps stagger in (`s02-list-in`, ≤300ms) as they are queued or applied; the queued counter and the state badge re-key with a 180ms fade.
- Apply buttons keep a 44px touch target on small screens and rows tween their background in 200ms `--ease-snappy`.
- `prefers-reduced-motion` collapses every stagger and fade to the end state.

## Color

- Note state badges carry the hue and the word: amber for `queued`, emerald for `applied`. The note text itself stays foreground.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`agent-tree`](#/docs/agent-tree) — Agent tree
- [`agent-checkpoints`](#/docs/agent-checkpoints) — Agent checkpoints
