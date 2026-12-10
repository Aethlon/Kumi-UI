# Bookmarked Messages

Messages saved to read again later. Clicking a row jumps to it (`onJump`);
the × button removes the bookmark (`onUnbookmark`). The parent owns the list.

## When to use

- A "Saved" or "Read later" view inside a conversation.
- Contrast with Starred Messages: bookmarks mean "later", stars mean "important".

Do not use for messages pinned for everyone — use Pinned Messages there.

## Installation

```bash
npx shadcn@latest add @kumi/bookmarked-messages
```

## Usage

```tsx
import { BookmarkedMessages } from "@kumi/ui/bookmarked-messages"

<BookmarkedMessages
  messages={[{ id: "m1", author: "Priya", text: "Read the RFC", meta: "07:15" }]}
  onJump={(message) => scrollToMessage(message.id)}
  onUnbookmark={(message) => removeBookmark(message.id)}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `messages` | `BookmarkedMessageItem[]` | `[]` | Bookmarked messages (`id`, `text`, optional `author` and `meta`). |
| `label` | `string` | `"Bookmarked messages"` | Heading above the rows. |
| `emptyLabel` | `string` | `"No bookmarks yet…"` | Shown when `messages` is empty. |
| `onJump` | `(message) => void` | — | Fired when a row is clicked. |
| `onUnbookmark` | `(message) => void` | — | Enables the per-row remove button. |
| `variant` | `default \| quiet` | `default` | Row surface. |
| `size` | `sm \| md` | `md` | Row padding and text size. |

## Accessibility

Rows and remove buttons are native buttons with visible focus rings and
explicit `aria-label`s. Touch targets are at least 44px tall on small screens;
the filled bookmark glyph is decorative (`aria-hidden`).

## Micro-interactions

- Holding a row for 500ms arms a "Confirm remove" state on its remove button (progress hairline along the row edge) — it never unbookmarks directly, and the click after a committed hold does not jump. The X button is the visible equivalent (clicking it while armed confirms); `Shift+F10` on the focused row arms the same state, Escape disarms it, drift past 8px cancels the hold.
- Rows press with scale 0.98 over 120ms, stay 44px tall on touch, and the header count re-pops whenever the total changes.

## Do / Don't

- Do jump (scroll + highlight) on row click instead of opening a new view.
- Don't auto-remove a bookmark after jumping — the user may want to return.
- Don't mix bookmarks and stars in one list unless your product merges them.
