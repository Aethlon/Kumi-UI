# Asset Card

A single generated or uploaded asset: thumbnail with a flat token fallback, kind badge, size/dimension meta, hover actions and a selected ring.

## When to use

- One media file inside a grid, picker or library surface.
- When preview, download and delete are the primary actions.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asset` | `AssetItem` | — | `{ id, name, kind, src?, size?, dimensions?, duration?, modified? }` |
| `selected` | `boolean` | `false` | Brand ring + checked checkbox state |
| `onToggleSelect` | `(asset, selected) => void` | — | Rendered as the checkbox; omit for a read-only card |
| `onPreview` / `onDownload` / `onDelete` | `(asset) => void` | — | Icon actions; each renders only when its handler is given |
| `variant` | `default \| quiet` | `default` | Card surface |
| `size` | `sm \| default` | `default` | Text scale (also drives the inner Card) |

## Accessibility

- Icon-only actions carry `aria-label`s naming the asset; the checkbox is labelled `Select <name>`.
- Selection is never colour alone: the checkbox check plus a visually-hidden "(selected)" suffix announce it.
- Thumbnails are decorative (`alt=""`); the asset name beside them is the readable label.
- A missing or unloadable `src` falls back to a `bg-muted` thumb with the kind glyph, so the card never renders a broken image.
- Every control keeps a visible `focus-visible:ring-3 ring-ring/50` ring; hover actions also appear on `focus-within` and stay visible on small screens.

## Motion

- Hover lift and action reveal are eased tweens (`--ease-snappy`, 200ms) and collapse under `prefers-reduced-motion`.
- Thumbnails fade in once when loaded (300ms `--ease-smooth`); a failed load keeps the glyph fallback visible.
- Action and checkbox targets are 44px; actions show on touch and on `focus-within`, never hover-only.

## Do / don't

- Do pass `size`/`dimensions` so the dotmatrix meta line stays informative.
- Don't use for playback — use `media-card` or `video-card` when a play affordance is required.
