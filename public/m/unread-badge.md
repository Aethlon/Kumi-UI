# Unread Badge

UnreadBadge shows an unread count pill next to a conversation or inbox item, and disappears at zero.

## When to use

- Use it inside a conversation surface where its role is obvious from context.
- Do not use it as a standalone page banner, form field, or global navigation.

## Installation

```bash
npx shadcn@latest add @kumi/unread-badge
```

## Usage

```tsx
<UnreadBadge count={3} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `count` | `number` |  | Unread count; `0` renders nothing |
| `maxCount` | `number` | `99` | Cap shown as `99+` |
| `dot` / `shape="dot"` | `boolean` | `false` | Plain dot instead of a pill |
| `tone` | `brand \| destructive \| muted` | `"brand"` | Pill tone |
| `label` | `string` | derived | Accessible label override |
| `children` | `ReactNode` |  | Custom pill content |

## Motion

- The pill is keyed by its displayed count (`[data-slot="unread-badge-pill"]`, `data-count` on the root) and settles in with `s02-pop-in` whenever the count changes, so the delta is visible; at zero it renders nothing. The dot variant breathes quietly. Both collapse under `prefers-reduced-motion`.

## Accessibility

- The pill carries an aria-label with the full count (`3 unread messages`); colour alone never carries the meaning.
- Interactive elements are real buttons with visible `focus-visible:ring-ring/50` rings and honour `prefers-reduced-motion` (`motion-reduce:transition-none` / reduced-motion motion checks).
- Text truncates with `min-w-0` so layouts hold at 390px.

## Do / Don't

- Do use semantic tokens only; keep status meaning in words, not colour alone.
- Don't add `font-bold`, raw palette classes, or a second nested card shadow.
