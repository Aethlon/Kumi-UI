# Cost Panel

A spend summary for an agent run or period: the total in large dotmatrix numerals, calls/tokens/average-per-call stat cells, an optional trend badge, and a budget bar when a budget is supplied. Positive deltas read rose (spend up), negative deltas emerald (spend down), always with a signed percent in text.

## Installation

```bash
npx shadcn@latest add @kumi/cost-panel
```

## Usage

```tsx
import { CostPanel } from "@kumi/ui/cost-panel"

<CostPanel totalCost={5.2} calls={1240} tokens={1041600} budget={8} deltaPercent={-12} />
```

## When to use

- Use it in agent transcripts, run consoles, and telemetry panels where the state must read at a glance.
- Do not use it for generic app chrome (navigation, forms) — it speaks in tool/run telemetry.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `"Cost"` | Panel heading |
| `periodLabel` | `string` | `—` | Period shown next to the heading, e.g. `Last 7 days` |
| `totalCost` | `number` | `—` | Total spend for the period |
| `formatValue` | `(value: number) => string` | `USD, 2 decimals` | Money formatter |
| `calls` | `number` | `—` | Runs/calls behind the total |
| `tokens` | `number` | `—` | Tokens behind the total, shown compactly |
| `budget` | `number` | `—` | Spend budget; renders the budget bar when set |
| `deltaPercent` | `number` | `—` | Period-over-period change in percent |
| `footerNote` | `string` | `—` | Footnote under the stats, e.g. pricing basis |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain embedding inside another surface |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density only; semantics are identical at every size |
| `className` | `string` | — | Merged after the component classes |

## Variants

- `variant="plain"` drops the card border/background/padding so the component can sit inside another panel.
- `size` adjusts density and padding only.

## Accessibility

The budget bar exposes `role="progressbar"` with percent values and a human-readable `aria-valuetext` (rolled-up counts are included in listening/target contexts). The trend badge carries a signed percent and an icon in words-and-glyph form, never colour alone. Bar widths tween with the smooth ease and stop under `prefers-reduced-motion`; the total uses tabular dotmatrix numerals so digits do not jitter as values change.

## Motion

Width, colour, and height changes use eased tweens (`--ease-snappy` / `--ease-smooth`, 150–300ms) and collapse under `prefers-reduced-motion`. The total, trend badge and budget percent re-enter with a short eased pop when their value changes, the stat cells stagger in once on mount (≤300ms), and the budget fill tweens its width and tone. No spring physics, no looping animation.

## Do / Don't

- Do keep numeric telemetry in `font-dotmatrix` and body copy in `font-normal`; never use bold.
- Do restate state in text — colour and icons are decorative support, never the only signal.
- Don't nest one card inside another card; use `variant="plain"` for embedded instances.
