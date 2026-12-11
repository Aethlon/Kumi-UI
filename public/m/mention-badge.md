# Mention Badge

MentionBadge is the highlight pill shown when a message mentions you, distinct from a plain unread count.

## When to use

- Use it inside a conversation surface where its role is obvious from context.
- Do not use it as a standalone page banner, form field, or global navigation.

## Installation

```bash
npx shadcn@latest add @kumi/mention-badge
```

## Usage

```tsx
<MentionBadge count={2} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `count` | `number` |  | Mention count |
| `label` | `string` | `"Mention"` | Text when no count/children |
| `ariaLabel` | `string` | derived | Accessible label override |
| `showIcon` | `boolean` | `true` | Show the `@` glyph |
| `tone` | `brand \| amber \| muted` | `"amber"` | Highlight tone |
| `children` | `ReactNode` |  | Custom pill content |

## Accessibility

- The pill carries an aria-label (`2 mentions`, singular `1 mention`); the `@` icon is decorative and hidden from assistive tech. Tone colour (amber default) always sits beside the printed count/label, never alone.
- When the displayed count/label changes the pill restages with `s02-pop-in` (keyed by the displayed value) so the delta is visible; under reduced motion the change is instant.
- Interactive elements are real buttons with visible `focus-visible:ring-ring/50` rings and honour `prefers-reduced-motion` (`motion-reduce:transition-none` / reduced-motion motion checks).
- Text truncates with `min-w-0` so layouts hold at 390px.

## Do / Don't

- Do use semantic tokens only; keep status meaning in words, not colour alone.
- Don't add `font-bold`, raw palette classes, or a second nested card shadow.
