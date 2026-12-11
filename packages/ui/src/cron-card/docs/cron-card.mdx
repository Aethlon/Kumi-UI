# Cron Card

One scheduled job: its cron expression split into labelled dotmatrix fields (minute, hour, day, month, weekday), a human-readable summary, and next/last run times. An optional pause/resume button flips the enabled state.

## Installation

```bash
npx shadcn@latest add @kumi/cron-card
```

## Usage

```tsx
import { CronCard } from "@kumi/ui/cron-card"

export function CronDemo() {
  return (
    <CronCard
      label="nightly-report"
      expression="0 9 * * 1-5"
      human="Weekdays at 09:00"
      nextRun={new Date("2026-01-15T09:00:00")}
      onToggle={(enabled) => setEnabled(enabled)}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `expression` | `string` | — | Cron expression; five fields render as labelled cells, anything else as one chip |
| `label` | `string` | `"Cron job"` | Job name |
| `human` | `string` | — | Plain-language summary under the expression |
| `nextRun` / `lastRun` | `Date \| number \| string` | — | Shown as local `HH:MM` in dotmatrix |
| `enabled` | `boolean` | `true` | Drives the ENABLED/PAUSED badge |
| `onToggle` | `(enabled: boolean) => void` | — | Shows a pause/resume icon button when set |
| `variant` / `size` | `cva` | `default` / `md` | Card shell and padding |

## Accessibility

- The five-field expression carries an `aria-label` spelling out the whole expression.
- The toggle is a real `Button` with `aria-label="Pause <label>"` / `"Resume <label>"` and `aria-pressed`.

## Motion

- No decorative animation; hover/state transitions use the snappy ease and collapse under `prefers-reduced-motion`.

## When to use

- Cron registries, scheduler dashboards, CI cron overrides.

## When not to use

- A whole week of jobs — use `ScheduleView`; recurring runs without an expression — use `ScheduleCard`.

## Motion & interaction

The Enabled/Paused badge tweens on toggle (aria-pressed on the control); the expression dips in opacity while paused. Toggle target is at least 44px. All motion is eased tweens only and collapses to the instant end state under prefers-reduced-motion. The example autoplays its primary state change on a calm 2.6s loop, pauses on hover/focus, hands over permanently on interaction, and stays static under reduced motion.
