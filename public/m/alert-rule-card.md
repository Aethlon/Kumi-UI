# Alert Rule Card

Alert rule summary with its condition chips, severity and enable switch.

## When to use

- Use it to summarise one alert rule and let viewers pause it.
- Do not use it to configure rules (that needs a form), or display a fired incident (use an incident card).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `High p95 latency` | Rule name |
| `metric / operator / threshold / unit / duration` | `—` | `p95 latency / > / 800 / ms / —` | Condition chips |
| `severity` | `"page" \| "warning" \| "ticket"` | `page` | Severity badge and tone |
| `description` | `string` | `—` | Supporting sentence under the condition |
| `lastTriggered` | `string` | `—` | Caption, e.g. "08:42" |
| `enabled / defaultEnabled / onEnabledChange` | `boolean` | `— / true / —` | Switch state, controlled or uncontrolled |
| `variant / size` | `—` | `default` | Card chrome and density |
| className | string | — | Merged after the component classes |

## Variants

- `variant="plain"` drops the card chrome so the component can sit inside another surface.
- `size` adjusts density only; semantics are identical at every size.

## Accessibility

- Interactive controls are native buttons/inputs or the shared Switch, with visible focus rings and `aria-pressed`/`aria-checked` state.
- Values use `font-dotmatrix` with tabular numbers; body text stays `font-normal` at 390px and up.
- Width/opacity transitions are eased tweens that collapse under `prefers-reduced-motion`. Pausing stages the paused note in with a grid-rows + opacity tween and tweens the status dot; the severity badge tweens its tone.
- The enable control is the shared Switch primitive (`role=switch`, labelled per rule); pausing greys the condition and states it in text.
- Severity tones stay spare: rose pages, amber warns, sky tickets.

## Do / Don't

- Do restate every colour-coded state as text (status word, percentage, or spoken meter text).
- Do keep reactive tones spare: brand normally, amber near a limit, rose only past it.
- Don't convey state by colour alone, and don't nest this card inside another card with the default chrome.
