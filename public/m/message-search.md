# Message Search

A search field over a provided list of messages. Typing filters by text and
author (case-insensitive) and the badge shows the live result count. Clicking
a result reports it through `onJump` — the parent scrolls to and highlights
the message.

## When to use

- A "Search in conversation" panel above the thread.
- Small-to-medium threads where filtering client-side is instant.

Do not use for server-side or cross-conversation search — wire `query` /
`onQueryChange` to your own data source instead.

## Installation

```bash
npx shadcn@latest add @kumi/message-search
```

## Usage

```tsx
import { MessageSearch } from "@kumi/ui/message-search"

<MessageSearch
  messages={[{ id: "m1", author: "Priya", text: "Cutover is Friday", meta: "08:42" }]}
  onJump={(message) => scrollToMessage(message.id)}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `messages` | `MessageSearchItem[]` | `[]` | Messages to filter (`id`, `text`, optional `author` and `meta`). |
| `label` | `string` | `"Search messages"` | Accessible name for the field. |
| `placeholder` | `string` | `"Search messages…"` | Placeholder text. |
| `query` / `defaultQuery` | `string` | `""` | Controlled or initial query. |
| `onQueryChange` | `(query) => void` | — | Fired on every change and on clear. |
| `onJump` | `(message) => void` | — | Fired when a result is clicked. |
| `noResultsLabel` | `string` | `"No messages match…"` | Shown when a query matches nothing. |
| `emptyLabel` | `string` | `"No messages to search yet."` | Shown when `messages` is empty. |
| `variant` | `default \| quiet` | `default` | Result row surface. |
| `size` | `sm \| md` | `md` | Result row padding and text size. |

## Accessibility

The field has an `aria-label`; the clear button appears only while a query is
present. Pressing **Escape** in the field clears the query. Results are native
buttons with visible focus rings, and match counts are plain text badges.

## Interaction

- Result rows carry 120ms press feedback (scale 0.99) with reduced-motion collapsing transforms; they keep a 44px minimum height on touch screens. The clear button is a 44px touch target with the same press polish.
- The count badge re-keys on change so totals pop when they move; empty and no-results notices fade in (`s02-overlay-in`) instead of snapping.
- The docs example autoplays cycling queries (`"" → priya → freeze → zzz-no-match`) every 2.6s, pauses on hover/focus, hands over permanently on first keypress or pointer interaction, and is static under `prefers-reduced-motion`.

## Do / Don't

- Do jump to and highlight the message on result click; don't navigate away.
- Don't filter on the server for small lists — instant local filtering feels better.
- Don't hide matches behind pagination; scroll the results region instead.
