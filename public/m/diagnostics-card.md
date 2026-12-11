# Diagnostics Card

A health-check list with pass/warn/fail results, a summary count, and a **Run checks** control that replays the pending state before settling on the supplied results.

## Installation

```bash
npx shadcn@latest add @kumi/diagnostics-card
```

## Usage

```tsx
import { DiagnosticsCard } from "@kumi/ui/diagnostics-card"

return (
  <DiagnosticsCard
    checks={[
      { id: "api", label: "API reachable", status: "pass", detail: "42 ms" },
      { id: "queue", label: "Queue depth", status: "warn", detail: "128 jobs waiting" },
    ]}
  />
)
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `"Diagnostics"` | Card heading. |
| `checks` | `DiagnosticCheck[]` | sample checks | `id`, `label`, `status` (`pass`/`fail`/`warn`/`pending`), `detail?`. |
| `runDurationMs` | `number` | `650` | Pending duration for a run. |
| `onRunComplete` | `(checks) => void` | — | Fires when a run settles. |
| `disabled` | `boolean` | `false` | Blocks the run control. |
| `children` | `ReactNode` | — | Footer under the list. |
| `variant` / `size` | cva | `default` / `md` | Chrome and padding. |

## Accessibility

- Every row pairs its icon with a printed status word; the summary (`3 PASS · 1 WARN · 0 FAIL`) is announced politely.
- While running, rows read `Pending` and the run button is disabled with a spinning indicator that is still under reduced motion.

## Motion

- The pending spinner uses `animate-spin` with `motion-reduce:animate-none`; the run timer always cleans up on unmount.

## When to use

- Readiness / health panels fed by real probe results.

## When not to use

- Live streaming values — use `telemetry-card` or `telemetry-strip`.

## Interaction upgrade

- Check rows stage in with `s02-list-in`; icons and status words tween colour when a run settles; the run control is a 44px target with press feedback. The example autoplays improving check scenarios every 2.6s and hands over on interaction.
