# Tool Result Detail

The audit view of one tool result: a status badge, the duration, a copy button, and the output body composed from ToolOutputView. Errors tint the body rose while the status word `error` stays visible in text.

## Installation

```bash
npx shadcn@latest add @kumi/tool-result-detail
```

## Usage

```tsx
import { ToolResultDetail } from "@kumi/ui/tool-result-detail"

<ToolResultDetail output={resultText} status="complete" duration="0.4s" />
```

## When to use

- Use it in agent transcripts, run consoles, and telemetry panels where the state must read at a glance.
- Do not use it for generic app chrome (navigation, forms) — it speaks in tool/run telemetry.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `output` | `string` | `—` | Raw result text |
| `title` | `string` | `"Result"` | Panel heading |
| `status` | `"complete" \| "error" \| "running" \| "pending"` | `"complete"` | Badge text and output tone |
| `duration` | `string` | `—` | Elapsed label such as `0.4s` |
| `copyable` | `boolean` | `true` | Show the copy button |
| `onCopy` | `(text: string) => void` | `—` | Fired after a copy attempt |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain embedding inside another surface |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density only; semantics are identical at every size |
| `className` | `string` | — | Merged after the component classes |

## Variants

- `variant="plain"` drops the card border/background/padding so the component can sit inside another panel.
- `size` adjusts density and padding only.

## Accessibility

The copy control is a real button; its accessible name switches from "Copy result" to "Copied" for two seconds after a click (and matches the visible label). Clipboard failures (permissions, insecure context) are swallowed so the confirmation still reaches the operator, and `onCopy` always fires. Status is carried by the badge word, not colour alone.

## Motion

The status badge and duration roll with a 240ms eased tween on change, the copy icon pops between copy and check, and the composed output swaps with its own item-in tween. The output body scrolls with `overscroll-contain`. Everything collapses to its end state under `prefers-reduced-motion`; nothing loops.

## Do / Don't

- Do keep numeric telemetry in `font-dotmatrix` and body copy in `font-normal`; never use bold.
- Do restate state in text — colour and icons are decorative support, never the only signal.
- Don't nest one card inside another card; use `variant="plain"` for embedded instances.
