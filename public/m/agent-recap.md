# Agent recap

While-you-were-away recap: needs you, failed and done, each with an action. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-recap
```

## Usage

```tsx
import { AgentRecap } from "@kumi/ui/agent-recap"

export default function AgentRecapDemo() {
  return (
    <AgentRecap
      timeAway="2H 14M"
      activity={[3, 5, 4, 7, 6, 9, 8, 7, 10, 8, 6, 9]}
      needsYou={[
        {
          id: "deploy",
          label: "Approve production deploy of RELAY-0420",
          detail: "RELAY-0420 · 2 FILES",
        },
        {
          id: "purge",
          label: "Confirm purge of 90-day telemetry",
          detail: "RETENTION · 1.2 GB",
        },
      ]}
      failed={[
        {
          id: "checkout",
          label: "Checkout suite timed out at step 3",
          detail: "RUN #4821 · 1 RETRY LEFT",
        },
        {
          id: "index",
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

- [`agent-steering`](#/docs/agent-steering) — Agent steering
- [`agent-tree`](#/docs/agent-tree) — Agent tree
