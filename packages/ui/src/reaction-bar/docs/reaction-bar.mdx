# Reaction bar

Emoji reaction pills with toggle counts and active tint. Conversation components compose chat threads between people and agents.

## Installation

```bash
npx shadcn@latest add @kumi/reaction-bar
```

## Usage

```tsx
import { ReactionBar } from "@kumi/ui/reaction-bar"

export default function ReactionBarDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <p className="text-sm font-normal text-foreground">
        The new release is live — changelog, registry and docs are all in sync.
      </p>
      <ReactionBar
        defaultReactions={[
          { emoji: "\u2665", count: 8, active: true },
          { emoji: "\uD83D\uDC4D", count: 12 },
          { emoji: "\uD83C\uDF89", count: 3 },
        ]}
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

## Micro-interactions

- Pills are 44px touch targets with a 150–200ms `--ease-snappy` press
  (`active:scale-[0.98]`) and a visible focus ring; hover always has a
  focus/active equivalent.
- The active pill uses the `--brand` tint, always beside the printed count
  and an `aria-pressed` + `aria-label` ("♥ reaction, 8 reactions, active") —
  colour is never the only signal.
- The count is keyed by value so a change re-pops (`s02-check-pop`) instead
  of silently swapping; the tooltip lists who reacted.
- The example autoplays a deterministic 2.6s cycle of remote/toggle states,
  pauses on hover/focus, hands over permanently on first interaction, and
  renders a static state under `prefers-reduced-motion`.

## Related

- [`quote-reply`](#/docs/quote-reply) — Quote reply
- [`system-notice`](#/docs/system-notice) — System notice
