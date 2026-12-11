# Message actions

Copy-with-confirmation, retry and feedback bar. Conversation components compose chat threads between people and agents.

## Installation

```bash
npx shadcn@latest add @kumi/message-actions
```

## Usage

```tsx
import { MessageActions } from "@kumi/ui/message-actions"

export default function MessageActionsDemo() {
  return <MessageActions text="Indexing complete: 128 chunks scored and stored." onRegenerate={() => undefined} />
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

- Every action button uses press/release polish (scale 0.98 + tint, 120ms snappy) and a 44px touch target on small screens, relaxing to 32px on `sm` and up.
- Copy success draws its check via `stroke-dashoffset` over 250ms (instant end state under reduced motion), announces "Copied to clipboard" politely, and restores after 1.6s.
- A rejected clipboard write shakes the copy button once (200ms, never looping), turns it rose with a "Copy failed" label, announces the failure, and does not fire `onCopy`. With no Clipboard API at all, `onCopy` still fires (legacy contract).
- Feedback toggles pop their glyph when pressed (`aria-pressed` carries the state). No long press here: these buttons are themselves the visible equivalents.
- The docs example autoplays the actions every 2.6s, pauses on hover/focus, hands over permanently on first interaction, and is static under `prefers-reduced-motion`.

## Related

- [`response-switcher`](#/docs/response-switcher) — Response switcher
- [`source-card`](#/docs/source-card) — Source card
