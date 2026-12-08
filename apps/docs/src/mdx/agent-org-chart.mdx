# Agent org chart

People and agents in one reporting tree, with an escalation route. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-org-chart
```

## Usage

```tsx
import { AgentOrgChart } from "@kumi/ui/agent-org-chart"

export default function AgentOrgChartDemo() {
  return (
    <AgentOrgChart
      nodes={[
        { id: "maya", name: "Maya Chen", kind: "person" },
        { id: "atlas", name: "Atlas", kind: "agent", reportsTo: "maya" },
        { id: "scout", name: "Scout", kind: "agent", reportsTo: "atlas" },
        { id: "relay", name: "Relay", kind: "agent", reportsTo: "atlas" },
        { id: "priya", name: "Priya Nair", kind: "person", reportsTo: "atlas" },
      ]}
      escalation={{
        from: "relay",
        to: "maya",
        reason: "Broke the heartbeat test twice in one run",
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

- [`agent-queue`](#/docs/agent-queue) — Agent queue
- [`agent-recap`](#/docs/agent-recap) — Agent recap
