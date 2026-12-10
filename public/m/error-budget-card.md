# Error Budget Card

Remaining error budget bar with consumed share and a minutes-left caption.

## When to use

- Use it to show how much budget is left before a freeze/escalation conversation.
- Do not use it to the objective itself (use SLO Card) or burn speed (use Burn Rate Card).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `Error budget` | Heading |
| `remainingPercent` | `number` | `—` | Budget still remaining (0–100) |
| `totalMinutes` | `number` | `—` | Enables a "minutes left" caption |
| `windowLabel / resetLabel` | `string` | `—` | Window and reset captions |
| `variant / size` | `—` | `default` | Card chrome and density |
| className | string | — | Merged after the component classes |

## Variants

- `variant="plain"` drops the card chrome so the component can sit inside another surface.
- `size` adjusts density only; semantics are identical at every size.

## Accessibility

- Interactive controls are native buttons/inputs or the shared Switch, with visible focus rings and `aria-pressed`/`aria-checked` state.
- Values use `font-dotmatrix` with tabular numbers; body text stays `font-normal` at 390px and up.
- Width/opacity transitions are eased tweens that collapse under `prefers-reduced-motion`.
- Tone bands: brand above 25% remaining, amber at/below 25%, rose at/below 10% — restated by the consumed percentage text.
- Pass `totalMinutes` to also show the remaining budget as minutes.

## Do / Don't

- Do restate every colour-coded state as text (status word, percentage, or spoken meter text).
- Do keep reactive tones spare: brand normally, amber near a limit, rose only past it.
- Don't convey state by colour alone, and don't nest this card inside another card with the default chrome.
