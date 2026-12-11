# Lighthouse Card

Lighthouse audit card with per-category score bars and an overall average. Scores at or above 90 read emerald, 50–89 amber, and below 50 rose.

## When to use

- Use it to summarise a Lighthouse run (performance, accessibility, best practices, SEO) in CI reports and dashboards.
- Do not use it for generic progress over time (use Progress) or for a single numeric goal (use Size Meter).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `"Lighthouse audit"` | Card title |
| `url` | `string` | — | Audited URL shown under the title |
| `scores` | `{ label: string; score: number }[]` | — | Category scores, clamped to 0–100 |
| `className` | string | — | Merged after the component classes |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain for embedding in rows |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density of the container |

## Variants

- `variant="plain"` drops the card chrome so the card can sit inside another surface.
- `size` adjusts density only; meter semantics are identical at every size.

## Accessibility

- Each score row exposes `role="meter"` with `aria-label`, `aria-valuemin/max/now`, and a human-readable `aria-valuetext`.
- Tone is never the only signal: every score number is printed beside its bar.
- Bar width transitions collapse under `prefers-reduced-motion`.
- Numerals use `font-dotmatrix` with tabular numbers; body text stays `font-normal`.

## Motion

- Score bars grow from zero on mount (staggered, capped at 250ms) and tween width when scores change; score and average numbers pop on change, with the tone word/number never colour alone. The example cycles the performance score every 2.6s until touched.


## Do / Don't

- Do keep category labels short so rows stay scannable at 390px.
- Don't convey pass/fail by colour alone; the printed score always restates it.
