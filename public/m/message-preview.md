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

## Interaction

- The root reports `data-read-state` and `data-unread`; the receipt glyph and unread badge re-key on change so `sent → delivered → read` and count deltas pop (300ms check-pop, instant under reduced motion) instead of swapping silently.
- Interactive rows (button when `onSelect`, or a click handler) get press feedback (scale 0.99 + accent tint) and a 44px minimum height; a static preview does not hover like a button. The button's accessible name joins sender, receipt word, and `n unread`.
- The docs example autoplays sent → delivered → read with unread clearing every 2.6s, pauses on hover/focus, hands over permanently on first interaction, and is static under `prefers-reduced-motion`.

## Do / Don't

- Do use semantic tokens only; keep status meaning in words, not colour alone.
- Don't add `font-bold`, raw palette classes, or a second nested card shadow.
