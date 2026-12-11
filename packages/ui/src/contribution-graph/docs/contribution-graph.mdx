# Contribution Graph

A GitHub-style multi-week graph: weeks are columns, weekdays are rows, month labels sit on top and a total/readout summarizes activity. The grid scrolls horizontally inside its card on narrow screens.

## When to use

- Use it for long-range daily counts (commits, events, shipments).
- Do not use it for a single month - use `CalendarHeatmap`.

## Usage

```tsx
import { ContributionGraph } from "@kumi/ui/contribution-graph"

<ContributionGraph data={[{ date: "2026-12-10", count: 7 }]} unit="contributions" />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | `"Contributions"` | Heading |
| `data` | `ContributionGraphDay[]` | 52-week sample | `{ date?, count, label? }` oldest first |
| `weeks` | number | `52` | Weeks to generate when `data` is omitted |
| `endDate` | string \| Date | today | Anchor for generated data |
| `unit` | string | `"contributions"` | Noun in totals/readouts |
| `showLegend` | boolean | `true` | Less/More legend |
| `onDayHover` / `onDaySelect` | `(day, index) => void` | - | Cell callbacks |
| `variant` | `"default" \| "quiet"` | `"default"` | Card surface |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Padding |

## Variants

- `variant`: `default` or `quiet`. `size`: padding. Totals use `font-dotmatrix`.

## Accessibility

- The scrollable group is focusable and labelled with total and active-day count; cells carry `title`/`aria-label` and are reachable by pointer/hover (tabindex -1 to keep tab order sane across hundreds of cells).
- The readout line is `aria-live`.
- Cell hover scaling collapses under `prefers-reduced-motion`.

## Do / Don't

- Do pass sparse data as explicit zero-count days so dates stay truthful.
- Don't use it below ~4 weeks of data - a strip reads better.

## Interaction

- Cells fade in on mount with a stagger capped at 270ms; the clicked day carries `aria-pressed` and `data-selected`. Hover, focus and press all scale the cell, and the live readout cross-fades as the active day changes.
