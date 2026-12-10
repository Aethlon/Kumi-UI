# Starred Messages

Messages the current user has starred. Clicking a row jumps to it
(`onJump`); the × button unstars it (`onUnstar`). Stars are personal — other
participants do not see them.

## When to use

- A "Starred" tab or drawer next to search results.
- Pair with Bookmarked Messages only if your product truly has both concepts.

Do not use for messages pinned for everyone — use Pinned Messages there.

## Installation

```bash
npx shadcn@latest add @kumi/starred-messages
```

## Usage

```tsx
import { StarredMessages } from "@kumi/ui/starred-messages"

<StarredMessages
  messages={[{ id: "m1", author: "Priya", text: "Option B wins", meta: "11:02" }]}
  onJump={(message) => scrollToMessage(message.id)}
  onUnstar={(message) => unstarMessage(message.id)}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `messages` | `StarredMessageItem[]` | `[]` | Starred messages (`id`, `text`, optional `author` and `meta`). |
| `label` | `string` | `"Starred messages"` | Heading above the rows. |
| `emptyLabel` | `string` | `"No starred messages yet…"` | Shown when `messages` is empty. |
| `onJump` | `(message) => void` | — | Fired when a row is clicked. |
| `onUnstar` | `(message) => void` | — | Enables the per-row unstar button. |
| `variant` | `default \| quiet` | `default` | Row surface. |
| `size` | `sm \| md` | `md` | Row padding and text size. |

## Accessibility

Rows and unstar buttons are native buttons with visible focus rings and
explicit `aria-label`s. Touch targets are at least 44px tall on small screens;
the filled star is decorative (`aria-hidden`) because the label carries meaning.

## Micro-interactions

- Holding a row for 500ms arms a "Confirm unstar" state on its remove button (progress hairline along the row edge) — it never unstars directly, and the click after a committed hold does not jump. The X button is the visible equivalent (clicking it while armed confirms); `Shift+F10` on the focused row arms the same state, Escape disarms it, drift past 8px cancels the hold.
- Rows press with scale 0.98 over 120ms, stay 44px tall on touch, and the header count re-pops whenever the total changes.

## Do / Don't

- Do keep stars private by default; never show another user's stars here.
- Don't confirm unstarring — it is one tap to undo upstream.
- Don't star on the user's behalf without an explicit action.
