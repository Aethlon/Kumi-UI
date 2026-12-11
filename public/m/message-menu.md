# Message Menu

Overflow actions for a single message, built on `DropdownMenu` — copy, reply, edit, pin, and a destructive delete.

## Installation

```bash
npx shadcn@latest add @kumi/message-menu
```

## Usage

```tsx
import { MessageMenu } from "@kumi/ui/message-menu"

<MessageMenu copyText="…" pinned onPin={togglePin} onDelete={remove} />
```

## API

- `onCopy` / `copyText` — copy item; copies `copyText` when set, then calls `onCopy`.
- `onReply` / `onEdit` — reply and edit items, shown only when set.
- `onPin` / `pinned` — pin item labelled `Pin` or `Unpin` from `pinned`.
- `onDelete` — destructive delete item, separated from the rest.
- `label` — trigger accessible name. Defaults to `Message actions menu`.
- `align` — menu alignment, `start | center | end`. Defaults to `end`.
- `variant` — `default | quiet`. `size` — `sm | md` trigger size.
- When no handlers are provided at all, the full default set renders as a no-op menu.

## Accessibility

Built on Base UI menu semantics: the trigger exposes `aria-haspopup="menu"`, arrow keys move through items (highlighted with `data-highlighted`, per the library contract), and `Escape` closes. Delete is the only destructive-styled item.

## Micro-interactions

- Holding the trigger for 500ms opens the same menu a click opens (progress hairline under the trigger while pressing, `data-pressing` on the host); the click after a committed hold is swallowed so the menu does not toggle shut. Drift past 8px or Escape cancels the hold.
- Keyboard paths: the trigger is a real button (Enter/Space opens), and `Shift+F10` / ContextMenu while it is focused open the menu via the same hold commitment.
- The trigger is a 44px target on touch with 120ms press polish. Delete is only ever the menu item — no gesture deletes directly.
- The docs example autoplays the pinned state every 2.6s (brand dot + printed `Pinned` word), pauses on hover/focus, hands over permanently on first interaction, and is static under `prefers-reduced-motion`.

## When to use

- Per-message overflow actions in a thread row or bubble corner.

## When not to use

- For primary actions that should always be visible — use `MessageToolbar` or `MessageActionsBar`.
- For navigation menus — use `DropdownMenu` directly.
