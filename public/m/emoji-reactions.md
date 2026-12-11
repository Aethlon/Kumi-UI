# Emoji Reactions

Reaction chips plus an add-reaction picker — pick an emoji to add or toggle your reaction, with counts tracked for you.

## Installation

```bash
npx shadcn@latest add @kumi/emoji-reactions
```

## Usage

```tsx
import { EmojiReactions } from "@kumi/ui/emoji-reactions"

<EmojiReactions defaultReactions={[{ id: "like", emoji: "👍", label: "thumbs up", count: 2 }]} />
```

## API

- `reactions` — controlled reactions. When omitted, internal state seeded from `defaultReactions` is used.
- `onChange` — called with the next reactions array after every add or toggle; chips drop out when their count reaches zero.
- `emojis` — emoji offered in the picker. Defaults to thumbs up, heart, joy, celebrate, eyes, pray, fire, and check.
- `label` — group label for assistive tech. Defaults to `Message reactions`.
- `disabled` — disables chips and the add button.
- `variant` — `default | quiet`. `size` — `sm | md`, forwarded to the chips.
- Standard div props are forwarded to the root element.

## Accessibility

The add button exposes `aria-haspopup`/`aria-expanded`; picker entries are menu items named `React with {label}` with pressed state. Chips reuse `MessageReactions` toggle semantics, including the shared focus ring.

## Micro-interactions

- Holding an existing reaction chip for 500ms opens the picker instead of toggling (brand progress hairline under the chips; the following click is swallowed). Clicking still toggles, the Add reaction button is the visible/keyboard path, and `Shift+F10` on a focused chip opens the picker too. Drift past 8px or Escape cancels a hold.
- Escape closes an open picker (from the picker or anywhere in the component). Picker entries and the Add button are 44px on touch with 120ms press polish.
- The picker is a floating surface: it stages in with `data-open:s02-menu-in` and out with `data-closed:s02-menu-out`, staying mounted (inert and `aria-hidden`) through its 200ms exit before unmounting, so closing never snaps. Reduced motion collapses both to the end state.

## When to use

- Letting readers add their first reaction to a message, not just toggle existing ones.

## When not to use

- For fixed reaction sets with no adding — use `MessageReactions` directly.
