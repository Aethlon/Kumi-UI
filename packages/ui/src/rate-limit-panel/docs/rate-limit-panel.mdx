# Rate Limit Panel

Rate-limit windows with used and remaining counts and live dotmatrix reset countdowns.

## When to use

- Use it for short-window provider limits (per minute / per hour) that reset on a timer.
- Do not use it for monthly quotas (use Usage Quota).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `limits` | `RateLimitItem[]` | — | Rows: `id`, `label`, `used`, `limit`, `resetSeconds`, optional `unit`, `windowLabel` |
| `title` | `string` | `Rate limits` | Panel title |
| `live` | `boolean` | `true` | Tick countdowns every second; set false for static snapshots |
| `warningAt` | `number` | `90` | Percent where a row turns amber |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density |

## Accessibility

- Each row is a `role="meter"` whose value text includes the reset countdown.
- Countdowns are plain text in tabular dotmatrix numerals; state is never colour alone (the tone also prints `AT CAP` / percent).
- Bar transitions collapse under `prefers-reduced-motion`.

## Motion

- Fills scale in from the left once on mount, staggered 60ms per row (≤ 240ms) with `--ease-smooth`; later usage changes tween the width and the tone colour.
- The at-cap counter rises briefly when it changes. Countdowns tick as plain tabular text, with no per-second animation.

## Do / Don't

- Do pass the real window length as `resetSeconds` so the loop matches the provider.
- Don't use this panel for limits you cannot count down — a frozen countdown reads as broken.
