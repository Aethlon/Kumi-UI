# Quote reply

Quoted message block with brand edge and remove action. Conversation components compose chat threads between people and agents.

## Installation

```bash
npx shadcn@latest add @kumi/quote-reply
```

## Usage

```tsx
import { QuoteReply } from "@kumi/ui/quote-reply"

export default function QuoteReplyDemo() {
  const [showQuote, setShowQuote] = React.useState(true)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      {showQuote ? (
        <QuoteReply
          author="Maya Chen"
          text="Let's move the launch to Thursday — the registry lag is fixed, but I want one clean day of soak before we announce."
          onRemove={() => setShowQuote(false)}
        />
      ) : (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowQuote(true)}
          className="w-fit"
        >
          Quote again
        </Button>
      )}
      <p className="text-sm font-normal text-foreground">
        Agreed — Thursday morning, after the overnight metrics check.
      </p>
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

## Micro-interactions

- Holding the quote for 500ms reveals and focuses the Remove button (progress hairline along the bottom edge, `data-revealed`) — it never removes directly on release. The visible Remove button (Tab + Enter) is the equivalent path; `Shift+F10` on the quote focuses Remove too, and Escape cancels a hold and clears the reveal.
- Remove is a 44px touch target with 120ms press polish (scale 0.98).

## Related

- [`system-notice`](#/docs/system-notice) — System notice
- [`ephemeral-message`](#/docs/ephemeral-message) — Ephemeral message
