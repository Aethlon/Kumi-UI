# Fan-out grid

Parallel worker cell grid showing completion, retries, and failures. Each cell is a pressable shard; the detail row repeats the inspected shard's status in words.

## Installation

```bash
npx shadcn@latest add @kumi/fan-out-grid
```

## Usage

```tsx
import { FanOutGrid, type FanOutTask } from "@kumi/ui/fan-out-grid"

<FanOutGrid tasks={TASKS} cost="$0.24" eta="9s left" />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tasks` | `FanOutTask[]` | - | `id`, `label`, `status`, optional `worker` and `duration` |
| `title` / `subtitle` | string | `"Worker fan-out"` | Header copy |
| `cost` / `eta` | string | `"$0.18"` / `"14s left"` | Telemetry values |
| `showTelemetry` | boolean | `true` | Show the done/running/failed/cost strip |
| `className` | string | - | Merged after the component classes |

## Accessibility

- Each cell is a native button named `<label>: <status>` with `aria-pressed`; the detail row repeats the status word.
- Status hues are paired with words: emerald done, sky running (live, breathing), amber retrying, rose failed, muted queued; the selected cell uses a brand ring.
- Cells are 44px tall on touch screens and 28px from `sm` up, and the grid never overflows at 390px.

## Motion

- Cells stagger once on mount; background, ring and scale ease at 200ms (`--ease-snappy`); the detail row re-reveals on selection.
- The example moves the running shard every ~2.6s, pauses on hover/focus, hands over on interaction, and parks under `prefers-reduced-motion`.

## Related

- [`handoff-relay`](#/docs/handoff-relay) - Sequential relay across roles
- [`handoff-swimlanes`](#/docs/handoff-swimlanes) - Handoffs laid out across lanes
