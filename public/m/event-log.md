# Event log

Historical event rows with level filters and text search. Developer components surface IDE-style content such as files, diffs, terminals, and logs.

## Installation

```bash
npx shadcn@latest add @kumi/event-log
```

## Usage

```tsx
import { EventLog } from "@kumi/ui/event-log"

export default function EventLogDemo() {
  return (
    <EventLog
      entries={[
        { id: "e1", time: "08:42:11", level: "info", source: "billing", message: "invoice.paid settled" },
        { id: "e2", time: "08:41:52", level: "error", source: "api", message: "POST /v1/webhooks returned 500" },
      ]}
    />
  )
}
```

## API

- `entries` — `{ id, time, level, message, source? }[]`. `level` is `info | warning | error | debug`.
- `title` — string. Default `"Event log"`.
- `density` — `"comfortable" | "compact"`.
- `className` — string. Additional classes merged onto the root element.
- Native props — standard HTML attributes for the container element are forwarded.

Filtering is internal: the level segmented control and the search field narrow the visible rows, and the counter reports `visible OF total`.

## Accessibility

- Rows live in `role="log"`; level is text (INFO/WARN/ERROR/DEBUG), never colour alone.
- Search and filter controls are labelled and keyboard reachable.
- Keyboard: `Tab` through search, then the level group; arrows move within the group.

## Motion

- Transitions are eased tweens only — never spring physics.
- `prefers-reduced-motion` is honoured globally.

## When to use

- Browsing recorded history by level or keyword.

## When not to use

- Watching a feed arrive live — use `event-stream`.

## Related

- [`event-stream`](#/docs/event-stream) — Event stream
- [`log-viewer`](#/docs/log-viewer) — Log viewer

## Interaction notes

- Entries stagger in on mount, the log scrolls internally with overscroll containment, messages wrap to two lines at 390px, and level colour always pairs with a printed level word. The example streams entry sets every 2.6s.
- Living example: a calm deterministic 2.6s loop of the primary state change, paused on hover/focus, handed over permanently on interaction, timers cleaned up on unmount, and static under prefers-reduced-motion.
