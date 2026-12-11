# Thread Reply

ThreadReply renders one reply under its parent, with nested replies indented behind a connector line.

## When to use

- Use it inside a conversation surface where its role is obvious from context.
- Do not use it as a standalone page banner, form field, or global navigation.

## Installation

```bash
npx shadcn@latest add @kumi/thread-reply
```

## Usage

```tsx
<ThreadReply sender="Mira" message="Yes." replyCount={1}><p>Nested reply</p></ThreadReply>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `parentAuthor` / `parentText` | `string` / `ReactNode` | — | Parent preview row |
| `message` | `ReactNode` | — | Reply body |
| `sender` / `time` / `avatarLabel` | `string` | — | Header row |
| `replyCount` | `number` | — | Toggle label count |
| `expanded` / `defaultExpanded` / `onExpandedChange` | `boolean` / callback | `true` | Controlled / uncontrolled nesting |
| `children` | `ReactNode` | — | Nested replies |

## Motion

- Nested replies stay mounted and reveal on a `grid-template-rows: 0fr → 1fr` + opacity tween (`--duration-layout`, `--ease-smooth`), keyed by `data-state` on `[data-slot="thread-reply-nested"]`; collapsed content is `inert` and `aria-hidden`, so focus and screen readers never enter it. The toggle is at least 44px tall on touch screens and presses with a slight scale.

## Accessibility

- The replies toggle is a real button with `aria-expanded`/`aria-controls`; nested content leaves the accessibility tree while closed.
- Interactive elements are real buttons with visible `focus-visible:ring-ring/50` rings and honour `prefers-reduced-motion` (`motion-reduce:transition-none` / reduced-motion motion checks).
- Text truncates with `min-w-0` so layouts hold at 390px.

## Do / Don't

- Do use semantic tokens only; keep status meaning in words, not colour alone.
- Don't add `font-bold`, raw palette classes, or a second nested card shadow.
