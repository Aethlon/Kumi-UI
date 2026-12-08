# Cited answer

Answer with inline citation markers that highlight, scroll to and expand their source. Conversation components compose chat threads between people and agents.

## Installation

```bash
npx shadcn@latest add @kumi/cited-answer
```

## Usage

```tsx
import { CitedAnswer } from "@kumi/ui/cited-answer"

export default function CitedAnswerDemo() {
  return (
    <CitedAnswer
      text="Relays send a heartbeat every 30 seconds, and two consecutive misses mark a relay offline[1]. The dashboard flags stale connections from the last-seen timestamp stored per relay[2], while retries use exponential backoff capped at five attempts[3]."
      sources={[
        {
          title: "Relay telemetry handbook",
          host: "docs.kumi.example",
          snippet:
            "Heartbeats arrive every 30 seconds; two misses mark a relay offline and raise a fleet alert for on-call.",
          url: "https://example.com/telemetry",
        },
        {
          title: "Fleet connection guide",
          host: "docs.kumi.example",
          snippet:
            "Last-seen timestamps are recorded per relay at ingest time, so the dashboard can flag stale connections without polling the fleet.",
          url: "https://example.com/fleet-connections",
        },
        {
          title: "Retry policy reference",
          host: "handbook.example.com",
          snippet:
            "Reconnect attempts back off exponentially — 1s, 2s, 4s, 8s, 16s — and stop after five attempts before surfacing an error to the operator.",
          url: "https://example.com/retry-policy",
        },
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

- New messages should be announced politely (aria-live) without stealing focus.
- Avatars are aria-hidden decoration when the sender name is already text.
- Keyboard: `Tab` — Move between messages and their actions.

## Motion

- Messages enter with a short fade-up stagger; streaming text reveals incrementally with a live cursor.
- Scroll management animates to the newest message and respects reduced-motion settings.
- Transitions are eased tweens only — never spring physics.

## When to use

- Chat threads between people and agents.
- Compose Message + Bubble + actions instead of hand-rolling rows.

## When not to use

- For system-to-user notices that are not part of the thread — use Banner.

## Related

- [`collaboration-stream`](#/docs/collaboration-stream) — Collaboration stream
- [`bubble`](#/docs/bubble) — Bubble
