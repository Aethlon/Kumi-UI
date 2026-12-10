# Conversation List Item

A conversation row with avatar, one-line preview, time, and unread indicator.

## When to use

- Use it inside a conversation surface where its role is obvious from context.
- Do not use it as a standalone page banner, form field, or global navigation.

## Installation

```bash
npx shadcn@latest add @kumi/conversation-list-item
```

## Usage

```tsx
<ConversationListItem title="Mira Chen" preview="Final draft is ready." time="09:12" unreadCount={2} onSelect={() => open()} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Conversation name |
| `preview` / `children` | `ReactNode` | — | One-line preview (clamped) |
| `previewSender` | `string` | — | Sender prefix in preview |
| `time` | `string` | — | Dotmatrix timestamp |
| `avatarLabel` / `avatarSrc` | `string` | — | Avatar initials / image |
| `unreadCount` / `hasUnread` | `number` / `boolean` | — | Badge count or dot |
| `selected` | `boolean` | `false` | Selected row (`aria-current`) |
| `onSelect` | `() => void` | — | Renders a real button when set |

## Accessibility

- When `onSelect` is set the row is a native button (keyboard accessible, visible focus ring) with an aria-label summarising title, unread count, and time. Without it, the row is a plain div.
- Interactive elements are real buttons with visible `focus-visible:ring-ring/50` rings and honour `prefers-reduced-motion` (`motion-reduce:transition-none` / reduced-motion motion checks).
- Text truncates with `min-w-0` so layouts hold at 390px.

## Do / Don't

- Do use semantic tokens only; keep status meaning in words, not colour alone.
- Don't add `font-bold`, raw palette classes, or a second nested card shadow.
