# Event Table

Domain event stream rows with kind badges and summaries. Data display components present structured values, status, and charts for reading.

## Installation

```bash
npx shadcn@latest add @kumi/event-table
```

## Usage

```tsx
import { EventTable, type StreamEvent } from "@/components/ui/event-table"



const QUEUE: StreamEvent[] = [
  { id: "v4", time: "10:12:40", kind: "message", title: "Comment added on atlas-web", actor: "s.rana" },
  { id: "v5", time: "10:15:02", kind: "deploy", title: "Release v2.4.2 promoted", actor: "deploy-bot", detail: "8 services \u00b7 0 rollbacks" },
  { id: "v6", time: "10:18:37", kind: "deleted", title: "Legacy feature flag removed", actor: "m.osman" },
]

export function EventTableExample() {
  const [events, setEvents] = useState<StreamEvent[]>([
    { id: "v1", time: "09:58:11", kind: "created", title: "Project atlas-web created", actor: "jenit@aethlon.dev" },
    { id: "v2", time: "10:01:45", kind: "updated", title: "Budget updated to $12,400", actor: "s.rana", detail: "Q1 \u2192 Q2 plan" },
    { id: "v3", time: "10:07:29", kind: "system", title: "Nightly reconciliation finished", detail: "1,284 rows checked" },
  ])
  const next = QUEUE[events.length - 3]
  return (
    <div className="flex w-full max-w-full flex-col gap-3">
      <div>
        <button
          type="button"
          disabled={!next}
          onClick={() => next && setEvents((current) => [...current, next])}
          className={cn(
            "rounded-lg bg-primary px-3 py-1.5 text-sm font-normal text-primary-foreground transition-colors duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none",
          )}
        >
          {next ? "Append stream event" : "Stream complete"}
        </button>
      </div>
      <EventTable events={events} caption="atlas-web activity" />
    </div>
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

- [`expandable-rows`](#/docs/expandable-rows) — Expandable Rows
- [`export-table`](#/docs/export-table) — Export Table

## Interaction upgrade

- Body rows stage in with `s02-list-in` whenever the stream length changes; kind badges pair reactive hues with printed kind words. The example autoplays appending a calm 2.6s event stream (then resets) and hands over on interaction.
