# Conversation Search

A search field over a provided list of conversations. Typing filters by title
and preview (case-insensitive), the badge shows the live count, and unread
counts ride along on each row. Clicking a row reports it through `onSelect`.

## When to use

- The header of a conversation list or sidebar.
- Pair with Message Search when both levels of search are needed.

Do not use to search inside one thread — use Message Search there.

## Installation

```bash
npx shadcn@latest add @kumi/conversation-search
```

## Usage

```tsx
import { ConversationSearch } from "@kumi/ui/conversation-search"

<ConversationSearch
  conversations={[
    { id: "c1", title: "Launch planning", preview: "Cutover is Friday", meta: "08:42", unread: 3 },
  ]}
  onSelect={(conversation) => openConversation(conversation.id)}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `conversations` | `ConversationSearchItem[]` | `[]` | Conversations to filter (`id`, `title`, optional `preview`, `meta`, `unread`). |
| `label` | `string` | `"Search conversations"` | Accessible name for the field. |
| `placeholder` | `string` | `"Search conversations…"` | Placeholder text. |
| `query` / `defaultQuery` | `string` | `""` | Controlled or initial query. |
| `onQueryChange` | `(query) => void` | — | Fired on every change and on clear. |
| `onSelect` | `(conversation) => void` | — | Fired when a result is clicked. |
| `noResultsLabel` | `string` | `"No conversations match…"` | Shown when a query matches nothing. |
| `emptyLabel` | `string` | `"No conversations yet."` | Shown when `conversations` is empty. |
| `variant` | `default \| quiet` | `default` | Result row surface. |
| `size` | `sm \| md` | `md` | Result row padding and text size. |

## Accessibility

The field has an `aria-label`; the clear button appears only while a query is
present, and **Escape** in the field clears it. Results are native buttons
with visible focus rings. Unread badges cap at `99+`.

## Do / Don't

- Do keep previews to one line; long previews belong in the thread itself.
- Don't discard `unread` counts while filtering — they help triage results.
- Don't paginate results; the list scrolls.
