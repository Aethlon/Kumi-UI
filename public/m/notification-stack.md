# Notification stack

Toast cards fanned in a deck — dismiss the front to reveal the next. Data display components present structured values, status, and charts for reading.

## Installation

```bash
npx shadcn@latest add @kumi/notification-stack
```

## Usage

```tsx
import { NotificationStack, type NotificationStackItem } from "@kumi/ui/notification-stack"

export default function NotificationStackDemo() {
  const [stackKey, setStackKey] = React.useState(0)
  const [lastDismissed, setLastDismissed] = React.useState<string | null>(null)

  return (
    <div className="grid gap-4">
      <NotificationStack
        key={stackKey}
        defaultItems={ITEMS}
        onDismiss={(item) => setLastDismissed(item.title)}
      />
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="outline" size="sm" onClick={() => setStackKey((k) => k + 1)}>
          Reset stack
        </Button>
        <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
          {lastDismissed ? `DISMISSED: ${lastDismissed.toUpperCase()}` : "NOTHING DISMISSED"}
        </p>
      </div>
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

- [`sunburst-chart`](#/docs/sunburst-chart) — Sunburst chart
- [`project-card`](#/docs/project-card) — Project card
