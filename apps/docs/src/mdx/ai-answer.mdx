# AI answer

Composite answer: reasoning, streamed body, sources and actions. Conversation components compose chat threads between people and agents.

## Installation

```bash
npx shadcn@latest add @kumi/ai-answer
```

## Usage

```tsx
import { AiAnswer } from "@kumi/ui/ai-answer"

export default function AiAnswerDemo() {
  return (
    <div className="grid gap-10">
      <AiAnswer
        text="Heartbeats arrive every 30 seconds, and two consecutive misses mark a relay offline. Last-seen timestamps are stored per relay so the dashboard can flag stale connections without polling the fleet."
        reasoningSteps={[
          { label: "Checked the relay telemetry handbook", duration: "0.9s" },
          { label: "Cross-checked the heartbeat interval", duration: "0.6s" },
          { label: "Summarized the offline threshold", duration: "1.1s" },
        ]}
        reasoningDuration="2.6s"
        sources={[
          {
            title: "Relay telemetry handbook",
            url: "https://example.com/telemetry",
            snippet: "Heartbeats arrive every 30 seconds; two misses mark a relay offline.",
          },
          {
            title: "Fleet connection guide",
            url: "https://example.com/fleet-connections",
            snippet: "Last-seen timestamps are recorded per relay at ingest time.",
          },
        ]}
        onRegenerate={() => undefined}
      />
      <AiAnswer
        streaming
        text="Streaming answers reveal token by token with a live cursor, so long replies feel immediate instead of arriving all at once."
      />
    </div>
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

- [`decision-card`](#/docs/decision-card) — Decision card
- [`thread-list`](#/docs/thread-list) — Thread list
