# Read receipts

Sent, delivered and seen ticks with a mono timestamp. Conversation components compose chat threads between people and agents.

## Installation

```bash
npx shadcn@latest add @kumi/read-receipts
```

## Usage

```tsx
import { ReadReceipts } from "@kumi/ui/read-receipts"

export default function ReadReceiptsDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      {ROWS.map((row) => (
        <div key={row.status} className="flex items-end justify-between gap-4">
          <p className="text-sm font-normal text-foreground">{row.text}</p>
          <ReadReceipts status={row.status} time={row.time} className="shrink-0" />
        </div>
      ))}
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

- The status word (`sent` / `delivered` / `seen`) is always printed beside
  the tick, so the brand-coloured seen tick is never colour-only; the root
  `role="status"` label also reads "Message seen by …" for assistive tech.
- A status change re-keys the tick (`s02-pop-in`) so the eye can follow
  sent → delivered → seen; seen-by avatars pop in with a short stagger and
  overflow to a `+n` count.
- The example autoplays that delivery walk every 2.6s, pauses on
  hover/focus, hands over permanently on first interaction, and stays on
  the static "seen" state under `prefers-reduced-motion`. The avatar
  tooltip is supplementary — the `seenBy` names are already in the label.

## Related

- [`reaction-bar`](#/docs/reaction-bar) — Reaction bar
- [`quote-reply`](#/docs/quote-reply) — Quote reply
