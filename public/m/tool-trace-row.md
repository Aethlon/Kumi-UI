# Tool Trace Row

A single step in an agent execution trace. The status dot is decorative support — the status word (`running`, `complete`, `error`, `pending`) is always rendered as text, and the row formats millisecond durations (`812ms`, `1.2s`) for you. Pass `onSelect` and the row becomes a real button with `aria-pressed` selection state.

## Installation

```bash
npx shadcn@latest add @kumi/tool-trace-row
```

## Usage

```tsx
import { ToolTraceRow } from "@kumi/ui/tool-trace-row"

<ToolTraceRow name="fetch_telemetry" status="running" durationMs={1240} startedAt="08:42:11" tokens={1240} onSelect={setSelected} />
```

## When to use

- Use it in agent transcripts, run consoles, and telemetry panels where the state must read at a glance.
- Do not use it for generic app chrome (navigation, forms) — it speaks in tool/run telemetry.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | `—` | Tool name, truncated with ellipsis when narrow |
| `status` | `"running" \| "complete" \| "error" \| "pending"` | `"complete"` | Status word and dot colour |
| `durationMs` | `number` | `—` | Elapsed milliseconds, formatted automatically |
| `durationLabel` | `string` | `—` | Pre-formatted duration; wins over `durationMs` |
| `startedAt` | `string` | `—` | Wall-clock start, e.g. `08:42:11` (hidden below `sm`) |
| `tokens` | `number` | `—` | Tokens for this step (hidden below 480px) |
| `selected` | `boolean` | `false` | Ring highlight for the inspected step |
| `onSelect` | `(name: string) => void` | `—` | Makes the row a button; fires with the tool name |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain embedding inside another surface |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density only; semantics are identical at every size |
| `className` | `string` | — | Merged after the component classes |

## Variants

- `variant="plain"` drops the card border/background/padding so the component can sit inside another panel.
- `size` adjusts density and padding only.

## Accessibility

Interactive rows are native `<button>` elements with an accessible name that includes the tool name, status word, and duration, plus `aria-pressed` for selection and a visible focus ring. Non-interactive rows render a plain `<div>` with no tabindex. The running dot pulses gently and stops under `prefers-reduced-motion`; start time and token cells hide at narrow widths instead of wrapping mid-token.

## Motion

Status changes tween the dot's colour over 200ms; the running dot breathes with the calm eased loop (`s02-breathe`) and parks under `prefers-reduced-motion`. Token and duration cells roll with a 240ms item-in tween when their value changes. Interactive rows shift their background on hover and press, the selected ring fades in, and the chevron nudges 2px on hover/focus. No spring physics, no bounce.

## Do / Don't

- Do keep numeric telemetry in `font-dotmatrix` and body copy in `font-normal`; never use bold.
- Do restate state in text — colour and icons are decorative support, never the only signal.
- Don't nest one card inside another card; use `variant="plain"` for embedded instances.
