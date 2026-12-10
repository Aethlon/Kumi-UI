# Log Table

Timestamped log lines with per-level badges. Data display components present structured values, status, and charts for reading.

## Installation

```bash
npx shadcn@latest add @kumi/log-table
```

## Usage

```tsx
import { LogTable, type LogEntry, type LogLevel } from "@/components/ui/log-table"



const ENTRIES: LogEntry[] = [
  { id: "l1", time: "10:01:04.812", level: "info", source: "relay/m2", message: "Zone profile loaded (8 zones, soak 142s)." },
  { id: "l2", time: "10:01:05.104", level: "debug", source: "relay/m2", message: "Thermocouple sampling at 4 Hz." },
  { id: "l3", time: "10:02:41.557", level: "warn", source: "conveyor", message: "Belt speed drift +2.3% against profile." },
  { id: "l4", time: "10:03:02.090", level: "error", source: "press/9", message: "Die temperature below threshold; cycle held." },
  { id: "l5", time: "10:03:19.664", level: "info", source: "press/9", message: "Die recovered to 181.4 \u00b0C; cycle resumed." },
]

const LEVELS: { id: LogLevel | "all"; label: string }[] = [
  { id: "all", label: "All levels" },
  { id: "warn", label: "Warn + above" },
  { id: "error", label: "Errors only" },
]

export function LogTableExample() {
  const [level, setLevel] = useState<LogLevel | "all">("all")
  const visible =
    level === "all" ? ENTRIES
    : level === "warn" ? ENTRIES.filter((entry) => entry.level === "warn" || entry.level === "error")
    : ENTRIES.filter((entry) => entry.level === "error")
  return (
    <div className="flex w-full max-w-full flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by level">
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

## When to use

- Dashboards, tables and status readouts.
- Data text (IDs, values, timestamps) always in the mono face.

## When not to use

- For interactive editing — tables are for reading; edit in place via forms.

## Related

- [`map-view`](#/docs/map-view) — Map View
- [`matrix-table`](#/docs/matrix-table) — Matrix Table
