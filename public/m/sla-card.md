# SLA Card

Contract SLA attainment: measured uptime against the contracted target tick, with breach minutes.

## When to use

- Use it to report a customer-facing contractual commitment and its breach cost.
- Do not use it to internal targets (use SLO Card) or a bare bar (use SLA Meter).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `service` | `string` | `API platform` | Service the contract covers |
| `target` | `number` | `99.9` | Contracted uptime percent; the tick sits here |
| `actual` | `number` | `—` | Measured uptime percent |
| `windowLabel` | `string` | `CONTRACT WINDOW` | Window caption |
| `breachMinutes` | `number` | `—` | Minutes outside the SLA |
| `breachLabel` | `string` | `SERVICE CREDITS AT RISK` | Line shown only when below target |
| `variant / size` | `—` | `default` | Card chrome and density |
| className | string | — | Merged after the component classes |

## Variants

- `variant="plain"` drops the card chrome so the component can sit inside another surface.
- `size` adjusts density only; semantics are identical at every size.

## Accessibility

- Interactive controls are native buttons/inputs or the shared Switch, with visible focus rings and `aria-pressed`/`aria-checked` state.
- Values use `font-dotmatrix` with tabular numbers; body text stays `font-normal` at 390px and up.
- Width/opacity transitions are eased tweens that collapse under `prefers-reduced-motion`.
- An SLA is a contractual commitment to customers: missing it can trigger service credits, stated in the breach line.
- For internal engineering objectives use SLO Card instead; for a bare bar use SLA Meter.

## Motion

- The attainment fill tweens width and tone; the breach notice fades in when the contract is missed. All motion collapses under `prefers-reduced-motion`.

## Do / Don't

- Do restate every colour-coded state as text (status word, percentage, or spoken meter text).
- Do keep reactive tones spare: brand normally, amber near a limit, rose only past it.
- Don't convey state by colour alone, and don't nest this card inside another card with the default chrome.
