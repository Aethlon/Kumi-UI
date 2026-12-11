# Tag Cloud

A chip cloud built on `Badge`: tags with an `href` (or an `hrefForTag`
builder) render as anchors; the rest render as selectable buttons. Counts
show in dotmatrix type and scale the chip text size by weight tier.

## Installation

```bash
npx shadcn@latest add @kumi/tag-cloud
```

## Usage

```tsx
import { TagCloud } from "@kumi/ui/tag-cloud"

<TagCloud
  tags={[
    { id: "react", label: "react", count: 42 },
    { id: "a11y", label: "a11y", count: 17, href: "/tags/a11y" },
  ]}
  onTagSelect={(tag) => console.log(tag.id)}
/>
```

## API

- `tags` — `TagCloudTag[]`: `{ id, label, count?, href? }`.
- `selectedId` / `defaultSelectedId` / `onTagSelect(tag)` — selection state.
- `hrefForTag(tag)` — builds a link when the tag carries none; link tags fire `onTagSelect` through the click too.
- `variant` — `default` (secondary chips) | `quiet` (outline chips). `size` — `sm` | `md` | `lg` (weight tiers widen with size).

## Accessibility

- Links keep native anchor semantics; buttons expose `aria-pressed`. Every chip label includes its count ("react, 42 items") so weight is not size-only information, and focus rings are always visible.

## Motion

- Chip hover lift is an eased snappy tween, disabled under reduced motion.

## Interaction

- Tags are 44px tall on touch widths with press feedback and a focus ring. Selection is exposed with aria-pressed on buttons and aria-current on links, never by colour alone.

## When to use

- Taxonomies, topic browsing, filter facets where every tag is a destination.

## When not to use

- Editable tag input — use a token/select field. Sorted frequency ranking — use a bar list.
