# Message Reactions

Toggle chips for a message's reactions — emoji glyph, dotmatrix count, and an active brand state when you have reacted.

## Installation

```bash
npx shadcn@latest add @kumi/message-reactions
```

## Usage

```tsx
import { MessageReactions } from "@kumi/ui/message-reactions"

<MessageReactions
  reactions={[{ id: "like", emoji: "👍", label: "thumbs up", count: 3, active: true }]}
  onToggle={(reaction, nextActive) => update(reaction.id, nextActive)}
/>
```

## API

- `reactions` — `{ id, emoji, label, count, active? }[]`.
- `onToggle` — called with `(reaction, nextActive)`. When provided, the component is controlled and the parent owns `count`/`active`; when omitted, chips toggle internal state seeded from `active`.
- `label` — group label for assistive tech. Defaults to `Message reactions`.
- `disabled` — disables every chip.
- `variant` — `default | quiet`. `size` — `sm | md` chip density.
- Standard div props are forwarded to the root element.

## Accessibility

Each chip is a toggle button (`aria-pressed`) whose name includes the reaction label, the count, and `you reacted` when active. Chips keep the shared focus ring and wrap on narrow screens.

## Micro-interactions

- Chips press with scale 0.98 over 120ms and keep a 44px height on touch screens (dense `sm` sizes relax on larger viewports).
- Activating a chip pops its glyph; whenever a count changes the number re-pops (keyed remount, 300ms check-pop) so the delta is never ambiguous. Reduced motion collapses both to the instant end state.
- No long press: a click already toggles and there is no hidden action to reveal. Keyboard users Tab to a chip and press Space/Enter.
- The docs example autoplays walking the chips every 2.6s, pauses on hover/focus, hands over permanently on first interaction, and is static under `prefers-reduced-motion`.

## When to use

- Existing reaction counts on a message, controlled by your store or fully self-managed.

## When not to use

- For adding brand-new reactions — use `EmojiReactions`, which composes these chips with a picker.
