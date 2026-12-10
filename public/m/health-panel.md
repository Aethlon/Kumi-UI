# Health Panel

A services health grid: one tile per service with a status icon and badge, latency and uptime in dotmatrix, and a healthy-count summary. Tiles stay two-across down to phone widths.

## Installation

```bash
npx shadcn@latest add @kumi/health-panel
```

## Usage

```tsx
import { HealthPanel } from "@kumi/ui/health-panel"

return (
  <HealthPanel
    services={[
      { id: "api", name: "API", status: "healthy", latencyMs: 42, uptime: "99.98%" },
      { id: "db", name: "Database", status: "degraded", latencyMs: 187 },
    ]}
  />
)
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `"Service health"` | Panel heading. |
| `services` | `ServiceHealth[]` | `[]` | `id`, `name`, `status` (`healthy`/`degraded`/`down`/`maintenance`), `latencyMs?`, `uptime?`. |
| `children` | `ReactNode` | — | Footer under the grid. |
| `variant` / `size` | cva | `default` / `md` | Chrome and padding. |

## Accessibility

- Every tile pairs its icon with a printed status word; the healthy count is announced politely.

## Motion

- Service tiles cascade in on mount (`s02-list-in`, stagger capped at ~300ms) and settle to the final layout; nothing loops.
- Status icons and badges tween their tone (`200ms`, `--ease-snappy`) when a service changes state; the healthy count and attention badge replay a short pop on change.
- Tiles carry a quiet hover/focus-within hairline lift; every animation collapses to its end state under `prefers-reduced-motion`.

## When to use

- Fleet/service health overviews in ops dashboards.

## When not to use

- A single composite score — use `health-score`; probe success rate — use `liveness-meter`.
