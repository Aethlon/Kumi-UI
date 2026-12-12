# Latency Strip

Per-request latency dots over time — one dot-stack column per request, coloured by threshold tone, with p50/p95 percentile markers and min/max axis captions.

## When to use

- Use it to show a recent window of request latencies in a run or service card, where individual spikes matter more than an average.
- Do not use it for a single timing readout (use a stat or Badge), or for long-range trends (use Activity Graph).

## Install

Registry (copy-in source):

```bash
npx shadcn@latest add @kumi/latency-strip
```

Or from npm, bundled with types and the token stylesheet:

```bash
npm install @aethlon/kumi-ui
```

## Usage

```tsx
import { LatencyStrip } from "@kumi/ui/latency-strip"

export function ServiceCard() {
  return (
    <LatencyStrip
      points={[
        { id: "req-1", ms: 120 },
        { id: "req-2", ms: 180 },
        { id: "req-3", ms: 340 },
        { id: "req-4", ms: 640 },
        { id: "req-5", ms: 1200 },
      ]}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `points` | `LatencyPoint[]` | `—` | Per-request points, oldest first. Empty renders nothing. |
| `label` | `string` | `"Latency"` | Header label. |
| `unit` | `string` | `"ms"` | Unit suffix for every readout. |
| `thresholds` | `{ fast?: number; slow?: number }` | `{ fast: 200, slow: 1000 }` | Tone boundaries (see Variants). Partial objects merge with the defaults. |
| `showPercentiles` | `boolean` | `true` | Show the p50/p95 header summary and dashed percentile markers. |
| `variant` | `"default" \| "quiet"` | `"default"` | Card chrome, or quiet (no border/background) for embedding in a surface. |
| `size` | `"sm" \| "md"` | `"md"` | Density of the card and plot height. |
| className | string | — | Merged after the component classes |

### Point fields

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | `—` | Stable point identity, e.g. a request id. |
| `ms` | `number` | `—` | Observed latency in `unit`. Negative values clamp to 0. |

## Variants

- `variant="quiet"` drops the card chrome so the strip can sit inside another surface.
- `size` adjusts density only; the summary semantics are identical at every size.
- Tones follow the thresholds, vivid like a neon instrument: emerald at or below `fast` (200), cobalt up to 2.5× `fast` (500), amber up to `slow` (1000), and rose above `slow`. The top dot of a peak (or rose) column carries a matching glow.
- Column heights scale to `max(max point, slow × 1.2)`, so a single slow spike never overflows the plot.

## Accessibility

- The plot exposes `role="img"` with an `aria-label` summarising the label, p50, p95, min, max and point count (`"Latency: p50 340ms, p95 1200ms, min 100ms, max 1200ms, 8 points"`).
- Dots, percentile lines and axis captions are decorative (`aria-hidden`); the header summary and aria-label carry the meaning in text.
- The mount stagger collapses under `prefers-reduced-motion` (`motion-reduce:transition-none`); the correct end state renders immediately.
- Readouts use `font-dotmatrix` with tabular figures; all other text stays `font-normal`.

## Do / Don't

- Do keep `points` honest and ordered oldest first — the strip reads left to right as time.
- Do restate p50/p95 in text (the header does) — never convey latency by colour alone.
- Don't animate `points` with timers inside the component; drive it from your own request state (see the example's "New sample" button).
