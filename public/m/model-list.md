# Model List

Selectable model rows with provider, tier, context window, latency, and price per 1M tokens.

## When to use

- Use it to browse and pick one model from a short catalogue.
- Do not use it for comparing many metrics side by side (use Model Comparison) or for a dropdown (use Model Selector Pro).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `models` | `ModelListItem[]` | — | `value`, `label`, optional `provider`, `tier`, `contextWindow`, `latencyMs`, `pricePer1M`, `disabled` |
| `value` / `defaultValue` | `string` | — | Controlled or initial selection |
| `onValueChange` | `(value, model) => void` | — | Fired when a row is chosen |
| `title` | `string` | `Models` | List heading |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density |

## Accessibility

- Rows are real buttons with `aria-pressed`; the selected row is also marked by its check glyph and brand border, restated by `aria-pressed`.
- Focus is visible (`focus-visible:ring-3`); disabled rows leave the tab order via the native `disabled` attribute.
- Latency and price are dotmatrix text, not icons alone.

## Do / Don't

- Do keep row metadata to the two numbers a chooser actually weighs: latency and price.
- Don't put primary actions inside rows; selection is the action here.
