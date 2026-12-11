# Sunburst chart

Two-level concentric ring chart with hover isolation. Data display components present structured values, status, and charts for reading.

## Installation

```bash
npx shadcn@latest add @kumi/sunburst-chart
```

## Usage

```tsx
import { SunburstChart } from "@kumi/ui/sunburst-chart"

export default function SunburstChartDemo() {
  return (
    <SunburstChart
      title="Requests by surface, last 7 days"
      data={[
        {
          label: "Chat",
          value: 4200,
          children: [
            { label: "Composer sends", value: 2100 },
            { label: "Threads", value: 1400 },
            { label: "Search", value: 700 },
          ],
        },
        {
          label: "Agents",
          value: 2600,
          children: [
            { label: "Runs", value: 1500 },
            { label: "Tool calls", value: 700 },
            { label: "Reviews", value: 400 },
          ],
        },
        {
          label: "Files",
    // …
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

## Interaction

- Segments fade in once on mount with a capped stagger. Hovering or focusing a legend row isolates its branch, exposes data-highlighted on the root, and the legend always prints label, value and share.

## When to use

- Dashboards, tables and status readouts.
- Data text (IDs, values, timestamps) always in the mono face.

## When not to use

- For interactive editing — tables are for reading; edit in place via forms.

## Related

- [`project-card`](#/docs/project-card) — Project card
- [`setup-guide`](#/docs/setup-guide) — Setup guide
