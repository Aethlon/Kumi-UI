# Liveness Meter

A single-service liveness percentage: big dotmatrix value, a meter bar with a threshold tick, and a derived Live / Degraded / Down word. Reuses the `progress` track primitives so the bar matches the rest of the system.

## Installation

```bash
npx shadcn@latest add @kumi/liveness-meter
```

## Usage

```tsx
import { LivenessMeter } from "@kumi/ui/liveness-meter"

return (
  <LivenessMeter
    label="API liveness"
    value={98}
    threshold={95}
    description="Share of successful probes over the last 5 minutes."
  />
)
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"Liveness"` | Meter label (also the `aria-label`). |
| `value` | `number` | — | Liveness %, clamped 0–100. |
| `threshold` | `number` | `95` | At/above = Live; at/above half = Degraded; below = Down. |
| `description` | `string` | — | Supporting copy under the meter. |
| `children` | `ReactNode` | — | Footer under the description. |
| `variant` / `size` | cva | `default` / `md` | Chrome and padding. |

## Accessibility

- Exposes `role="meter"` with a valuetext spelling out value, state word, and threshold; the tone word is printed, never colour alone.

## Motion

- The fill width tweens over `500ms` with `--ease-smooth` (tone colour changes over `200ms` `--ease-snappy`) and the threshold tick slides to its new position with the same curve.
- The big value and the Live / Degraded / Down word replay a short pop when they change, so the delta is visible rather than silent.
- All of it is disabled under reduced motion, where the final value, fill and tick still render.

## When to use

- Probe success-rate widgets and SLO burn gauges.

## When not to use

- Multi-service overviews — use `health-panel`; a single composite score — use `health-score`.
