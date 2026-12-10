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

- `calls` — required. One item per invocation: `id`, `name`, `status` (`running` | `complete` | `error`), `duration`, and optional `summary`, `args`, `result`.
- `title` — group heading, defaults to `"Tool invocations"`.
- `onRetry` — `(id: string) => void`. Shows a Retry action on error rows.
- `className` — string merged onto the root section.

## Accessibility

- Each call row is a real disclosure button with `aria-expanded`; the revealed body is `inert` while closed.
- Status is written in text and paired with its glyph; errors keep their message visible.
- Copy and Retry are labelled buttons with a visible focus ring; the copy confirmation is announced politely.

## Motion

- Rows stagger in once on mount (`s02-list-in`, ≤ 290ms) and never loop.
- Expanding a row tweens `grid-template-rows` 0fr → 1fr plus opacity with `--ease-smooth`; the caret rotates 180°.
- Row triggers answer hover and press with a 200ms snappy background shift; copy/status glyphs pop once when they change.
- `prefers-reduced-motion` collapses every tween to its end state.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`agent-activity-log`](#/docs/agent-activity-log) — Agent activity log
- [`agent-activity-stream`](#/docs/agent-activity-stream) — Agent activity stream
