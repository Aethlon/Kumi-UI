# Tool Budget Bar

Budget consumption for tool spend (calls, tokens, or any unit) against a limit. The threshold tick marks where the bar turns amber; the footer restates the state in words — within budget, near limit, or over by a named amount.

## Installation

```bash
npx shadcn@latest add @kumi/tool-budget-bar
```

## Usage

```tsx
import { ToolBudgetBar } from "@kumi/ui/tool-budget-bar"

<ToolBudgetBar used={6400} limit={10000} unitLabel="tokens" />
```

## When to use

- Use it in agent transcripts, run consoles, and telemetry panels where the state must read at a glance.
- Do not use it for generic app chrome (navigation, forms) — it speaks in tool/run telemetry.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"Tool budget"` | Bar title |
| `used` | `number` | `—` | Budget consumed so far, same unit as `limit` |
| `limit` | `number` | `—` | Total budget (meter maximum) |
| `warningAt` | `number` | `75` | Percent where the bar turns amber and the tick sits |
| `unitLabel` | `string` | `—` | Unit word for the over-budget footer, e.g. `calls` |
| `formatValue` | `(value: number) => string` | `compact (1.2K)` | Amount formatter |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain embedding inside another surface |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density only; semantics are identical at every size |
| `className` | `string` | — | Merged after the component classes |

## Variants

- `variant="plain"` drops the card border/background/padding so the component can sit inside another panel.
- `size` adjusts density and padding only.

## Accessibility

Exposes `role="meter"` with `aria-valuemin/max/now`, `aria-label`, and a human-readable `aria-valuetext` (rolled-up counts are included in listening/target contexts). The threshold tick and its caption are decorative support; the status line (`WITHIN BUDGET`, `Near limit`, `OVER BY`) carries the meaning in text. Width transitions are eased and collapse under `prefers-reduced-motion`.

## Motion

The fill and threshold tick tween their width/position over 500ms with `--ease-smooth` whenever `used` changes, and the fill/tick fade in once on mount with a short stagger. Changing values re-mount their dotmatrix cells with a 240ms eased item-in tween, and the footer status line swaps tone (`WITHIN BUDGET` → `Near limit` → `OVER BY`) with the same tween. Every animation collapses to its end state under `prefers-reduced-motion`; nothing loops.

## Do / Don't

- Do keep numeric telemetry in `font-dotmatrix` and body copy in `font-normal`; never use bold.
- Do restate state in text — colour and icons are decorative support, never the only signal.
- Don't nest one card inside another card; use `variant="plain"` for embedded instances.
