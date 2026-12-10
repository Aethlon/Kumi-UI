# Token count

Live estimated token counter with budget bar and over-budget state. Pairs with a textarea or renders readout-only under your own field.

## Installation

```bash
npx shadcn@latest add @kumi/token-count
```

## Usage

```tsx
import * as React from "react"
import { TokenCount } from "@kumi/ui/token-count"

export function Demo() {
  const [text, setText] = React.useState("")
  return <TokenCount value={text} maxTokens={4096} onChange={setText} />
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `string` | — | Controlled or uncontrolled text |
| `onChange` | `(value, tokens) => void` | — | Fires with text and its estimate |
| `maxTokens` | `number` | `4096` | Budget for the bar |
| `warnRatio` | `number` | `0.85` | Amber threshold |
| `showInput` | `boolean` | `true` | `false` = readout only (`tokens` prop) |
| `variant` / `size` | `default\|quiet` / `sm\|md` | `default` / `md` | Chrome and density |

Also exports `estimateTokens(text)` — `max(ceil(chars/4), words, 1)`, `0` for empty text.

## States & motion

- `data-state` on the root reports `ok`, `warn` (≥ `warnRatio`) or `over`; the meter and an inline notice carry the same state.
- The meter fill tweens width and hue over 300ms `--ease-smooth`; the readout value re-settles with a short `s02-pop-in` on every change.
- The near-limit / over-budget notice reveals inline with `grid-template-rows: 0fr → 1fr` plus opacity, and collapses again when the text shrinks.
- Indicator hues are semantic only: sky for steady, amber near the limit, rose over it — each paired with the printed words “Near the … limit” / “Over budget by …”.
- `prefers-reduced-motion` collapses every tween to its end state; the notice still appears.

## Accessibility

- Label linked to the field; counter referenced via `aria-describedby` and announced politely (prefixed “~” because it is an estimate).
- `progressbar` semantics on the bar with `aria-valuetext`; over-budget sets `aria-invalid` plus explicit “over” text.

## Do / don't

- Do label estimates as approximate everywhere in UI copy.
- Don't use this heuristic for billing — use your provider's tokenizer for exact counts.

## Related

- [`cost-estimate`](#/docs/cost-estimate) — tokens × rate.
- [`char-count`](#/docs/char-count) — exact character limits.
