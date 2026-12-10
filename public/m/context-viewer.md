# Context Viewer

Read-only context usage bar with used and free totals, a warning state, and a segment legend.

## When to use

- Use it to show how full the context window is, with a legend of what fills it.
- Do not use it to let users trim segments (use Context Inspector) or for a bare inline meter (use Context Meter).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `total` | `number` | — | Total context window in tokens |
| `used` | `number` | — | Used tokens; derived from `segments` when provided |
| `segments` | `ContextViewerSegment[]` | — | `id`, `label`, `tokens`, optional CSS-var `color` |
| `label` | `string` | `Context used` | Bar label |
| `showLegend` | `boolean` | `true` | Show per-segment legend rows |
| `warningAt` | `number` | `80` | Percent where the near-full state appears |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density |

## Accessibility

- Stacked bar following the Context Meter pattern: a labelled progressbar with used/total and percent in text.
- The legend repeats each segment's tokens and percent as text rows, not colour alone.
- Near-full is a text badge ("NEAR FULL") paired with the amber bar segment, and the bar transition collapses under `prefers-reduced-motion`.

## Motion

- The stacked bar grows from zero on mount with a 40ms-per-segment stagger (capped at 240ms); legend rows cascade in and the warning badge reveals on state change.
- The example adds a conversation turn every 2.4s then wraps, pauses on hover/focus, hands over on the first button press, and never loops under `prefers-reduced-motion`.

## Do / Don't

- Do pass segments when you have them — the legend is the reason to choose this over a bare meter.
- Don't pass both `used` and `segments` expecting different totals; segments win.
