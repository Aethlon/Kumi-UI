# Run detail

Run summary surface: title and status, summary copy, an optional progress track, a telemetry meta grid (started, duration, steps, tokens, cost, model, environment) and a failure callout.

## Installation

```bash
npx shadcn@latest add @kumi/run-detail
```

## Usage

```tsx
import { RunDetail } from "@kumi/ui/run-detail"

export default function Demo() {
  return (
    <RunDetail
      run={{
        id: "#4821",
        title: "Theme toggles wiring",
        status: "running",
        summary: "Wiring the theme toggles into settings.",
        progress: 62,
        startedAt: "08:42",
        duration: "03:12",
        steps: "3 / 5",
        tokens: 18420,
      }}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `run` | `RunDetailRun` | — | Title, status, summary, progress and meta fields; only set fields render in the grid |
| `run.error` | `string` | — | Failure detail shown when `status` is `failed` |
| `variant` | `default \| quiet` | `default` | Card surface or borderless |
| `children` | `ReactNode` | — | Footer content under the meta grid |

## Accessibility

- Progress exposes an accessible label naming the run; meta values are dotmatrix text, not colour alone.
- The failure callout uses `role="alert"` with an icon plus the word "failed" in text.
- The meta grid collapses to two columns at small widths; motion stops under reduced motion.

## When to use

- The detail pane paired with `run-list` or under a `run-header`.

## When not to use

- Live step-by-step execution — use a timeline or activity stream instead.

## Related

- [`run-list`](#/docs/run-list) — Run list
- [`run-header`](#/docs/run-header) — Run header

## Motion

- The progress percentage pops on change, the telemetry strip reveals once, and the failure callout stages in rather than snapping.
- Status changes replay the worker-status indicator tween; the progress fill eases to its new width.
- Reduced motion renders the final state with all animation collapsed.
