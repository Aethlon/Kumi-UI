# Tool call card

Expandable tool invocation cards with group counter and copy. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/tool-call-card
```

## Usage

```tsx
import { ToolCallCard } from "@/components/ui/tool-call-card"

export default function ToolCallCardDemo() {
  return (
    <ToolCallCard
      calls={[
        {
          id: "tc1",
          name: "git.diff",
          status: "complete",
          duration: "140ms",
          summary: "3 files changed",
          args: '{ "base": "main", "stat": true }',
          result: "packages/tokens/dark.css | 12 ++--",
        },
        {
          id: "tc2",
          name: "vitest.run",
          status: "error",
          duration: "1.9s",
          summary: "1 suite timed out",
          args: '{ "filter": "agent-inbox" }',
          result: "Error: Worker connection closed after 1900ms",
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
- Transitions are eased tweens only — never spring physics.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`agent-activity-log`](#/docs/agent-activity-log) — Agent activity log
- [`agent-activity-stream`](#/docs/agent-activity-stream) — Agent activity stream
