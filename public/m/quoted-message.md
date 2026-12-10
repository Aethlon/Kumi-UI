# Quoted Message

QuotedMessage shows the original message in a quote block above the reply, keeping context attached to the response.

## When to use

- Use it inside a conversation surface where its role is obvious from context.
- Do not use it as a standalone page banner, form field, or global navigation.

## Installation

```bash
npx shadcn@latest add @kumi/quoted-message
```

## Usage

```tsx
<QuotedMessage quotedAuthor="Mira" quotedText="Board is stale.">Refreshed it.</QuotedMessage>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `quotedAuthor` / `quotedText` / `quotedTime` | `string` / `ReactNode` | — | Quote block content |
| `message` / `children` | `ReactNode` | — | Reply body; `children` wins |
| `sender` / `time` / `avatarLabel` | `string` | — | Reply header |
| `onJump` / `jumpLabel` | `() => void` / `string` | — / `"Jump to original"` | Optional jump action |

## Accessibility

- The quote block is a labelled region inside the bubble; the jump action is a real button with a focus ring.
- Interactive elements are real buttons with visible `focus-visible:ring-ring/50` rings and honour `prefers-reduced-motion` (`motion-reduce:transition-none` / reduced-motion motion checks).
- Text truncates with `min-w-0` so layouts hold at 390px.

## Micro-interactions

- When `onJump` is set, holding the quote block for 500ms jumps to the original (progress hairline along the quote edge, quote tint deepens while pressing). The Jump button below is the visible equivalent and the keyboard path (Tab + Enter/Space); `Shift+F10` on the quote jumps too. Drift past 8px or Escape cancels.
- The jump button is 44px tall on touch with 120ms press polish (scale 0.98).

## Do / Don't

- Do use semantic tokens only; keep status meaning in words, not colour alone.
- Don't add `font-bold`, raw palette classes, or a second nested card shadow.
