# Quota Meter

A dotted segmented meter for usage against a quota — one labelled bar with a percent-and-remaining readout, used/limit counts, and a fill tone that follows the ratio.

## When to use

- Use it for a single quota or budget (API tokens, seats, storage, credits) where the viewer needs the percent used and what is left at a glance.
- Do not use it for a multi-step process (use Progress or Batch Progress), or for splitting capacity across categories (use Capacity Bar).

## Install

Registry (copy-in source):

```bash
npx shadcn@latest add @kumi/quota-meter
```

Or from npm, bundled with types and the token stylesheet:

```bash
npm install @aethlon/kumi-ui
```

## Usage

```tsx
import { QuotaMeter } from "@kumi/ui/quota-meter"

export function ApiQuotaCard() {
  return <QuotaMeter label="Monthly API quota" used={1240} limit={2000} unit="tokens" />
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"Quota"` | Meter title shown at the start of the header row; also the meter's accessible name. |
| `used` | `number` | `—` | Units already consumed. Values beyond `limit` clamp the fill and meter value. |
| `limit` | `number` | `—` | Total units available in the quota. |
| `unit` | `string` | `—` | Unit name appended to counts, e.g. `"tokens"`. Omitted, counts are unitless. |
| `segments` | `number` | `48` | Segment cells in the single-row bar. |
| `variant` | `"default" \| "quiet"` | `"default"` | Card chrome, or quiet (no border/background) for embedding in a surface. |
| `size` | `"sm" \| "md"` | `"md"` | Density of the card, header and footer spacing. |
| className | string | — | Merged after the component classes |

## Variants

- `variant="quiet"` drops the card chrome so the meter can sit inside another surface.
- `size` adjusts density only; the meter semantics are identical at every size.
- The fill tone is derived from the ratio, never passed in: brand violet with a neon glow below 70% used, amber from 70% through 90%, and rose above 90%. A subtle tick marks the 90% threshold on the bar.

## Accessibility

- The bar exposes `role="meter"` with `aria-label` (the label), `aria-valuemin="0"`, `aria-valuemax` (the limit), `aria-valuenow` (used, clamped to the limit), and a human-readable `aria-valuetext` (`"<percent>% used, <used> of <limit> <unit>"`).
- The percent, remaining and used/limit counts restate the state in text — tone is never the only signal.
- The segment fade-in collapses under `prefers-reduced-motion` (`motion-reduce:transition-none`); the correct end state renders immediately.
- Counts use tabular figures and the header readout uses `font-dotmatrix`; all other text stays `font-normal`.

## Do / Don't

- Do keep `used` honest — clamping is a display safeguard, not a data fixer. If usage can exceed the quota, say so in your own copy.
- Do restate urgency in words near the meter (e.g. "Approaching limit") — the tone change alone is not enough.
- Don't animate `used` with timers in the component; drive it from your own usage state (see the example's step buttons).
