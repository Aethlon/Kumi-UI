# Smart Chart

A hand-drawn SVG bar chart with an AI insight callout. Bars are clickable and
keyboard-focusable; the readout line above the chart follows the active bar.

## When to use

- Use it for a small categorical series with one insight worth surfacing.
- Do not use it for large or continuous series; use the dedicated chart primitives.

## Install

```tsx
import { SmartChart } from "@kumi/ui/smart-chart"
```

## Usage

```tsx
<SmartChart
  title="Workspace visits"
  description="Last seven days"
  unit=" visits"
  insight="Friday is the peak day, but Monday grew 18%."
  confidence={0.79}
  data={[
    { label: "Mon", value: 1240 },
    { label: "Fri", value: 1680 },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Chart heading |
| `description` | `string` | — | Secondary line under the heading |
| `data` | `{ label, value }[]` | — | Bars to render |
| `unit` | `string` | `""` | Suffix for values |
| `insight` | `string` | — | Callout copy under the chart |
| `confidence` | `number` | — | 0–1, shown as a dotmatrix percent in the callout |
| `defaultActiveIndex` | `number` | max bar | Initially active bar |
| `onBarSelect` | `(datum, index) => void` | — | Bar activation callback |
| `variant` | `"default" \| "quiet"` | `"default"` | Surface chrome |

## Accessibility

The SVG carries a text summary of every bar. Each bar is a focusable button
with an `aria-label` and `aria-pressed`; Enter or Space selects it, and the
readout line announces the change politely.

## Motion

- Bars grow once on mount (staggered, 300ms total `--ease-smooth`) and selection fill tweens on change; under `prefers-reduced-motion` bars render at full height immediately.

## Do / Don't

- Do keep the series short enough to label at 390px.
- Don't encode meaning in bar color alone; the max bar is also the default readout.
