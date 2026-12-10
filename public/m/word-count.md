# Word count

A live words / characters / reading-time readout computed from a `value` prop, rendered in the dotmatrix face. Optional limits turn over-limit figures into the rose signal colour.

## When to use

- Use it under a composer field or textarea as a live length readout.
- Do not use it as a standalone metric card; use `Stat` or `MetricCard` for KPIs.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| value | string | - | Text to measure |
| maxWords | number | - | Word limit; over-limit words turn rose |
| maxCharacters | number | - | Character limit; over-limit chars turn rose |
| showWords | boolean | `true` | Show the word count |
| showCharacters | boolean | `true` | Show the character count |
| showReadTime | boolean | `true` | Show the reading-time estimate |
| wordsPerMinute | number | `200` | Reading speed for the estimate |
| variant | `"default" \| "quiet"` | `"default"` | Bordered pill or flush |
| size | `"sm" \| "md"` | `"md"` | Density |

## Motion & state

- The root exposes `data-state` (`ok` / `over`) and each segment carries `data-over` when it exceeds its limit.
- Every figure re-settles with a short eased `s02-pop-in` when it changes; nothing counts up in the background.
- Over-limit segments add a rose dot and the printed words “over limit” next to the figure, so colour is never the only signal.
- `prefers-reduced-motion` collapses the pop to its end state.

## Accessibility

The readout is a `role="status"` region with `aria-live="polite"`; its `aria-label` is the full sentence (`4 words, 21 chars, < 1 min read`), including over-limit notes, so screen readers hear the same summary sighted users see.

## Do / don't

- Do keep limits honest — only pass `maxWords` when the product enforces them.
- Do not toggle sections off mid-compose without a reason; stable readouts are calmer.
