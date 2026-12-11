# Generated Chart Card

AI chart result card with hand-rolled SVG bars (no chart library), an insight line, and a regenerate action. Use it for agent-returned data summaries in chat.

## Installation

```bash
npx shadcn@latest add @kumi/generated-chart-card
```

## Usage

```tsx
import * as React from "react"
import { GeneratedChartCard } from "@kumi/ui/generated-chart-card"

export default function Demo() {
  const [data, setData] = React.useState([
    { label: "Mon", value: 118 },
    { label: "Tue", value: 134 },
    { label: "Wed", value: 129 },
    { label: "Thu", value: 162 },
  ])

  return (
    <GeneratedChartCard
      title="Weekly sessions"
      data={data}
      insight="Thursday leads the week, up 18% on the daily average."
      range="MAR 2–8 · SESSIONS"
      unit="sessions"
      onRegenerate={() =>
        setData((current) =>
          current.map((datum) => ({
            ...datum,
            value: Math.round(80 + Math.random() * 100),
          })),
        )
      }
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Card heading and accessible chart name. |
| `data` | `{ label: string; value: number; highlighted?: boolean }[]` | — | Bar values. The maximum bar uses the brand fill unless a datum sets `highlighted`. |
| `insight` | `string` | — | One-line AI insight under the heading. |
| `range` | `string` | — | Footer range label, rendered in dotmatrix. |
| `unit` | `string` | — | Unit suffix for values (ignored when `valueFormatter` is set). |
| `valueFormatter` | `(value: number) => string` | — | Formats values for tooltips, focus labels, and the summary. |
| `badgeLabel` | `string` | `"AI"` | Header badge text next to the sparkle glyph. |
| `onRegenerate` | `() => void` | — | When supplied, shows the footer Regenerate button. |
| `regenerateLabel` | `string` | `"Regenerate"` | Regenerate button text. |
| `isRegenerating` | `boolean` | `false` | Disables Regenerate, shows "Regenerating…", and marks the card busy. |
| `variant` | `"default" \| "quiet"` | `"default"` | Card surface. |
| `size` | `"sm" \| "default"` | `"default"` | Card padding. |
| `className` | `string` | — | Merged after the variant classes. |

## Behavior

- Bars are plain SVG `<rect>` elements scaled with a `scaleY` transform (origin at the baseline), transitioned with `var(--ease-smooth)`. Swap `data` and the bars tween to their new heights; under `prefers-reduced-motion` the transition is removed.
- Hovering or focusing a bar highlights it, dims the others, outlines it with the ring token, and shows its formatted value above the bar. A native `<title>` on each bar group provides the hover tooltip (`label: value`).
- Axis labels are HTML under the chart in dotmatrix, each in an equal flex slot, so long labels truncate at narrow widths instead of overlapping. The chart itself is `w-full` and scales with its container.
- The highlighted (maximum) bar uses `--brand`; other bars are muted, and the active bar uses `--chart-2`.

## Accessibility

- The card is a labelled `<section>` (`aria-labelledby` the heading). The SVG is `role="img"` with a summary name (leading point and value), and each bar group is focusable with its own `label: value` name, plus a screen-reader-only value list.
- State is never color alone: the leading point is named in the summary and every value is available as text on focus/hover.
- Keyboard: `Tab` — reach each bar and the Regenerate button; focus-visible styling is the ring outline on the bar and the button's ring.
- `prefers-reduced-motion` disables the bar height transition.

## When to use

- Agent-generated chart results inside chat, where the model supplies a small numeric series plus an insight.
- Regenerable summaries: wire `onRegenerate` to fetch or cycle a new dataset.

## When not to use

- Interactive charting (zoom, brush, legends, tooltips with series) — use the full chart primitive instead.
- Non-numeric or hierarchical data.

## Related

- [`chart-artifact`](#/docs/chart-artifact) — Chart artifact
- [`breakdown-chart`](#/docs/breakdown-chart) — Breakdown chart

## Interaction

- State changes are eased tweens (150–300ms); nothing snaps and no animation
  blocks input.
- Interactive targets are at least 44px tall with focus-equivalent states —
  no hover-only affordances, and nothing overflows horizontally at 390px.
- Status and kind colours sit on indicators only and always pair with a
  printed word.
- The example is a living demo: it autoplays its primary state roughly every
  2.6s, pauses on hover/focus, hands over permanently on first interaction,
  cleans up its timers on unmount, and renders a static representative state
  under `prefers-reduced-motion`.
