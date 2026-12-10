# Tool result card

Structured tool output with copy and status. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/tool-result-card
```

## Usage

```tsx
import { ToolResultCard } from "@kumi/ui/tool-result-card"

export default function ToolResultCardDemo() {
  return (
    <ToolResultCard
      title="fetch_telemetry"
      duration="0.4s"
      output={'{\n  "relay": "RELAY-0420",\n  "uptime": "99.2%",\n  "throttle": 62,\n  "frames": 128\n}'}
    />
  )
}
```

## API

- `title` — header title, defaults to `"Result"`.
- `status` — `"success" | "error"`, defaults to `"success"`. Drives the status pill and the error treatment.
- `output` — required raw result text, rendered in the scrolling dotmatrix body.
- `duration` — optional elapsed label shown under the title.
- `className` — merged onto the root surface.

## Accessibility

- Status is written in the pill text (`success` / `error`), never colour alone; errors also tint the body and add an inset bar.
- Copy is a labelled button that confirms with "Copied" and pops its icon; failures are swallowed so the confirmation still reaches the operator.
- The output body scrolls internally with `overscroll-contain` instead of growing the page.

## Motion

- The header and body stagger in once on mount (`s02-list-in`).
- The copy icon pops between copy and check with a 300ms eased tween.
- Status colour, pill tone and the error inset bar transition over 200ms.
- `prefers-reduced-motion` collapses every tween to its end state; nothing loops.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`execution-summary`](#/docs/execution-summary) — Execution summary
- [`agent-roster`](#/docs/agent-roster) — Agent roster
