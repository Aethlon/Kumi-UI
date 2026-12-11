# Chart Legend

Clickable series chips with colour swatches and dotmatrix values. Toggling hides the series.

## When to use

- Use it under or over multi-series charts so readers can isolate one series.
- Do not use it for single-series charts; label the axis instead.

## Install

```tsx
import { ChartLegend } from "@kumi/ui/chart-legend"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| items | ChartLegendItem[] | — | Series: `id`, `label`, `value`, `color` (CSS var), `visible`, `disabled` |
| hiddenIds | string[] | — | Controlled hidden series; omit for uncontrolled state |
| defaultHiddenIds | string[] | — | Initial hidden series when uncontrolled |
| onToggle | (id, item, nextVisible) => void | — | Fires per chip toggle |
| onVisibilityChange | (hiddenIds) => void | — | Fires with the full hidden set |
| showToggleAll | boolean | true | Show the Hide all / Show all utility |

Default swatches cycle `--chart-1` … `--chart-5`, then `--rx-cyan`.

## Variants

`variant: default | quiet`, `orientation: horizontal | vertical`, `size: sm | md | lg`.

## Accessibility

- Chips are native buttons with `aria-pressed` and a "Hide/Show X series" label.
- Hidden series are struck through and muted, never indicated by colour alone.
- Keyboard: `Tab` to a chip, `Space`/`Enter` toggles.

## Do / Don't

- Do pass stable ids and keep chart colours in sync via `color`.
- Don't hide a series without also dimming its chart marks.

## Interaction

- Chips are 44px targets with hover, focus-visible and press feedback; hidden series are struck through and muted, never colour alone. The example cycles visibility deterministically, pauses on hover/focus, and hands over permanently on the first toggle.
