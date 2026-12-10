# Chart Header

Title, insight line, telemetry meta and actions for a chart panel.

## When to use

- Use it at the top of a chart card or dashboard panel to say what changed and how fresh it is.
- Do not use it for page heroes; the title scale is panel-sized by design.

## Install

```tsx
import { ChartHeader } from "@kumi/ui/chart-header"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| title | string | — | Panel heading (the only semibold text) |
| insight | string | — | One-line takeaway under the title |
| insightTone | up \| down \| flat | flat | Trend icon and colour for the insight |
| meta | string | — | Dotmatrix telemetry, e.g. update time |
| badgeLabel | string | — | Small live/status badge next to the title |
| actions | ReactNode | — | Right-aligned controls, usually small Buttons |

## Variants

`variant: default | quiet | panel`, `size: sm | md | lg` (title size).

## Accessibility

- The trend icon is decorative; the insight text carries the meaning.
- `meta` is plain text in dotmatrix type, legible without colour.
- No motion of its own, so nothing to reduce.

## Do / Don't

- Do write insights as full sentences a reader can act on.
- Don't duplicate the chart's axis labels in the insight.
