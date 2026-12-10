# Message Preview

MessagePreview is the compact single-message summary used in search results, pins, and recents.

## When to use

- Use it inside a conversation surface where its role is obvious from context.
- Do not use it as a standalone page banner, form field, or global navigation.

## Installation

```bash
npx shadcn@latest add @kumi/message-preview
```

## Usage

```tsx
<MessagePreview sender="Mira" preview="Final draft." time="09:12" readState="read" />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `sender` / `preview` / `time` | `string` / `ReactNode` |  | Compact message summary |
| `readState` | `"sent" \| "delivered" \| "read"` |  | Receipt icon + sr-only label |
| `hasAttachment` | `boolean` | `false` | Paperclip marker |
| `unreadCount` | `number` |  | Unread badge |
| `onSelect` | `() => void` |  | Renders a real button when set |

## Accessibility

- The receipt icon carries an aria-label (`Read` / `Delivered` / `Sent`); selecting the row is a native button with a focus ring.
- Interactive elements are real buttons with visible `focus-visible:ring-ring/50` rings and honour `prefers-reduced-motion` (`motion-reduce:transition-none` / reduced-motion motion checks).
- Text truncates with `min-w-0` so layouts hold at 390px.

## Do / Don't

- Do use semantic tokens only; keep status meaning in words, not colour alone.
- Don't add `font-bold`, raw palette classes, or a second nested card shadow.
