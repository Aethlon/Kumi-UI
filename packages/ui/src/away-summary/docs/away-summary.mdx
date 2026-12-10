# Away summary

Catch-up digest of items needing review or completed while away. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/away-summary
```

## Usage

```tsx
import { AwaySummary } from "@/components/ui/away-summary"

export default function AwaySummaryDemo() {
  return (
    <AwaySummary
      durationAway="1h 42m"
      items={[
        { id: "a1", category: "needs", title: "Approve canary rollback on eu-west", actionLabel: "Review" },
        { id: "a2", category: "failed", title: "Worker-4 trace upload timed out", actionLabel: "Retry" },
        { id: "a3", category: "done", title: "Merged PR #412 backoff fix", actionLabel: "View diff" },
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

- New updates arrive with a staggered list entrance (`s02-list-in`); a handled row dims over 200 ms and its check pops (`s02-check-pop`).
- Category dots carry amber (needs you), rose (failed) and emerald (completed); the category word is always printed beside them.
- Filter tabs tween background and color with `--ease-snappy`, keep 44px touch targets and re-enter the list when the filter changes.
- prefers-reduced-motion is honoured globally, so entrances collapse to their end state.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`case-model`](#/docs/case-model) — Case model
- [`conflict-radar`](#/docs/conflict-radar) — Conflict radar
