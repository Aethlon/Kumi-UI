# Worker panel

Worker detail panel: identity, current task with progress, a telemetry strip, capability badges and pause/resume control.

## Installation

```bash
npx shadcn@latest add @kumi/worker-panel
```

## Usage

```tsx
import { WorkerPanel } from "@kumi/ui/worker-panel"

export default function Demo() {
  return (
    <WorkerPanel
      worker={{
        name: "Builder",
        role: "Implementation",
        status: "running",
        task: { title: "Wire the theme toggles", progress: 62, elapsed: "03:12" },
        metrics: [{ label: "Steps", value: "3 / 5" }],
        capabilities: ["TypeScript"],
      }}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `worker` | `WorkerPanelWorker` | — | Name, role, status, current task, metrics, capabilities |
| `worker.task` | `{ title, detail?, progress?, elapsed? }` | — | Current task; omit for the ready-for-assignment state |
| `paused` / `defaultPaused` | `boolean` | `false` | Controlled or initial paused state (status reads "Paused") |
| `onPausedChange` | `(paused: boolean) => void` | — | Fired by Pause/Resume |
| `onViewTask` | `(task) => void` | — | Shows the "View task" action when a task exists |
| `onAssignTask` | `(worker) => void` | — | Shows "Assign task" in the empty state |
| `variant` | `default \| quiet` | `default` | Card surface or borderless |
| `children` | `ReactNode` | — | Extra actions beside Pause/Resume |

## Accessibility

- Pause/Resume is a real button with `aria-pressed`; the status pill carries state in text.
- Progress uses the shared `Progress` track with an accessible label naming the worker.
- `prefers-reduced-motion` collapses transitions via token choreography.

## Motion

- The panel's blocks stagger in once on mount; task ↔ empty swaps crossfade with a 240ms item-in tween.
- The progress fill tweens its width over 500ms with `--ease-smooth`, and the percent rolls on change.
- Pause/Resume pops its icon and swaps the label with a live-region announcement; buttons keep 44px touch targets below `sm`.
- Nothing loops except the running AgentMark twinkle, which parks under `prefers-reduced-motion`.

## When to use

- One selected worker's detail view next to a roster or queue.

## When not to use

- Scanning many workers at once — use `worker-row` per row instead.

## Related

- [`worker-row`](#/docs/worker-row) — Worker row
- [`worker-status`](#/docs/worker-status) — Worker status
