# Clock Display

Live wall clock in the dotmatrix telemetry face, with an optional date line and locale / time-zone control. Pass `now` to pin it to a fixed moment.

## Installation

```bash
npx shadcn@latest add @kumi/clock-display
```

## Usage

```tsx
import { ClockDisplay } from "@kumi/ui/clock-display"

export function ClockDisplayDemo() {
  return <ClockDisplay label="Ops wall clock" timeZone="UTC" locale="en-GB" />
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"Local time"` | Heading above the time |
| `now` | `Date \| number \| string` | — | Fixed moment; disables ticking |
| `showSeconds` | `boolean` | `true` | Render seconds |
| `showDate` | `boolean` | `true` | Render the date line |
| `hour12` | `boolean` | `false` | 12-hour clock with AM/PM |
| `locale` / `timeZone` | `string` | — | `Intl.DateTimeFormat` options |
| `intervalMs` | `number` | `1000` | Refresh cadence while live |
| `variant` / `size` | `cva` | `default` / `md` | Card shell and time size |

## Accessibility

- Root carries `role="timer"` with a spoken label (“Local time: Thu 15 Jan 2026, 08:42:30”) that is not announced live on every tick.
- The interval is cleaned up on unmount; a pinned `now` never ticks.

## Motion

- Text swaps once per cadence; nothing animates continuously, so `prefers-reduced-motion` is inherently honoured.

## When to use

- Status bars, ops walls, session headers.

## When not to use

- For elapsed or remaining time — use `TimerDisplay` or `Countdown`.

## Interaction

- A printed Live/Fixed word sits beside its indicator dot (emerald breathing dot only while live), so state never reads by colour alone. A pinned `now` renders `data-fixed` and never ticks.
