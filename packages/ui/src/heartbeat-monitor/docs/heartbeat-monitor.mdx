# Heartbeat Monitor

A liveness card for one worker or service: a pulse trace, a status dot and word, and the last beat time in dotmatrix. Scheduling (intervals, timers) belongs to the caller/example, not the component.

## Installation

```bash
npx shadcn@latest add @kumi/heartbeat-monitor
```

## Usage

```tsx
import { HeartbeatMonitor } from "@kumi/ui/heartbeat-monitor"

return (
  <HeartbeatMonitor
    title="worker-3"
    status="live"
    lastBeat="08:42:17"
    intervalLabel="EVERY 5S"
    beats={3}
  />
)
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `"Heartbeat"` | Service heading. |
| `label` | `string` | `"Heartbeat trace"` | Accessible label for the trace. |
| `status` | `HeartbeatStatus` | `"live"` | `live` / `stale` / `down`. |
| `lastBeat` | `string` | — | Last beat label, dotmatrix. |
| `intervalLabel` | `string` | — | Display-only interval label, e.g. `EVERY 5S`. |
| `beats` | `number` | `3` | Spikes in the trace, clamped 1–6. |
| `children` | `ReactNode` | — | Footer under the trace. |
| `variant` / `size` | cva | `default` / `md` | Chrome and padding. |

## Accessibility

- The trace is an `img` with a label; status is a printed word beside the dot, and the last beat is announced politely when it changes.

## Motion

- The trace plays a one-shot `s02-reveal` entrance and replays it when the beat count changes; it never loops.
- The status dot carries a calm `s02-breathe` only while `live` (state, not decoration); status word and last-beat stamp replay a short pop on change, and the trace stroke tweens its tone (`200ms`, `--ease-snappy`).
- Every animation collapses to its end state under `prefers-reduced-motion`.

## When to use

- Worker/service liveness widgets fed by an external heartbeat probe.

## When not to use

- A bare animated ECG trace — use `heartbeat-line`.
