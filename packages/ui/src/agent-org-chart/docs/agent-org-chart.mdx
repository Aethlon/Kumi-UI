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

- Nodes reveal once on mount with `s02-pop-in`, delayed 45ms per depth level and capped at 280ms so the whole tree settles inside 300ms. Nothing loops.
- Node cards tween border/background on hover/focus/selection and press with `active:scale-[0.98]`; connectors tween their hue when an escalation route goes hot.
- The escalation banner pops in with the same eased tween.
- `prefers-reduced-motion` collapses every tween to its end state (`motion-reduce:animate-none` / `motion-reduce:transition-none`), and the tree still renders fully.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`agent-queue`](#/docs/agent-queue) — Agent queue
- [`agent-recap`](#/docs/agent-recap) — Agent recap
