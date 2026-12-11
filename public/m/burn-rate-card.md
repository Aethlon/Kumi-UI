# Burn Rate Card

Multi-window burn rate with fast/slow bars, threshold ticks and page/ticket/normal state.

## When to use

- Use it to decide page vs ticket from fast/slow burn windows.
- Do not use it to show remaining budget (use Error Budget Card) or uptime attainment.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `service` | `string` | `API platform` | Service being burned |
| `fastRate / slowRate` | `number` | `—` | Multiples of the allowed burn rate |
| `fastWindowLabel / slowWindowLabel` | `string` | `1H / 6H` | Window captions |
| `maxRate` | `number` | `4` | Bar scale maximum |
| `pageThreshold / ticketThreshold` | `number` | `2 / 1` | PAGE / TICKET trip points |
| `variant / size` | `—` | `default` | Card chrome and density |
| className | string | — | Merged after the component classes |

## Variants

- `variant="plain"` drops the card chrome so the component can sit inside another surface.
- `size` adjusts density only; semantics are identical at every size.

## Accessibility

- Interactive controls are native buttons/inputs or the shared Switch, with visible focus rings and `aria-pressed`/`aria-checked` state.
- Values use `font-dotmatrix` with tabular numbers; body text stays `font-normal` at 390px and up.
- Width/opacity transitions are eased tweens that collapse under `prefers-reduced-motion`. Meter fills tween width and tone over 500ms (`--ease-smooth`) when rates change, and the rate readout fades to its new value.
- PAGE when the fast window reaches `pageThreshold`, TICKET when only the slow window reaches `ticketThreshold`, otherwise NORMAL.
- Each bar is a `role=meter` whose spoken text names the window and the threshold it is compared with.

## Do / Don't

- Do restate every colour-coded state as text (status word, percentage, or spoken meter text).
- Do keep reactive tones spare: brand normally, amber near a limit, rose only past it.
- Don't convey state by colour alone, and don't nest this card inside another card with the default chrome.
