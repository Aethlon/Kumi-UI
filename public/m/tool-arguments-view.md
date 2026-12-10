# Tool Arguments View

Renders a tool call's argument object as scannable key/value rows. Keys and values use the dotmatrix data face, object values are JSON-encoded and truncated, and rows past `maxRows` wait behind a Show-all toggle.

## Installation

```bash
npx shadcn@latest add @kumi/tool-arguments-view
```

## Usage

```tsx
import { ToolArgumentsView } from "@kumi/ui/tool-arguments-view"

<ToolArgumentsView args={{ relay: "RELAY-0420", window: "15m", limit: 250 }} />
```

## When to use

- Use it in agent transcripts, run consoles, and telemetry panels where the state must read at a glance.
- Do not use it for generic app chrome (navigation, forms) — it speaks in tool/run telemetry.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `args` | `Record<string, unknown>` | `—` | Arguments object, rendered in insertion order |
| `title` | `string` | `"Arguments"` | Section heading |
| `maxRows` | `number` | `4` | Rows shown before the expand toggle; `<= 0` shows all |
| `emptyLabel` | `string` | `"No arguments recorded."` | Message when `args` is empty |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain embedding inside another surface |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density only; semantics are identical at every size |
| `className` | `string` | — | Merged after the component classes |

## Variants

- `variant="plain"` drops the card border/background/padding so the component can sit inside another panel.
- `size` adjusts density and padding only.

## Accessibility

The expand toggle is a real button with `aria-expanded` and a visible focus ring; its label names how many rows are hidden. Rows are plain text (no interaction), so screen readers read the same key/value pairs sighted users see. The chevron rotation is decorative and collapses under `prefers-reduced-motion`.

## Motion

- Rows stage in on mount (`s02-list-in`) and the hidden rows are an inline reveal: `grid-template-rows` animates `0fr → 1fr` with opacity from the expanded state, so the section opens and closes instead of snapping.
- The expand toggle keeps a 44px touch target, presses with an opacity dip, and rotates its chevron over 200ms with `--ease-smooth`.
- The argument count rolls in on change (keyed 240ms tween); long argument lists scroll inside `max-h-64` with `overscroll-contain`.
- `prefers-reduced-motion` collapses every transition and animation to its final state.

## Do / Don't

- Do keep numeric telemetry in `font-dotmatrix` and body copy in `font-normal`; never use bold.
- Do restate state in text — colour and icons are decorative support, never the only signal.
- Don't nest one card inside another card; use `variant="plain"` for embedded instances.
