# Chart Annotations

Numbered markers along a chart track, mirrored by a selectable list with the same order.

## When to use

- Use it to explain events on a trend: launches, outages, pricing changes.
- Do not use it for axis ticks; use `chart-axis` for scale marks.

## Install

```tsx
import { ChartAnnotations } from "@kumi/ui/chart-annotations"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| annotations | ChartAnnotation[] | — | Events: `label`, `description`, `position` (0–100), `meta`, `tone` |
| selectedId / onSelect | string / (id, annotation) => void | — | Makes markers and rows buttons, synced both ways |
| layout | overlay \| list \| both | both | Track, list, or both |

## Variants

`variant: default | quiet`, `size: sm | md | lg`.

## Accessibility

- Markers and rows are native buttons with numbered accessible names when interactive.
- Marker numbers match list numbers, so the pairing survives without vision.
- Labels alternate above/below the track to avoid overlap at 390px.

## Do / Don't

- Do keep annotations few (three to six) so the track stays legible.
- Don't encode event meaning with tone colour alone — the label spells it out.
