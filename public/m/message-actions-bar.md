# Message Actions Bar

Bordered hover bar for a message — reply plus the shared copy, regenerate, and feedback actions from `MessageActions`.

## Installation

```bash
npx shadcn@latest add @kumi/message-actions-bar
```

## Usage

```tsx
import { MessageActionsBar } from "@kumi/ui/message-actions-bar"

<div className="group/message">
  <p>…message…</p>
  <MessageActionsBar text="…" onReply={reply} />
</div>
```

## API

- `text` — copied by the built-in copy action (with a brief `Copied` confirmation).
- `onReply` — shows the reply button when set.
- `onCopy` / `onRegenerate` / `onFeedback` — forwarded to the shared `MessageActions` row; regenerate only renders when a handler is provided.
- `revealOnHover` — fade in when a `group/message` ancestor is hovered or focused (desktop only; touch always shows the bar). Defaults to `true`.
- `onLongPress` — holding the bar pins it open and fires this callback (shortcut; hover/focus and touch visibility remain the equivalents).
- `variant` — `default | quiet`. `size` — `sm | md`.
- Standard div props are forwarded to the root element.

## Accessibility

The bar is a labelled toolbar; every action is a real button with a visible focus ring and a 40px touch target on small screens. Feedback buttons expose `aria-pressed`. Reveal is opacity-only, so keyboard focus always lands on a visible control.

## Micro-interactions

- Optional `onLongPress`: holding the bar for 500ms pins it open (`data-pinned-open`) and fires the callback, with a brand progress hairline under the bar while pressing. Hover/focus reveal (desktop) and always-visible touch layout remain the equivalents; `Shift+F10` / ContextMenu on the focused bar pin it too, Escape cancels a hold, and the click after a committed hold is swallowed.
- Reply copies the shared 120ms press polish (scale 0.98) and a 44px touch target; copy/feedback polish comes from `MessageActions`.
- When `onLongPress` makes the bar itself tabbable, it carries the shared `focus-visible:ring-3` ring so the hold shortcut is keyboard-discoverable.

## When to use

- Hover-revealed actions under an agent or peer message in a thread.
- Pairing copy/feedback with a reply shortcut.

## When not to use

- For a persistent strip welded to the bubble edge — use `MessageToolbar`.
- For menus of less-common actions — use `MessageMenu`.
