# Event stream

Live append-only event list with pause, emit and clear controls. Developer components surface IDE-style content such as files, diffs, terminals, and logs.

## Installation

```bash
npx shadcn@latest add @kumi/event-stream
```

## Usage

```tsx
import { EventStream } from "@kumi/ui/event-stream"

export default function EventStreamDemo() {
  return (
    <EventStream
      defaultEvents={[{ id: "1", title: "Deploy finished", time: "08:42", kind: "success" }]}
      sampleEvents={[{ id: "2", title: "invoice.paid", time: "08:43", kind: "event" }]}
    />
  )
}
```

## API

- `events` — `StreamEvent[]`. Controlled list; when omitted the stream owns its state.
- `defaultEvents` — seed events for uncontrolled use.
- `sampleEvents` — events cycled by the Emit button and by `autoAppend`.
- `autoAppend` — boolean. Append a sample every `intervalMs`. Off when the user prefers reduced motion.
- `intervalMs` — number. Auto-append cadence. Default `2600`.
- `title` — string. Default `"Live events"`.
- `maxItems` — number. Newest events kept. Default `40`.
- `onClear` — `() => void`. Called instead of clearing when controlled.
- `density` — `"comfortable" | "compact"`.
- `className` — string. Additional classes merged onto the root element.

A `StreamEvent` is `{ id, title, time, kind?, source? }` with `kind` one of `info | success | warning | error | event`.

## Accessibility

- The list has `role="log"` and `aria-live="polite"` so appends are announced.
- Pause/Resume is a toggle button (`aria-pressed`); Clear is disabled when empty.
- Auto-append and the live pulse stop under `prefers-reduced-motion`.
- Keyboard: `Tab` reaches Emit, Pause/Resume and Clear in order.

## Motion

- The live dot pulses quietly; transitions are eased tweens only.
- `prefers-reduced-motion` is honoured globally, so motion collapses for users who request it.

- New rows pop in with an eased tween, the live dot breathes (calm pulse) while streaming, and the count ticks visibly when events append. The example autoplays new events every 2.6s, pauses on hover/focus, and hands over permanently on first interaction.

## When to use

- Tail-following a feed while a job, deploy or subscription runs.

## When not to use

- Historical, filterable records — use `event-log` instead.

## Related

- [`event-card`](#/docs/event-card) — Event card
- [`event-log`](#/docs/event-log) — Event log
