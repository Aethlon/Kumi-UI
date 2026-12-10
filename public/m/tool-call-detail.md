# Tool Call Detail

The expanded audit view of a single tool invocation. It composes the shipped ToolCall row (status glyph, name, duration, collapsible raw args/result) and adds structured argument rows, an id/tokens/cost meta strip, and a copy-summary action. Use it when operators need to inspect exactly what went in and what came back.

## Installation

```bash
npx shadcn@latest add @kumi/tool-call-detail
```

## Usage

```tsx
import { ToolCallDetail } from "@kumi/ui/tool-call-detail"

<ToolCallDetail name="fetch_telemetry" status="complete" duration="0.4s" toolCallId="call_9F2" tokens={1240} argsEntries={{ relay: "RELAY-0420" }} args="relay: RELAY-0420" result="uptime: 99.2%" />
```

## When to use

- Use it in agent transcripts, run consoles, and telemetry panels where the state must read at a glance.
- Do not use it for generic app chrome (navigation, forms) — it speaks in tool/run telemetry.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | `—` | Tool name, e.g. `fetch_telemetry` |
| `status` | `ToolCallStatus` | `"complete"` | Forwarded to the composed ToolCall row |
| `duration` | `string` | `—` | Elapsed label such as `0.4s` |
| `args / result` | `string` | `—` | Raw payloads shown inside the expanded ToolCall body |
| `argsEntries` | `Record<string, unknown>` | `—` | Structured arguments rendered as rows below the row |
| `toolCallId` | `string` | `—` | Invocation id in the meta strip, e.g. `call_9F2` |
| `tokens` | `number` | `—` | Token usage, shown compactly (1.2K) |
| `costLabel` | `string` | `—` | Pre-formatted cost, e.g. `$0.004` |
| `defaultOpen` | `boolean` | `true` | Start the composed ToolCall expanded |
| `onCopy` | `(text: string) => void` | `—` | Fired with the JSON summary after a copy attempt |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain embedding inside another surface |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density only; semantics are identical at every size |
| `className` | `string` | — | Merged after the component classes |

## Variants

- `variant="plain"` drops the card border/background/padding so the component can sit inside another panel.
- `size` adjusts density and padding only.

## Accessibility

The composed ToolCall row is a real collapsible button (expanded state exposed, visible focus ring, status always in words). The copy-summary button switches its accessible name to "Copied" for two seconds after a click; clipboard failures are swallowed so confirmation still reaches the operator. Expand/collapse animates height with the smooth ease and collapses under `prefers-reduced-motion`.

## Motion

The meta chips stagger in once on mount (`s02-list-in`). The copy icon pops between copy and check with a 300ms eased tween while the label swaps, and the composed ToolCall handles its own grid-row reveal and chevron rotation. Status colour changes tween over 200ms. Everything collapses to its end state under `prefers-reduced-motion`; nothing loops.

## Do / Don't

- Do keep numeric telemetry in `font-dotmatrix` and body copy in `font-normal`; never use bold.
- Do restate state in text — colour and icons are decorative support, never the only signal.
- Don't nest one card inside another card; use `variant="plain"` for embedded instances.
