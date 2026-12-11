# List

Structured item collection with interactive rows. Data display components present structured values, status, and charts for reading.

## Installation

```bash
npx shadcn@latest add @kumi/list
```

## Usage

```tsx
import { List, ListItem } from "@kumi/ui/list"

export default function ListDemo() {
  return (
    <div className="w-full max-w-sm rounded-2xl bg-card p-2 shadow-[var(--shadow-card)]">
      <List>
        <ListItem
          active
          title="Relay 0420"
          description="Primary uplink · 08:41:32"
          leading={<Pulse weight="light" />}
          trailing={<StatusIndicator status="online" showLabel={false} />}
        />
        <ListItem
          title="Settings"
          description="Workspace preferences"
          leading={<Gear weight="light" />}
          onClick={() => undefined}
        />
      </List>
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
- Rows enter once on mount with the shared `s02-list-in` stagger (capped at 290ms). Clickable rows are at least 44px tall, tint on hover, focus and press (`active:bg-accent`), and expose `data-active` alongside `aria-current`; the brand marker bar sweeps in with the smooth ease when a row becomes active.
- The example rotates the active row every 2.6s, pauses on hover/focus, and hands over permanently on the first row selection.
- Loading placeholders shimmer quietly — motion signals waiting, it never decorates.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- Dashboards, tables and status readouts.
- Data text (IDs, values, timestamps) always in the mono face.

## When not to use

- For interactive editing — tables are for reading; edit in place via forms.

## Related

- [`data-table`](#/docs/data-table) — Data table
- [`notification-stack`](#/docs/notification-stack) — Notification stack
