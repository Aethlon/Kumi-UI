# Monitor List

Filterable list of monitors with per-row status, uptime and last-check captions.

## When to use

- Use it to scan many monitors and filter by state.
- Do not use it to detail one monitor (use Monitor Card).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `Monitors` | Heading |
| `monitors` | `MonitorListItem[]` | `defaults` | Rows: `id`, `name`, `target`, `status`, `uptime`, `lastChecked` |
| `filter / defaultFilter / onFilterChange` | `MonitorListFilter` | `all` | Controlled or uncontrolled All/Up/Degraded/Down filter |
| `variant / size` | `—` | `default` | Card chrome and density |
| className | string | — | Merged after the component classes |

## Variants

- `variant="plain"` drops the card chrome so the component can sit inside another surface.
- `size` adjusts density only; semantics are identical at every size.

## Accessibility

- Interactive controls are native buttons/inputs or the shared Switch, with visible focus rings and `aria-pressed`/`aria-checked` state.
- Values use `font-dotmatrix` with tabular numbers; body text stays `font-normal` at 390px and up.
- Width/opacity transitions are eased tweens that collapse under `prefers-reduced-motion`.
- Filter chips are toggle buttons (`aria-pressed`) for All/Up/Degraded/Down; counts in the header always cover every monitor.
- Paused monitors appear under All with neutral styling.

## Do / Don't

- Do restate every colour-coded state as text (status word, percentage, or spoken meter text).
- Do keep reactive tones spare: brand normally, amber near a limit, rose only past it.
- Don't convey state by colour alone, and don't nest this card inside another card with the default chrome.
