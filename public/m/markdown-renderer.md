# Markdown renderer

Safe-subset markdown: headings, lists, inline code and links. Conversation components compose chat threads between people and agents.

## Installation

```bash
npx shadcn@latest add @kumi/markdown-renderer
```

## Usage

```tsx
import { MarkdownRenderer } from "@kumi/ui/markdown-renderer"

export default function MarkdownRendererDemo() {
  return <MarkdownRenderer content={CONTENT} />
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `content` | `string` | — | Markdown source (safe subset: `#{1,3}` headings, `-`/`*`/`•` and numbered lists, `**bold**`, `*italic*`, `` `code` ``, fenced code blocks, `[label](https://…)` / `[label](#…)` links) |
| `className` | `string` | — | Additional classes merged onto the root element |

Raw HTML in `content` is rendered as text, never parsed.

## Accessibility

- Headings carry their real levels and links are native anchors reachable by `Tab`, with a visible `focus-visible:ring-3` ring and an eased colour/decoration tween on hover/focus/active (brand link colour is always paired with the printed label).
- Long words wrap inside the column (`min-w-0`, `break-words`), so nothing overflows at 390px.

## Motion

- Blocks enter once on mount with the staggered list entrance (`s02-list-in`, ≤290ms total); re-mounting with new content (e.g. via `key`) replays it.
- Under `prefers-reduced-motion` the stagger collapses to the final state immediately — content is never gated behind the animation.
- Transitions are eased tweens only — never spring physics.

## When to use

- Chat threads between people and agents.
- Compose Message + Bubble + actions instead of hand-rolling rows.

## When not to use

- For system-to-user notices that are not part of the thread — use Banner.

## Related

- [`ai-answer`](#/docs/ai-answer) — AI answer
- [`decision-card`](#/docs/decision-card) — Decision card
