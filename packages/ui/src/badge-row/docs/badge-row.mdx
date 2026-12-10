# Badge row

A wrapping row of `Badge` primitives with a dotmatrix overflow count chip (`+N`) when items exceed `max`.

## When to use

- Use it for tag/status sets on cards and rows where space is bounded.
- Use a single `Badge` when there is exactly one status.
- Do not hand-roll badge markup - items render through the Badge primitive.

## Install

```tsx
import { BadgeRow } from "@kumi/ui/badge-row"
```

## Usage

```tsx
<BadgeRow
  max={3}
  items={[
    { label: "stable", variant: "default" },
    { label: "core" },
    { label: "telemetry" },
    { label: "a11y" },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `BadgeRowItem[]` | - | `{ id?, label, variant?, icon? }` per badge |
| `max` | `number` | - | Visible items before the overflow chip; omitted shows all |
| `overflowLabel` | `ReactNode \| ((hidden: number) => ReactNode)` | `+N` | Overflow chip content |
| `gap` | `"sm" \| "default" \| "lg"` | `"default"` | Row gap |
| `children` | `ReactNode` | - | Custom badges when `items` is not used |
| `className` | `string` | - | Merged after component classes |

Slots: `badge-row`, `badge-row-item`, `badge-row-overflow`. An empty `items` array renders nothing.

## Accessibility

- The overflow chip carries an `aria-label` (`"N more"`) plus visually-hidden text; the visible `+N` is dotmatrix.
- Wraps at 390px; no focusable elements are created by the row itself.

## Do / don't

- Do set `max` from the densest surface the row appears on (mobile first).
- Don't encode meaning in the overflow count alone - the full set belongs in a detail view.

## Micro-interactions

- Badges reveal (fade + 8px rise, `s02-reveal`) over 200ms when they mount (e.g. a tag is added).
- The overflow `+N` count re-keys and reveals over 250ms whenever the hidden count changes (`data-count`); the accessible name is always "N more".
- Count motion is decoration only: the folded count is text and is announced live by the example readout.