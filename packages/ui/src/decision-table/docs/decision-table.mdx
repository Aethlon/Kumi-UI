# Decision table

DMN-style rules over named inputs with the matched rule highlighted. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/decision-table
```

## Usage

```tsx
import { DecisionTable } from "@kumi/ui/decision-table"

export default function DecisionTableDemo() {
  return (
    <DecisionTable
      matchedIndex={2}
      inputs={[{ name: "Plan" }, { name: "Runs / mo" }, { name: "Seats" }]}
      rules={[
        { values: ["starter", "< 100", "1–3"], output: "Shared pool, standard queue" },
        { values: ["growth", "100–1k", "4–20"], output: "Priority queue, 99.9% uptime" },
        { values: ["growth", "> 1k", "21+"], output: "Dedicated runners, review call" },
        { values: ["enterprise", "any", "any"], output: "Custom limits, SSO, audit log" },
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
- Rows stagger in once on mount, and the matched rule's background and brand edge tween as the match moves.
- Transitions are eased tweens only — never spring physics.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`decision-loop`](#/docs/decision-loop) — Decision loop
- [`agent-flame-graph`](#/docs/agent-flame-graph) — Agent flame graph
