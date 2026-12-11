# Gallery Block

A gallery section: eyebrow, heading, intro and a piece counter over a masonry or uniform-grid wall of selectable thumbs. Each tile reveals an opaque caption bar on hover or keyboard focus; activating a tile toggles its selection.

## When to use

- Use it for a marketing or portfolio wall of generated plates, photos or studies with varied thumb aspects.
- Use `layout="grid"` for a uniform editorial grid; use the default `"masonry"` (CSS columns) when pieces have mixed aspects.
- Do not use it for bulk asset picking with multi-select — use `ImageGrid` / `AssetGrid` instead.
- Do not use it as a lightbox: selection is reported via callback; opening a viewer is the consumer's job.

## Install

```tsx
import { GalleryBlock } from "@kumi/ui/gallery-block"

<GalleryBlock
  eyebrow="Selected work"
  title="Field gallery"
  description="Hover or tab to a piece for its caption."
  items={[
    {
      id: "ridge",
      title: "Ridge line",
      caption: "Wide plate over the north ridge",
      meta: "SEED 11",
      kind: "Photo",
      aspect: "wide",
      src: "https://picsum.photos/seed/kumi-gallery-ridge/960/540",
    },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `eyebrow` | `ReactNode` | — | Dotmatrix telemetry line above the title |
| `title` | `ReactNode` | — | Section heading (`h2`, labels the section) |
| `description` | `ReactNode` | — | Intro copy under the title |
| `action` | `ReactNode` | — | Header-side node beside the counter badge |
| `items` | `GalleryBlockItem[]` | `[]` | Pieces (`id`, `title`, `caption`, `meta`, `kind`, `src`, `aspect`) |
| `layout` | `"masonry" \| "grid"` | `"masonry"` | CSS-columns masonry or uniform grid |
| `columns` | `"2" \| "3" \| "4"` | `"3"` | Desktop column count; mobile is always 2 (usable at 390px) |
| `selectedId` | `string \| null` | uncontrolled | Controlled selected piece |
| `defaultSelectedId` | `string \| null` | `null` | Initial uncontrolled selection |
| `onSelectedIdChange` | `(nextId, item) => void` | — | Fired on toggle with the next id (or `null` on deselect) |
| `onSelect` | `(item) => void` | — | Fired on every tile activation |
| `showCount` | `boolean` | `true` | Show the `{n} pieces` header badge |
| `gridClassName` | `string` | — | Merged onto the masonry/grid list |
| `className` | `string` | — | Merged after the section classes |

Items without `src` (or whose thumb fails to load) render a matte `bg-muted` placeholder with a light Phosphor image glyph and the dotmatrix `meta`, so the wall never collapses.

## Variants

- `layout`: `masonry` (CSS columns, per-piece aspect) or `grid` (uniform tracks).
- `columns`: `2`, `3` or `4` at `sm`/`lg`; the base track is always 2 columns.
- Per-item `aspect`: `wide`, `landscape` (default), `square`, `portrait`, `tall`.

## Accessibility

- Tiles are native `<button>`s: Tab reaches every piece, Enter/Space toggles selection, and the focus ring is always visible (`focus-visible:ring-3`).
- The caption bar fades in on hover and on `focus-within` (eased opacity, `motion-reduce` collapses the transition) and stays pinned while selected; the full title, caption, kind and meta are also folded into the tile's `aria-label`, with `aria-pressed` + `, selected` marking state.
- The section is labelled by its heading (`aria-labelledby`); the piece counter is plain text.

## Do / Don't

- Do give every piece a stable `id` and a short `title` — both drive keys, selection and the accessible name.
- Do keep `kind` values consistent if you filter by kind in your own chrome (as the example does).
- Don't put interactive controls inside a tile button; report selection through `onSelectedIdChange` and render actions beside the gallery.
- Don't rely on the caption bar alone for essential copy — it is hover/focus-revealed by design.

## Interaction

- State changes are eased tweens (150–300ms); nothing snaps and no animation
  blocks input.
- Interactive targets are at least 44px tall with focus-equivalent states —
  no hover-only affordances, and nothing overflows horizontally at 390px.
- Status and kind colours sit on indicators only and always pair with a
  printed word.
- The example is a living demo: it autoplays its primary state roughly every
  2.6s, pauses on hover/focus, hands over permanently on first interaction,
  cleans up its timers on unmount, and renders a static representative state
  under `prefers-reduced-motion`.
