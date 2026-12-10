# Watchdog Panel

A passive monitoring list: each watchdog check with its last result, last-run time, and expected interval, plus a healthy/degraded/down counts summary and an optional per-row **Check now** action.

## Installation

```bash
npx shadcn@latest add @kumi/watchdog-panel
```

## Usage

```tsx
import { WatchdogPanel } from "@kumi/ui/watchdog-panel"

return (
  <WatchdogPanel
    checks={[
      { id: "api", label: "API health", status: "healthy", lastRun: "08:42", interval: "every 30s" },
      { id: "db", label: "Database", status: "degraded", lastRun: "08:41", detail: "Replica lag 41s" },
    ]}
    onCheckNow={(id) => recheck(id)}
  />
)
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `"Watchdog"` | Panel heading. |
| `checks` | `WatchdogCheck[]` | `[]` | `id`, `label`, `status` (`healthy`/`degraded`/`down`/`unknown`), `lastRun?`, `interval?`, `detail?`. |
| `onCheckNow` | `(id) => void` | — | Shows a per-row **Check now** button. |
| `disabled` | `boolean` | `false` | Disables Check now. |
| `children` | `ReactNode` | — | Footer under the list. |
| `variant` / `size` | cva | `default` / `md` | Chrome and padding. |

## Accessibility

- Every status pairs an icon with a printed word; the counts summary is announced politely.

## Motion

- Check rows stagger in once on mount; status changes pop the icon and tween its colour, and the counts summary rolls in with a 240ms tween.
- Hover/press transitions use `--ease-snappy` only; the running state is the only loop, and it parks under `prefers-reduced-motion`.

## When to use

- Service watchdog / synthetic-check dashboards fed by a scheduler.

## When not to use

- One-off diagnostic runs — use `diagnostics-panel-pro`.
