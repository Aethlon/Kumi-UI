# Anomaly Card

A single **anomaly**: a tone banner ("Anomaly detected · +38.2% vs expected"), observed vs expected cells, an optional sparkline, and an acknowledge action. The banner tone — info sky, warning amber, critical rose — is the first thing read, followed by the numbers. For many anomalies as rows use [`anomaly-list`](#/docs/anomaly-list).

## Installation

```bash
npx shadcn@latest add @kumi/anomaly-card
```

## Usage

```tsx
import { AnomalyCard } from "@kumi/ui/anomaly-card"

export function Example() {
  return (
    <AnomalyCard
      title="Checkout latency above baseline"
      tone="warning"
      observed="486 ms"
      expected="352 ms"
      deviationPercent={38.2}
      data={[300, 340, 365, 410, 486]}
      time="08:42"
      onAcknowledge={() => {}}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | — | Anomaly headline (required). |
| `description` | ReactNode | — | Supporting explanation. |
| `tone` | `"info" \| "warning" \| "critical"` | `"warning"` | Banner, icon and badge tone; also `data-tone`. |
| `observed` / `expected` | string \| number | — | Values in the stats grid; grid renders when either is set. |
| `metricLabel` | string | `"Observed"` | Label for the observed cell. |
| `deviationPercent` | number | — | Signed deviation shown in the banner (`+38.2% vs expected`). |
| `deviationSuffix` | string | `"%"` | Deviation suffix. |
| `data` | number[] | — | Sparkline series (needs 2+ points). |
| `acknowledged` / `onAcknowledge` | boolean / () => void | false | Toggle with `aria-pressed`. |
| `variant` / `density` | see variants | `default` / `comfortable` | Surface and spacing. |

## Accessibility

- The banner announces tone in text ("Anomaly detected", severity badge) — colour is never alone.
- Deviation is signed text; stats are real text in dotmatrix with tabular figures.
- Acknowledge is a native button with a visible focus ring.

## Motion

- Sparkline draw-in and colour transitions are eased and collapse under `prefers-reduced-motion`.
- Acknowledging swaps the banner icon to an emerald check that pops in (printed "Acknowledged" state stays); observed/expected values fade when they change.

## When to use

- Alert detail panes, incident headers, and anywhere "this diverged from expectation" is the story.

## When not to use

- Healthy metrics — use `signal-card`. A queue of anomalies — use `anomaly-list`.
