# Build Status Card

A CI pipeline card: overall build status, branch and commit meta, total duration, a progress bar, and per-step results with a retry action on failure.

## Installation

```bash
npx shadcn@latest add @kumi/build-status-card
```

## Usage

```tsx
import { BuildStatusCard } from "@kumi/ui/build-status-card"

return (
  <BuildStatusCard
    title="CI build"
    branch="main"
    commit="a13f9c2"
    status="passed"
    duration="3m 12s"
    steps={[
      { id: "install", label: "Install dependencies", status: "passed", duration: "42s" },
      { id: "test", label: "Run tests", status: "passed", duration: "1m 04s" },
    ]}
  />
)
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `"Build"` | Card heading. |
| `branch` | `string` | — | Branch name in the meta line. |
| `commit` | `string` | — | Short sha, rendered in dotmatrix. |
| `status` | `BuildStatus` | — | `queued` / `running` / `passed` / `failed` / `canceled`. |
| `duration` | `string` | — | Total duration, dotmatrix. |
| `steps` | `BuildStep[]` | `[]` | `id`, `label`, `status` (`pending`/`running`/`passed`/`failed`/`skipped`), `duration?`. |
| `onRetry` | `() => void` | — | Shows **Retry build** on failed/canceled builds. |
| `disabled` | `boolean` | `false` | Disables retry. |
| `children` | `ReactNode` | — | Footer under the step list. |
| `variant` / `size` | cva | `default` / `md` | Chrome and padding. |

## Accessibility

- Status is always printed as a word, never colour alone; the progress bar exposes `progressbar` values and the step count is announced politely.
- The running step spinner collapses under `prefers-reduced-motion` (`motion-reduce:animate-none`).

## Motion

- The progress fill grows from zero to its value on mount and tweens on later changes (`--ease-smooth`, 500ms); it is disabled under reduced motion.
- Step rows cascade in at 40ms intervals (capped at 280ms) and status icons/words tween their tone. The retry action stages in with the same reveal.
- Retry keeps a 44px touch target on coarse pointers (`min-h-11`), tightening to the compact size from `sm` up.

## When to use

- CI / pipeline run summaries in deploy dashboards and agent workbenches.

## When not to use

- Single-step job state — use `deploy-card` or `run-controls`.
