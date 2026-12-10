import { ToolCall } from "@kumi/ui/tool-call"

# ToolCall

ToolCall is one collapsed row in an agent transcript: a single tool invocation with its status glyph, tool name, optional duration, and an expandable body holding the arguments and result. It is the unit that makes an agent run legible step by step instead of one opaque blob of activity.

Use it inside a conversation or activity stream, stacking one ToolCall per invocation. The collapsed row is scannable at a glance; curious readers expand the row to audit exactly what was sent to the tool and what came back.

## Installation

```bash
npx shadcn@latest add @kumi/tool-call
```

## Usage

```tsx
import { ToolCall } from "@kumi/ui/tool-call"

<ToolCall
  name="fetch_telemetry"
  status="complete"
  duration="0.4s"
  defaultOpen
  args={`{
  "relay": "RELAY-0420",
  "window": "15m"
}`}
  result={`{
  "uptime": "99.2%",
  "throttle": 62
}`}
/>
<ToolCall name="vector_search" status="running" duration="1.2s" />
```

<div className="mt-6 grid max-w-md gap-2">
  <ToolCall name="fetch_telemetry" status="complete" duration="0.4s" defaultOpen args="relay: RELAY-0420 · window: 15m" result="uptime: 99.2% · throttle: 62" />
  <ToolCall name="vector_search" status="running" duration="1.2s" />
  <ToolCall name="deploy_relay" status="error" duration="0.8s" args="relay: RELAY-0420 · env: production" result="heartbeat missed on RELAY-B77C" />
</div>

## API

- `name` — required. The tool name, rendered in the data face, for example `fetch_telemetry`.
- `status` — one of `running`, `complete`, `error`, or `pending`. Defaults to `complete`. Drives the status glyph and the uppercase status label.
- `duration` — optional elapsed time such as `120ms` or `1.2s`, shown next to the name in muted data type.
- `args` — optional arguments payload. Renders in a labelled Arguments block when provided.
- `result` — optional result payload. Renders in a labelled Result block, tinted rose when the status is `error`.
- `defaultOpen` — starts the row expanded. Defaults to `false`; the row is uncontrolled after that.
- `className` — additional classes merged onto the root element.
- `ToolCallStatus` — the exported status union type, for typing status coming from your run state.

## Accessibility

The row is built on the Collapsible primitive, so the trigger is a real button with expanded state exposed to assistive tech and a visible focus ring. Status is never carried by icon or colour alone: the word `running`, `complete`, `error`, or `pending` is always rendered as text on the right of the row. The chevron and status glyphs are decorative. Keep tool names and durations in the data face so screen-reader and sighted scanning land on the same tokens.

## Motion

The body reveals with a `grid-template-rows` 0fr → 1fr tween plus opacity over the layout duration (`--ease-smooth`), driven by the open state, and the content items stagger in as it opens. The chevron rotates a half turn over 300ms, the trigger answers hover/press with a 200ms snappy background shift, and the status word rolls on change. A running call shows the Spinner, a completed call pops its check in once. Everything collapses to the end state under `prefers-reduced-motion`; nothing bounces.

## When to use

- One row per tool invocation inside an agent transcript or activity stream.
- Runs where users audit arguments and results, or debug a failing step in place.
- Mixed-state sequences, so running, complete, and error calls read differently at a glance.

## When not to use

- The agent's prose answer — use a message bubble or AiAnswer for streamed text.
- Whole-agent status in a roster — use AgentCard, which summarises the agent rather than one step.
- Clickable actions — ToolCall only expands; it is not a button that runs anything.
