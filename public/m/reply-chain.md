# Reply Chain

ReplyChain renders a sequence of replies as a vertical chain with connectors, depth counters, and a highlighted current item.

## When to use

- Use it inside a conversation surface where its role is obvious from context.
- Do not use it as a standalone page banner, form field, or global navigation.

## Installation

```bash
npx shadcn@latest add @kumi/reply-chain
```

## Usage

```tsx
<ReplyChain items={[{ id: "a", author: "Mira", text: "Ship at noon?" }]} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `ReplyChainItem[]` | `[]` | Ordered replies (`id`, `author`, `text`, `time`, `avatarLabel`) |
| `currentId` | `string` | last item | Highlighted item |
| `onSelect` | `(id: string) => void` | — | Makes items buttons |
| `children` | `ReactNode` | — | Fallback content when `items` is empty |

## Accessibility

- Items are an ordered list; selectable items are real buttons with `aria-current` on the current step and a focus-visible ring.
- Interactive elements are real buttons with visible `focus-visible:ring-ring/50` rings and honour `prefers-reduced-motion` (`motion-reduce:transition-none` / reduced-motion motion checks).
- Text truncates with `min-w-0` so layouts hold at 390px.

## Do / Don't

- Do use semantic tokens only; keep status meaning in words, not colour alone.
- Don't add `font-bold`, raw palette classes, or a second nested card shadow.
