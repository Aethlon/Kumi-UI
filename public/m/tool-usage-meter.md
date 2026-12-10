# Tool Usage Meter

Counts tool calls against a run allowance. The bar is brand normally, amber at the warning threshold, and rose past the limit; the footer always restates the state in dotmatrix text (percent used, calls left, or over by).

## Installation

```bash
npx shadcn@latest add @kumi/tool-usage-meter
```

## Usage

```tsx
import { ToolUsageMeter } from "@kumi/ui/tool-usage-meter"

<ToolUsageMeter used={18} limit={25} />
```

## When to use

- Use it in agent transcripts, run consoles, and telemetry panels where the state must read at a glance.
- Do not use it for generic app chrome (navigation, forms) — it speaks in tool/run telemetry.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"Tool calls"` | Row title |
| `used` | `number` | `—` | Calls made so far this run |
| `limit` | `number` | `—` | Call allowance (meter maximum) |
| `warningAt` | `number` | `80` | Percent where the bar turns amber and the tick sits |
| `formatValue` | `(value: number) => string` | `locale numbers` | Count formatter |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain embedding inside another surface |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density only; semantics are identical at every size |
| `className` | `string` | — | Merged after the component classes |

## Variants

- `variant="plain"` drops the card border/background/padding so the component can sit inside another panel.
- `size` adjusts density and padding only.

## Accessibility

Exposes `role="meter"` with `aria-valuemin/max/now`, `aria-label`, and a human-readable `aria-valuetext` (rolled-up counts are included in listening/target contexts). The threshold tick is decorative (`aria-hidden`); its meaning is carried by the footer text. Width transitions use an eased tween and collapse under `prefers-reduced-motion`.

## Motion

The fill and threshold tick tween their width/position over 500ms with `--ease-smooth` whenever `used` changes, and fade in once on mount with a short stagger. Changed counts re-mount their dotmatrix cells with a 240ms item-in tween, and the footer state (`… LEFT` → `Near limit` → `OVER BY`) swaps with the same tween. Everything collapses to its end state under `prefers-reduced-motion`; nothing loops.

## Do / Don't

- Do keep numeric telemetry in `font-dotmatrix` and body copy in `font-normal`; never use bold.
- Do restate state in text — colour and icons are decorative support, never the only signal.
- Don't nest one card inside another card; use `variant="plain"` for embedded instances.
