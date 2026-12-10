# Tool Output View

A plain, scrolling body for raw tool output: text or JSON in the dotmatrix data face, a character count in the header, and a rose ring for errors. Long lines wrap instead of overflowing, so it stays usable at 390px.

## Installation

```bash
npx shadcn@latest add @kumi/tool-output-view
```

## Usage

```tsx
import { ToolOutputView } from "@kumi/ui/tool-output-view"

<ToolOutputView output={resultText} tone="error" />
```

## When to use

- Use it in agent transcripts, run consoles, and telemetry panels where the state must read at a glance.
- Do not use it for generic app chrome (navigation, forms) — it speaks in tool/run telemetry.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `output` | `string` | `—` | Raw output text from the tool |
| `title` | `string` | `"Output"` | Header title |
| `tone` | `"default" \| "success" \| "error" \| "muted"` | `"default"` | Body tint; errors read rose |
| `hideHeader` | `boolean` | `false` | Hide the title row when a parent already labels the output |
| `maxHeightRem` | `number` | `16` | Max height of the scrolling body, in rem |
| `emptyLabel` | `string` | `"No output recorded."` | Message when `output` is empty |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain embedding inside another surface |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density only; semantics are identical at every size |
| `className` | `string` | — | Merged after the component classes |

## Variants

- `variant="plain"` drops the card border/background/padding so the component can sit inside another panel.
- `size` adjusts density and padding only.

## Accessibility

Output is rendered as text inside a `<pre>`, so it is readable (and selectable) by assistive tech exactly as sighted users see it. Tone is never the only signal: errors should also carry their message text. The body scrolls internally (`overflow: auto`) rather than growing the page. No motion plays here except a snappy colour transition, disabled under reduced motion.

## Motion

The character count rolls with a 240ms eased tween on change, and a new output swaps in with the same item-in tween (keyed by the text, once per change). The body scrolls with `overscroll-contain` and its tone/ring transition over 200ms. `prefers-reduced-motion` collapses both tweens to the end state; nothing loops.

## Do / Don't

- Do keep numeric telemetry in `font-dotmatrix` and body copy in `font-normal`; never use bold.
- Do restate state in text — colour and icons are decorative support, never the only signal.
- Don't nest one card inside another card; use `variant="plain"` for embedded instances.
