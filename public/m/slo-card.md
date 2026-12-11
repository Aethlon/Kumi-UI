# SLO Card

Internal SLO attainment: measured SLI against the objective tick, with remaining error budget.

## When to use

- Use it to track an internal reliability objective and its budget pressure.
- Do not use it to customer contracts (use SLA Card).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | `Checkout success rate` | Internal objective name |
| `sliLabel` | `string` | `—` | SLI definition caption |
| `target` | `number` | `99.95` | Internal objective percent; the tick sits here |
| `actual` | `number` | `—` | Measured SLI percent |
| `windowLabel` | `string` | `ROLLING 30D` | Window caption |
| `errorBudgetRemaining` | `number` | `—` | Budget still remaining percent, shown when provided |
| `variant / size` | `—` | `default` | Card chrome and density |
| className | string | — | Merged after the component classes |

## Variants

- `variant="plain"` drops the card chrome so the component can sit inside another surface.
- `size` adjusts density only; semantics are identical at every size.

## Accessibility

- Interactive controls are native buttons/inputs or the shared Switch, with visible focus rings and `aria-pressed`/`aria-checked` state.
- Values use `font-dotmatrix` with tabular numbers; body text stays `font-normal` at 390px and up.
- Width/opacity transitions are eased tweens that collapse under `prefers-reduced-motion`.
- An SLO is an internal reliability objective, not a customer contract — no credits attach to missing it.
- For the contractual customer-facing version use SLA Card; for remaining budget alone use Error Budget Card.

## Motion

- The attainment fill tweens width and tone as the state word changes (On track / At risk / Missed). All motion collapses under `prefers-reduced-motion`.

## Do / Don't

- Do restate every colour-coded state as text (status word, percentage, or spoken meter text).
- Do keep reactive tones spare: brand normally, amber near a limit, rose only past it.
- Don't convey state by colour alone, and don't nest this card inside another card with the default chrome.
