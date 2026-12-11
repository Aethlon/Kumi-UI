# KPI chart

Dual-series telemetry chart with interactive crosshair scrubbing. Data display components present structured values, status, and charts for reading.

## Installation

```bash
npx shadcn@latest add @kumi/kpi-chart
```

## Usage

```tsx
import { KpiChart } from "@/components/ui/kpi-chart"

export default function KpiChartDemo() {
  return (
    <KpiChart
      points={[
        { label: "Mon", current: 1820, previous: 1640 },
        { label: "Tue", current: 2140, previous: 1790 },
        { label: "Wed", current: 2490, previous: 1920 },
        { label: "Thu", current: 2380, previous: 2050 },
        { label: "Fri", current: 2910, previous: 2210 },
        { label: "Sat", current: 3120, previous: 2420 },
        { label: "Sun", current: 3480, previous: 2680 },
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
- On mount the current series draws once (300ms `stroke-dashoffset`, `--ease-smooth`) and the previous series fades in behind it; reduced motion renders the final paths instantly.
- Scrubbing works by pointer, touch drag (vertical scrolling still passes through), and keyboard: the plot is a focusable slider — `ArrowLeft`/`ArrowRight` step, `Home`/`End` jump — with the active value restaging via `s02-pop-in`.
- The delta pairs its emerald/rose trend icon with a printed `+`/`−` figure and a screen-reader direction word, never colour alone.
- The example alternates weekly/monthly series every 2.6s, pauses on hover/focus, and hands over permanently on the first scrub.
- Loading placeholders shimmer quietly — motion signals waiting, it never decorates.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- Dashboards, tables and status readouts.
- Data text (IDs, values, timestamps) always in the mono face.

## When not to use

- For interactive editing — tables are for reading; edit in place via forms.

## Related

- [`metering-chart`](#/docs/metering-chart) — Metering chart
- [`stat-card`](#/docs/stat-card) — Stat card
