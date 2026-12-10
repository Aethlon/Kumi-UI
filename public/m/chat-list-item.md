# Chat List Item

A chat row with presence dot, typing state, preview, and unread badge.

## When to use

- Use it inside a conversation surface where its role is obvious from context.
- Do not use it as a standalone page banner, form field, or global navigation.

## Installation

```bash
npx shadcn@latest add @kumi/chat-list-item
```

## Usage

```tsx
<ChatListItem title="Mira Chen" preview="Final draft is ready." time="09:12" unreadCount={2} onSelect={() => open()} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` / `preview` / `time` | `string` / `ReactNode` | — | Chat name, one-line preview, dotmatrix time |
| `presence` | `"online" \| "away" \| "offline"` | — | Presence dot on the avatar |
| `typingLabel` | `string` | — | Replaces preview while typing |
| `unreadCount` / `hasUnread` | `number` / `boolean` | — | Unread badge or dot |
| `onSelect` | `() => void` | — | Renders a real button when set |

## Accessibility

- Presence is also announced via `aria-label`; the typing label replaces the preview text so screen readers hear the state, not just colour.
- Interactive elements are real buttons with visible `focus-visible:ring-ring/50` rings and honour `prefers-reduced-motion` (`motion-reduce:transition-none` / reduced-motion motion checks).
- Text truncates with `min-w-0` so layouts hold at 390px.

## Do / Don't

- Do use semantic tokens only; keep status meaning in words, not colour alone.
- Don't add `font-bold`, raw palette classes, or a second nested card shadow.
