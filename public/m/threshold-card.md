# Threshold Card

Single threshold with a limit-ticked meter, current value and breach state.

## When to use

- Use it to show one current value against its limit on a scale.
- Do not use it to a contract target (use SLA/SLO Card) or task progress (use Progress).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `p95 latency limit` | Heading |
| `value / threshold` | `number` | `—` | Current value and limit |
| `unit / decimals` | `string / number` | `— / 0` | Formatting |
| `operator` | `"above" \| "below"` | `above` | Which side breaches |
| `scaleMin / scaleMax` | `number` | `derived` | Meter scale; derived around value/threshold when omitted |
| `state` | `ThresholdCardState` | `derived` | ok / warning / breached override |
| `variant / size` | `—` | `default` | Card chrome and density |
| className | string | — | Merged after the component classes |

## Variants

- `variant="plain"` drops the card chrome so the component can sit inside another surface.
- `size` adjusts density only; semantics are identical at every size.

## Accessibility

- Interactive controls are native buttons/inputs or the shared Switch, with visible focus rings and `aria-pressed`/`aria-checked` state.
- Values use `font-dotmatrix` with tabular numbers; body text stays `font-normal` at 390px and up.
- Width/opacity transitions are eased tweens that collapse under `prefers-reduced-motion`.
- The meter exposes `role=meter` with value, min/max and a spoken value-against-limit text; the tick is decorative.
- State is derived (warning within 10% of the limit) unless `state` overrides it.

## Do / Don't

- Do restate every colour-coded state as text (status word, percentage, or spoken meter text).
- Do keep reactive tones spare: brand normally, amber near a limit, rose only past it.
- Don't convey state by colour alone, and don't nest this card inside another card with the default chrome.
