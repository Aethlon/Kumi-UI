# Inbox List Item

An inbox row with avatar, preview, time, pinned marker, and unread indicator.

## When to use

- Use it inside a conversation surface where its role is obvious from context.
- Do not use it as a standalone page banner, form field, or global navigation.

## Installation

```bash
npx shadcn@latest add @kumi/inbox-list-item
```

## Usage

```tsx
<InboxListItem title="Mira Chen" preview="Final draft is ready." time="09:12" unreadCount={2} onSelect={() => open()} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` / `preview` / `time` | `string` / `ReactNode` | — | Sender, one-line preview, dotmatrix time |
| `pinned` | `boolean` | `false` | Pinned marker on the avatar |
| `kindLabel` | `string` | — | Small kind text appended to the preview sender area |
| `unreadCount` / `hasUnread` | `number` / `boolean` | — | Unread badge or dot |
| `onSelect` | `() => void` | — | Renders a real button when set |

## Accessibility

- When `onSelect` **or** `onClick` is set the row is a native button with a focus ring, an eased hover/focus tint, press scaling and a 44px minimum height; pinned and unread state are text/aria-labelled, not colour alone. A `disabled` row is natively disabled and dimmed.
- Selection (`bg-accent` + `aria-current`) and background tweens run 200ms on `--ease-snappy`; when the unread count changes the brand badge restages with `s02-pop-in` so the delta is visible.
- Interactive elements are real buttons with visible `focus-visible:ring-ring/50` rings and honour `prefers-reduced-motion` (`motion-reduce:transition-none` / reduced-motion motion checks).
- Text truncates with `min-w-0` so layouts hold at 390px.

## Do / Don't

- Do use semantic tokens only; keep status meaning in words, not colour alone.
- Don't add `font-bold`, raw palette classes, or a second nested card shadow.
