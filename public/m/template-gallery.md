# Template Gallery

A searchable, category-filtered grid of template cards. The search field filters by title, the category chips narrow the set, and activating a card marks it selected — with a quiet empty state when nothing matches.

## When to use

- Use it when a user picks a starting template: poster, deck, document, social set.
- Use it for browse-and-select steps where search plus one facet is enough.
- Do not use it for free-form file browsing or drag-and-drop asset management — Template Gallery selects, it does not manage files.

## Installation

```bash
npx shadcn@latest add @kumi/template-gallery
```

## Usage

```tsx
import { TemplateGallery } from "@kumi/ui/template-gallery"

const templates = [
  { id: "launch-poster", title: "Launch poster", category: "Poster", meta: "1200 × 1800" },
  { id: "pitch-deck", title: "Pitch deck outline", category: "Slides", meta: "12 slides" },
  { id: "research-brief", title: "Research brief", category: "Document" },
]

export default function Demo() {
  return (
    <TemplateGallery
      templates={templates}
      defaultSelectedId="launch-poster"
      onTemplateSelect={(template) => console.log(template.id)}
    />
  )
}
```

Search, category chips, and selection all work uncontrolled out of the box. Pass `query` / `category` / `selectedId` with their `on…Change` callbacks to control them from the parent.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `templates` | `TemplateGalleryTemplate[]` | — | Cards to browse. Each needs `id`, `title`, and `category`; `description`, `meta`, and `badgeLabel` are optional. |
| `categories` | `string[]` | derived from templates | Chip labels in display order. An `All` chip is always added. |
| `selectedId` / `defaultSelectedId` | `string` | — | Controlled or initial selected template id. |
| `onSelectedIdChange` | `(id: string) => void` | — | Called when a card is activated. |
| `onTemplateSelect` | `(template) => void` | — | Called with the full template when a card is activated. |
| `query` / `defaultQuery` | `string` | `""` | Controlled or initial search text. Matches card titles, case-insensitively. |
| `onQueryChange` | `(query: string) => void` | — | Called on every search change. |
| `category` / `defaultCategory` | `string` | `"All"` | Controlled or initial active category. |
| `onCategoryChange` | `(category: string) => void` | — | Called when a chip is activated. |
| `searchPlaceholder` / `searchLabel` | `string` | `"Search templates"` | Search field placeholder and accessible label. |
| `emptyTitle` / `emptyDescription` | `string` | `"No templates match"` / hint copy | Empty-state copy. |
| `clearFiltersLabel` | `string` | `"Clear filters"` | Empty-state reset action label. |
| `variant` | `"default" \| "quiet"` | `"default"` | `quiet` drops the surface and padding so the gallery sits flush in a page. |
| `className` | `string` | — | Merged after the component classes. |

## Variants

- `templateGalleryVariants` — root surface (`default` matte card, `quiet` flush).
- `templateGalleryCardVariants` — card cell, `selected: true | false`.

## Accessibility

- Cards and category chips are native buttons with visible `focus-visible` rings; chips and cards expose `aria-pressed` so selection is announced, not just tinted.
- The search field carries an explicit `aria-label`; the visible `n / total` count is a polite live region that updates as filters change.
- The empty state is a `role="status"` region with a `Clear filters` action whenever search or category is active.
- Keyboard only: Tab to the search field, chips, then cards; Enter or Space activates. No pointer-only gestures.

## Motion

- Card hover lift and chip state cross-fade over 200ms with `--ease-snappy`; nothing springs.
- All transitions collapse under `prefers-reduced-motion` (`motion-reduce:transition-none`, `motion-safe:hover`).

## Do / Don't

- Do keep titles short and distinct — search matches titles, so similar titles are hard to tell apart.
- Do give every template a stable `id`; selection is reported by id.
- Don't put actions inside cards. The card is one select control; confirm or edit elsewhere.
- Don't rely on color alone for selection — the check mark and `aria-pressed` carry the state.
