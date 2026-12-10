# Cost Breakdown

Where the money went: one row per model or tool with its spend, a bar proportional to the largest row, its share of the total, and calls/tokens subline — finishing with a summed total. Rows render in the order given, so sorting is the caller's choice.

## Installation

```bash
npx shadcn@latest add @kumi/cost-breakdown
```

## Usage

```tsx
import { CostBreakdown } from "@kumi/ui/cost-breakdown"

<CostBreakdown items={[{ label: "reasoning", cost: 3.84, calls: 412 }, { label: "chat", cost: 0.92, calls: 618 }]} />
```

## When to use

- Use it in agent transcripts, run consoles, and telemetry panels where the state must read at a glance.
- Do not use it for generic app chrome (navigation, forms) — it speaks in tool/run telemetry.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `"Cost breakdown"` | Panel heading |
| `items` | `CostBreakdownItem[]` | `—` | Rows with `label`, `cost`, optional `calls`/`tokens`/`tone` |
| `formatValue` | `(value: number) => string` | `USD, 2 decimals` | Money formatter |
| `emptyLabel` | `string` | `"No cost recorded yet."` | Message when `items` is empty |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain embedding inside another surface |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density only; semantics are identical at every size |
| `className` | `string` | — | Merged after the component classes |

## Variants

- `variant="plain"` drops the card border/background/padding so the component can sit inside another panel.
- `size` adjusts density and padding only.

## Accessibility

Each row bar exposes `role="progressbar"` with the row's share percent and a human-readable `aria-valuetext` (rolled-up counts are included in listening/target contexts) naming the row, its cost, and its share. Bar colours are decorative rotation through telemetry hues and never the only signal — cost and share are always in text. Widths tween with the smooth ease and stop under `prefers-reduced-motion`.

## Motion

Bars grow from zero on mount with a 40ms-per-row stagger (capped at 240ms); width and colour changes use eased tweens (`--ease-smooth` / `--ease-snappy`) and collapse under `prefers-reduced-motion`. The example flips the cost ordering every 2.6s, pauses on hover/focus, hands over on the first sort, and never loops under reduced motion. No spring physics.

## Do / Don't

- Do keep numeric telemetry in `font-dotmatrix` and body copy in `font-normal`; never use bold.
- Do restate state in text — colour and icons are decorative support, never the only signal.
- Don't nest one card inside another card; use `variant="plain"` for embedded instances.
