# Snippet Card

Reusable code-snippet card: title, description, language badge, line-numbered code well with a show-more collapse for long snippets, tags, copy, insert, and a bookmark toggle.

## Installation

```bash
npx shadcn@latest add @kumi/snippet-card
```

## Usage

```tsx
import { SnippetCard } from "@kumi/ui/snippet-card"

<SnippetCard title="Ease token" code={CODE} language="ts" tags={["motion"]} onInsert={insert} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` / `description` | string | — | Heading and muted summary |
| `code` | string | — | Snippet source with line numbers |
| `language` / `tags` | string / string[] | — | Badge and tag pills |
| `onInsert` / `insertLabel` | `(code) => void` / string | `"Insert"` | Insert action (hidden without the handler) |
| `onCopy` | `(code) => void` | — | Copy callback; button flips to "Copied" |
| `favorite` / `defaultFavorite` / `onFavoriteChange` | boolean | `false` | Bookmark toggle |
| `expanded` / `defaultExpanded` / `onExpandedChange` | boolean | `false` | Long-snippet expansion |

## Accessibility

- Bookmark is a real toggle button (`aria-pressed`, named per title); its glyph fills only in the on state.
- The expand control is a button with `aria-expanded` naming how many lines are hidden.
- Line numbers are `aria-hidden`; code scrolls horizontally inside its own well at 390px.

## Do / Don't

- Do use `snippet-card` in galleries and pickers where snippets need a home and actions.
- Don't use it for live editing — pair the `code` prop with an editor component for that.
