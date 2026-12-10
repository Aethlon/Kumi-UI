# Decision tree

Agent options as branches with consequences, risk and a choose action. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/decision-tree
```

## Usage

```tsx
import { DecisionTree } from "@kumi/ui/decision-tree"

export default function DecisionTreeDemo() {
  return (
    <DecisionTree
      root={{ label: "Checkout conversion dropped 4% this week — how should the agent respond?" }}
      branches={[
        {
          label: "Rollback the new checkout",
          consequence: "Restores the previous flow in minutes; loses the experiment data collected so far.",
          risk: "low",
          chosen: true,
        },
        {
          label: "Ship a patched variant",
          consequence: "Keeps the new flow with a fix for the payment step; needs a staged rollout.",
          risk: "medium",
        },
        {
          label: "Disable checkout entirely",
          consequence: "Stops revenue while the team investigates; safest for data integrity, worst for sales.",
          risk: "high",
        },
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
- Branches stagger in; choosing a path tweens the ring and opens the selection line with a grid-rows reveal.
- Transitions are eased tweens only — never spring physics.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`decision-table`](#/docs/decision-table) — Decision table
- [`decision-loop`](#/docs/decision-loop) — Decision loop
