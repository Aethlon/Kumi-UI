# Agent overlap map

Collision map linking agents touching shared resources. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-overlap-map
```

## Usage

```tsx
import { AgentOverlapMap } from "@/components/ui/agent-overlap-map"

export default function AgentOverlapMapDemo() {
  return (
    <AgentOverlapMap
      conflicts={[
        {
          id: "c1",
          resource: "checkout/retry.ts",
          agents: ["Patcher", "Refactor"],
          urgency: "critical",
          summary: "Both branches rewrite backoff cap in lines 40–68.",
        },
        {
          id: "c2",
          resource: "packages/tokens/index.css",
          agents: ["DesignSys", "Docs"],
          urgency: "high",
          summary: "Concurrent updates to root radius variable.",
        },
        {
          id: "c3",
          resource: "README.md",
          agents: ["Docs", "Release"],
          urgency: "low",
          summary: "Changelog bump overlaps install table.",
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

- Conflict rows stagger in once with `s02-list-in`; rows tween their background on selection and press with `active:scale-[0.995]`, never hover-only.
- Agent chips pop (`s02-check-pop`) when the active conflict starts contending them.
- The arbitrate footer is an inline reveal: `grid-template-rows: 0fr → 1fr` plus opacity, driven by open state, kept mounted for the exit tween and made `inert`/`aria-hidden` when closed.
- `prefers-reduced-motion` collapses every tween to its end state.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`agent-plan`](#/docs/agent-plan) — Agent plan
- [`agent-time-split`](#/docs/agent-time-split) — Agent time split
