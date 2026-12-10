# Monitor Card

Single monitor with status pill, uptime/latency/check readouts and an optional check action.

## When to use

- Use it to show one monitor's status at a glance.
- Do not use it to list many monitors (use Monitor List).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | `API health check` | Monitor name |
| `target` | `string` | `—` | Checked endpoint caption |
| `status` | `MonitorCardStatus` | `up` | up / down / degraded / paused |
| `uptime / latencyMs` | `number` | `—` | Readouts, shown when provided |
| `lastChecked / intervalLabel` | `string` | `—` | Readouts, shown when provided |
| `onCheckNow` | `() => void` | `—` | Renders a "Check now" ghost button when provided |
| `variant / size` | `—` | `default` | Card chrome and density |
| className | string | — | Merged after the component classes |

## Variants

- `variant="plain"` drops the card chrome so the component can sit inside another surface.
- `size` adjusts density only; semantics are identical at every size.

## Accessibility

- Interactive controls are native buttons/inputs or the shared Switch, with visible focus rings and `aria-pressed`/`aria-checked` state.
- Values use `font-dotmatrix` with tabular numbers; body text stays `font-normal` at 390px and up.
- Width/opacity transitions are eased tweens that collapse under `prefers-reduced-motion`.
- Status is text plus a dot (UP/DOWN/DEGRADED/PAUSED); the dot is never the only signal.
- `onCheckNow` renders the shared ghost Button; omit it for a read-only card.

## Do / Don't

- Do restate every colour-coded state as text (status word, percentage, or spoken meter text).
- Do keep reactive tones spare: brand normally, amber near a limit, rose only past it.
- Don't convey state by colour alone, and don't nest this card inside another card with the default chrome.
