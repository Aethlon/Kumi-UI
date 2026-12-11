# Ephemeral message

Self-dismissing chat note with a draining progress hairline. Conversation components compose chat threads between people and agents.

## Installation

```bash
npx shadcn@latest add @kumi/ephemeral-message
```

## Usage

```tsx
import { EphemeralMessage } from "@kumi/ui/ephemeral-message"

export default function EphemeralMessageDemo() {
  const [round, setRound] = React.useState(0)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <p className="text-sm font-normal text-foreground">
        The deploy finished and the preview is live.
      </p>
      <EphemeralMessage key={round} durationMs={4000} onExpire={() => setRound((value) => value + 1)}>
        Link copied — preview-kumi.app/ship-24
      </EphemeralMessage>
    </div>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` / `text` | `ReactNode` / `string` | — | Note content (`children` wins) |
| `durationMs` | `number` | `4000` | Countdown before the staged fade-out; `0` expires immediately |
| `onExpire` | `() => void` | — | Fired once when the fade-out starts (expiry or committed swipe) |
| `className` | `string` | — | Additional classes merged onto the root element |

Root state attributes: `data-held` while the countdown is paused, `data-swiping` while dragging, `data-expiring` during the fade-out before unmount.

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

- Hold to pause: pressing and holding the note freezes the countdown (the touch equivalent of the hover/focus pause) and announces "Paused while held"; releasing resumes from the remaining time. Hover/focus pause still applies and takes precedence while active. The note itself is focusable (`tabIndex=0`, visible focus ring), so keyboard focus pauses it too.
- Expiry fades out on the faster `--ease-exit` curve (`data-expiring`) and only then unmounts; the brand hairline is the countdown indicator and the note text stays printed foreground throughout.
- Swipe to dismiss: dragging sideways follows the finger 1:1, locks direction after 8px (a vertical drift is treated as a scroll and cancels), commits at 80px into the normal fade-out, and snaps back fast below the threshold. Vertical scrolling stays native (`touch-action: pan-y`).
- Under reduced motion every gesture ends in the same state instantly: the countdown is unanimated and a committed swipe dismisses without travel.

## Related

- [`comment-thread`](#/docs/comment-thread) — Comment thread
- [`comments-panel`](#/docs/comments-panel) — Comments panel
