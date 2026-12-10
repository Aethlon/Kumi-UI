# Conversation Preview

ConversationPreview is the card form of a conversation summary for dashboards, search, and recents.

## When to use

- Use it inside a conversation surface where its role is obvious from context.
- Do not use it as a standalone page banner, form field, or global navigation.

## Installation

```bash
npx shadcn@latest add @kumi/conversation-preview
```

## Usage

```tsx
<ConversationPreview title="Launch room" preview="Shipping at noon." time="09:12" participantCount={6} unreadCount={4} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` / `preview` / `time` | `string` / `ReactNode` | � | Conversation summary |
| `lastSender` | `string` | � | Sender prefix in preview |
| `participantCount` | `number` | � | Dotmatrix participant count with icon |
| `unreadCount` | `number` | � | Unread badge |
| `onSelect` | `() => void` | � | Renders a real button when set |

## Accessibility

- Selecting the card is a native button with a focus ring; the unread count is in the aria-label.
- Interactive elements are real buttons with visible `focus-visible:ring-ring/50` rings and honour `prefers-reduced-motion` (`motion-reduce:transition-none` / reduced-motion motion checks).
- Text truncates with `min-w-0` so layouts hold at 390px.

## Do / Don't

- Do use semantic tokens only; keep status meaning in words, not colour alone.
- Don't add `font-bold`, raw palette classes, or a second nested card shadow.
