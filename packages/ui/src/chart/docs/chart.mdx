import { Bar, BarChart, CartesianGrid, Cell, XAxis } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@kumi/ui/chart"

export const chartConfig = {
  runs: { label: "Runs", color: "var(--chart-1)" },
}

export const chartData = [
  { day: "MON", runs: 240 },
  { day: "TUE", runs: 190 },
  { day: "WED", runs: 320 },
  { day: "THU", runs: 280 },
  { day: "FRI", runs: 360 },
]

# Chart

Chart wraps Recharts with a token-driven config: one `ChartConfig` maps each data key to a label and color, the container injects scoped `--color-` variables, and the tooltip and legend read the same config. You bring the chart type (bars, lines, areas); Kumi brings theming, sizing, and readable labels.

Use Chart when values need shape over time or across categories — runs per day, tokens per hour. For exact lookups use Table, and for a single headline number use Stat.

## Installation

```bash
npx shadcn@latest add @kumi/chart
```

## Usage

```tsx
import { Bar, BarChart, CartesianGrid, Cell, XAxis } from "recharts"
import type { ChartConfig } from "@kumi/ui/chart"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@kumi/ui/chart"

const config = {
  runs: { label: "Runs", color: "var(--chart-1)" },
} satisfies ChartConfig

const data = [
  { day: "MON", runs: 240 },
  { day: "TUE", runs: 190 },
  { day: "WED", runs: 320 },
  { day: "THU", runs: 280 },
  { day: "FRI", runs: 360 },
]

<ChartContainer config={config} className="h-64 w-full">
  <BarChart data={data} accessibilityLayer>
    <CartesianGrid vertical={false} />
    <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
    <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
    <Bar dataKey="runs" radius={4} fill="var(--color-runs)">
      {data.map((entry, index) => (
        <Cell key={entry.day} fill={index === 4 ? "var(--chart-2)" : "var(--color-runs)"} />
      ))}
    </Bar>
  </BarChart>
</ChartContainer>
```

<div className="mt-6">
  <ChartContainer config={chartConfig} className="h-64 w-full">
    <BarChart data={chartData} accessibilityLayer>
      <CartesianGrid vertical={false} />
      <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
      <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
      <Bar dataKey="runs" radius={4} fill="var(--color-runs)">
        {chartData.map((entry, index) => (<Cell key={entry.day} fill={index === 4 ? "var(--chart-2)" : "var(--color-runs)"} />))}
      </Bar>
    </BarChart>
  </ChartContainer>
</div>

## API

- `ChartContainer` — required `config`: a `ChartConfig` mapping each data key to a `label` and a `color` (or per-theme `theme` colors). Sizes via `className` (`aspect-video` by default; `h-64 w-full` for fixed height). Injects `--color-<key>` variables scoped to the chart.
- `ChartTooltip` — the Recharts tooltip. Pair it with `ChartTooltipContent`; use `cursor={false}` on bar charts to drop the hover band.
- `ChartTooltipContent` — themed tooltip panel on the modal surface. `indicator` is `dot`, `line`, or `dashed`; `hideLabel` and `hideIndicator` trim it; `labelFormatter` formats the heading. `nameKey` and `labelKey` resolve which config entry labels a series.
- `ChartLegend` and `ChartLegendContent` — optional legend reading the same config labels and colors. `hideIcon` swaps series icons for plain swatches.
- `ChartStyle` — renders the scoped style tag from config. The container mounts it for you; reach for it only when styling charts outside a container.
- Recharts primitives (`BarChart`, `XAxis`, `Bar`, and so on) pass through untouched — chart type, axes, and animation props stay yours.

## Accessibility

- Pass `accessibilityLayer` to the chart component so Recharts exposes keyboard-focusable elements and a screen-reader-readable summary of values. The example above does this.
- Color is never the only encoding: the highlighted final bar also differs in the tooltip and its position. Pair charts carrying critical numbers with a Table or Stat text nearby.
- Keep series labels short in config. They become tooltip names, legend entries, and the text assistive tech reads back.

## Motion

- Recharts animates series on mount by default. That animation is JS-driven and outside the CSS reduced-motion rules — set `isAnimationActive={false}` on the series when motion must stop.
- The tooltip panel enters with the `s02-pop-in` utility, and legend items cross-fade on hover with the snappy ease.
- The container itself has no enter animation. Charts should feel like instruments: present immediately, quiet on hover.

## When to use

- Trends and comparisons over time or categories in dashboards.
- Multi-series views where one config keeps labels and colors consistent.
- Highlighting one point (latest day, peak) with the brand chart token.

## When not to use

- Exact value lookups — use Table.
- A single KPI — use Stat or RadialProgress.
- Axis-free trend glyphs — use Sparkline.
- Critical data shown only in the chart, with no text or table fallback.
