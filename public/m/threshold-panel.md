# Threshold Panel

List of thresholds with per-row limit meters, breach states and a breach filter.

## When to use

- Use it to audit several limits at once and spot breaches.
- Do not use it to edit limits, or show one limit in a hero slot (use Threshold Card).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `Thresholds` | Heading |
| `items` | `ThresholdPanelItem[]` | `defaults` | Rows: `id`, `label`, `value`, `threshold`, `unit`, `operator`, `decimals` |
| `filter / defaultFilter / onFilterChange` | `ThresholdPanelFilter` | `all` | Controlled or uncontrolled All/Breaching/OK filter |
| `variant / size` | `—` | `default` | Card chrome and density |
| className | string | — | Merged after the component classes |

## Variants

- `variant="plain"` drops the card chrome so the component can sit inside another surface.
- `size` adjusts density only; semantics are identical at every size.

## Accessibility

- Interactive controls are native buttons/inputs or the shared Switch, with visible focus rings and `aria-pressed`/`aria-checked` state.
- Values use `font-dotmatrix` with tabular numbers; body text stays `font-normal` at 390px and up.
- Width/opacity transitions are eased tweens that collapse under `prefers-reduced-motion`.
- Each row carries its own `role=meter`; the header counts breaching thresholds.
- The Breaching filter includes near-limit (warning) rows so they are not hidden.

## Do / Don't

- Do restate every colour-coded state as text (status word, percentage, or spoken meter text).
- Do keep reactive tones spare: brand normally, amber near a limit, rose only past it.
- Don't convey state by colour alone, and don't nest this card inside another card with the default chrome.
