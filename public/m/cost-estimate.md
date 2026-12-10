# Cost estimate

Tokens × rate cost readout with an optional budget line. Feed it `text` (estimated with the same ~4 chars/token heuristic as `token-count`) or an exact `tokens` count.

## Installation

```bash
npx shadcn@latest add @kumi/cost-estimate
```

## Usage

```tsx
import { CostEstimate } from "@kumi/ui/cost-estimate"

export function Demo() {
  return <CostEstimate text="Draft the launch note…" ratePer1K={0.003} budget={0.05} />
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | — | Estimated when `tokens` is absent |
| `tokens` | `number` | — | Exact count; wins over `text` |
| `ratePer1K` | `number` | `0.003` | Price per 1,000 input tokens |
| `outputRatePer1K` | `number` | — | Blended 50/50 with `ratePer1K` when set |
| `currency` | `string` | `"$"` | Prefix symbol |
| `budget` | `number` | — | When exceeded: rose readout + “over” line |
| `variant` / `size` | `default\|compact` / `sm\|md` | `default` / `md` | Chrome and density |

Also exports `formatCost(amount, currency)`.

## Accessibility

- Amount is `aria-live="polite"` with the token × rate breakdown in the same line, so screen readers hear the inputs, not just the total.
- Over-budget is conveyed in text (“over”), not colour alone.

## Do / don't

- Do pass real per-model rates from your provider pricing.
- Don't present the “est.” badge-less total as a bill — it is a pre-flight estimate.

## Related

- [`token-count`](#/docs/token-count) — the token estimate this consumes.
- [`char-count`](#/docs/char-count) — exact character limits.
