# Status Matrix

Uptime-style matrix for developer dashboards — one row per service, one small cell per period, with an uptime readout per row and tone-coded operational, degraded, down and no-data periods.

## When to use

- Use it to show recent health history for several services at a glance (API, auth, billing, workers).
- Do not use it for a single service's live state (use a status pill), or for animated run progress (use Batch Progress).

## Install

Registry (copy-in source):

```bash
npx shadcn@latest add @kumi/status-matrix
```

Or from npm, bundled with types and the token stylesheet:

```bash
npm install @aethlon/kumi-ui
```

## Usage

```tsx
import { StatusMatrix } from "@kumi/ui/status-matrix"

export function ServicesCard() {
  return (
    <StatusMatrix
      title="Service status"
      rows={[
        {
          id: "api",
          name: "API",
          uptime: "99.9%",
          cells: ["ok", "ok", "degraded", "ok", "down", "ok"],
        },
        {
          id: "auth",
          name: "Auth",
          uptime: "99.95%",
          cells: ["ok", "ok", "ok", "ok", "ok", "ok"],
        },
      ]}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `rows` | `StatusMatrixRow[]` | `—` | Service rows to render. Empty renders a "No services to show" state. |
| `title` | `string` | `—` | Header title above the rows. |
| `showLegend` | `boolean` | `true` | Legend row of state labels under the matrix. |
| `variant` | `"default" \| "quiet"` | `"default"` | Card chrome, or quiet (no border/background) for embedding in a surface. |
| `size` | `"sm" \| "md"` | `"md"` | Density of the card and row spacing. |
| className | string | — | Merged after the component classes |

### Row fields

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | `—` | Stable row identity. |
| `name` | `string` | `—` | Service name shown at the left of the row. |
| `uptime` | `string` | `—` | Uptime readout shown at the right of the row, e.g. `"99.9%"`. |
| `cells` | `StatusCellState[]` | `—` | One cell per period, oldest first. The header range label derives from the first row's length. |

### Cell states

| State | Tone | Legend label |
| --- | --- | --- |
| `"ok"` | Emerald | Operational |
| `"degraded"` | Amber | Degraded |
| `"down"` | Rose | Outage |
| `"nodata"` | Muted track | No data |

## Variants

- `variant="quiet"` drops the card chrome so the matrix can sit inside another surface.
- `size` adjusts density only; the cell tones are identical at every size.
- Cell tones are purposeful telemetry signals only: emerald for operational, amber for degraded, rose for outage, and the muted track for no data.

## Accessibility

- The whole matrix is a single `role="img"` whose `aria-label` summarises every service with its uptime, backed by a visually hidden list restating each service's uptime over its periods — meaning never rides on colour alone.
- Each cell carries a `title` of the form `"<name> · period <i> · <status>"` for a hover readout.
- The legend swatches are decorative (`aria-hidden`); their text labels carry the meaning.
- Cell tone transitions collapse under `prefers-reduced-motion` (`motion-reduce:transition-none`); the correct end state renders immediately.
- Uptime readouts use the dotmatrix face with tabular figures; all other text stays `font-normal`.

## Do / Don't

- Do keep `cells` honest and ordered oldest first — the first row sets the "Last N periods" range label.
- Do restate outages in text (uptime readout, legend, accessible summary), never by colour alone.
- Don't slice rows to different lengths inside one matrix; align every row to the same periods.
- Don't animate cells with timers in the component; drive them from your own monitoring state (see the example's Simulate incident button).
