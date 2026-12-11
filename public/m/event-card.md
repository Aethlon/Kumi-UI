# Event card

A single event with kind icon, title, description and timestamp. Developer components surface IDE-style content such as files, diffs, terminals, and logs.

## Installation

```bash
npx shadcn@latest add @kumi/event-card
```

## Usage

```tsx
import { EventCard } from "@kumi/ui/event-card"

export default function EventCardDemo() {
  return (
    <EventCard
      kind="success"
      title="Deploy finished"
      description="kumi-web@1.4.2 is live in eu-west-1"
      time="08:42"
      meta="deploy_8821"
    />
  )
}
```

## API

- `title` — string. Event title (regular weight).
- `description` — string. Optional one-line summary.
- `time` — string. Timestamp in dotmatrix.
- `kind` — `"info" | "success" | "warning" | "error" | "event"`. Icon and tint. Default `"event"`.
- `meta` — string. Optional mono identifier under the description.
- `selected` — boolean. Brand ring when the row is the active selection.
- `onClick` — `() => void`. When set the card renders as a keyboard-focusable button.
- `density` — `"comfortable" | "compact"`.
- `className` — string. Additional classes merged onto the root element.

## Accessibility

- Kind is conveyed by the visible label, not colour alone; the icon is decorative (`aria-hidden`).
- Clickable cards are real buttons with a focus-visible ring and `aria-pressed` for selection.
- Keyboard: `Tab` then `Enter`/`Space` activates a clickable card.

## Motion

- Hover is a 200ms eased colour tween (`--ease-snappy`); no spring physics.
- `prefers-reduced-motion` is honoured globally.

## When to use

- Activity feeds, alert lists and timeline rows where each event stands alone.

## When not to use

- Dense log tables — use `event-log` or `log-viewer` for rows with filters.

## Related

- [`event-stream`](#/docs/event-stream) — Event stream
- [`event-log`](#/docs/event-log) — Event log

## Interaction notes

- Interactive cards are 44px targets with hover/focus/press states and a printed selected word; descriptions clamp to two lines instead of truncating on small screens. The example moves selection every 2.6s.
- Living example: a calm deterministic 2.6s loop of the primary state change, paused on hover/focus, handed over permanently on interaction, timers cleaned up on unmount, and static under prefers-reduced-motion.
