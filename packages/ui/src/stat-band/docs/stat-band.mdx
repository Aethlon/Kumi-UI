# Stat Band

A flat band of headline stats with trend badges — data-driven via `stats` or
declarative via `StatBandItem` children. Pass `onSelect` to make stats
selectable buttons.

## When to use

- Use it for a strip of 2–4 headline numbers under a hero or section head.
- Do not use it for dense tables; use a data table or metric cards.

## Install

```tsx
import { StatBand, StatBandItem } from "@kumi/ui/stat-band"
```

## Usage

```tsx
<StatBand
  eyebrow="Network"
  title="Relay health"
  onSelect={setSelectedId}
  selectedId={selectedId}
  stats={[
    { id: "routes", label: "Routes healthy", value: "99.98", suffix: "%", delta: "+0.4%", trend: "up" },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `stats` | `StatBandEntry[]` | — | `{ id, label, value, suffix, delta, trend, hint }` entries |
| `columns` | `"2" \| "3" \| "4"` | `"3"` | Stat columns at `lg` (2-up on mobile) |
| `selectedId` / `onSelect` | `string \| null` / `(id) => void` | — | Selection makes stats buttons |
| `eyebrow` / `title` / `meta` | `string` | — | Header slots |
| `variant` | `"default" \| "card" \| "cells" \| "plain"` | `"default"` | Flat surface; `cells` tiles each stat |
| `trend` (per stat) | `"up" \| "down" \| "flat"` | `"flat"` | Badge hue: emerald / rose / muted |

## Motion

- Cells stagger in once on mount (`s02-list-in`, ≤300ms total); selection rings and trend badges tween at 200ms `--ease-snappy`.
- Selectable stats carry press feedback and a 44px target on coarse pointers.
- The example autoplays the selected stat (~2.6s), pauses on hover or focus, hands over permanently on interaction, and stays static under `prefers-reduced-motion`.

## Accessibility

Static stats render a real `dl` (`dt` label, `dd` value). Selectable stats
are buttons with `aria-pressed` and a label naming the stat and value.
Trend is never colour alone — the delta text carries the number.

## Do / Don't

- Do keep values short and tabular; long numbers belong in a table.
- Don't imply a trend without a `delta` — "down" latency is good, and the
  hint ("faster is better") should say so.
