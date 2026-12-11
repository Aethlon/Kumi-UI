# Event Calendar

Kumi Event Calendar component. Data display components present structured values, status, and charts for reading.

## Installation

```bash
npx shadcn@latest add @kumi/event-calendar
```

## Usage

```tsx
import { EventCalendar } from "@kumi/ui/event-calendar"

export default function EventCalendarDemo() {
  return (
    <EventCalendar
      events={[
        { date: iso(0), title: "Relay maintenance window", time: "03:00" },
        { date: iso(0), title: "Run #2048 review", time: "09:30" },
        { date: iso(2), title: "Deploy REV 2.5.0", time: "14:00" },
        { date: iso(5), title: "Telemetry audit", time: "10:00" },
      ]}
    />
  )
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- IDs, timestamps and numbers use the mono (dotmatrix) face with tabular figures.
- Status is always paired with text — a dot or bar alone is not accessible.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Icon-only controls carry an aria-label, and state is never conveyed by color alone.
- Keyboard: `Tab` — Move to interactive cells and controls.

## Motion

- Row hovers and value changes transition colors at duration-micro; numbers never animate layout.
- Loading placeholders shimmer quietly — motion signals waiting, it never decorates.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- Dashboards, tables and status readouts.
- Data text (IDs, values, timestamps) always in the mono face.

## When not to use

- For interactive editing — tables are for reading; edit in place via forms.

## Related

- [`funnel-chart`](#/docs/funnel-chart) — Funnel Chart
- [`gantt-chart`](#/docs/gantt-chart) — Gantt Chart

## Interaction upgrade

- Day and month controls are 44px targets with press feedback; today carries `aria-current="date"`, the root exposes `data-selected`, and the event list restages with `s02-list-in` per selection. The example autoplays day selection every 2.6s until interacted with.
