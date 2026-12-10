# Layout wrapper

The outermost centering shell for a page: it constrains width (`contained`, `narrow`, or `full`) and applies responsive page gutters, with no border or fill of its own. Wrap page content once, then compose `LayoutBody`, sections, and `LayoutFooter` inside it.

## When to use

- Use it once near the root of a page to center content and own the gutters.
- Use `width="narrow"` for reading/settings columns, `"contained"` for app pages, `"full"` for full-bleed stages that still need gutters.
- Do not use it as a card/panel — it draws nothing; for bordered units use `FramePanel` or `Card`.
- Do not nest wrappers with gutters inside each other; nest only for a narrower inner column (inner `gutter="flush"`).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `width` | `"contained" \| "narrow" \| "full"` | `"contained"` | Max-width axis: `max-w-6xl`, `max-w-2xl`, or none |
| `gutter` | `"flush" \| "default" \| "roomy"` | `"default"` | Inline padding axis |
| `children` | `ReactNode` | — | Page content |
| `className` | `string` | — | Merged after the component classes |

Slot: `layout-wrapper` (with `data-width`).

## Variants

- Width and gutter are independent cva axes, so `contained` + `flush` gives a centered column whose children own padding.
- Width is a layout property, so it snaps rather than tweens: key the column content and let it crossfade (`s02-pop-in` in the example) when the width changes.
- The example autoplays a calm width loop that pauses on hover/focus, hands over on interaction and parks under `prefers-reduced-motion`.

## Accessibility

- Plain `<div>` — it adds no landmark; landmarks come from children (`LayoutBody`, `LayoutFooter`, headers).
- Gutters keep content off the edges at 390px; `min-w-0` lets wide children shrink instead of overflowing.

## Do / don't

- Do place one wrapper per page region and let children be width-agnostic.
- Don't add `max-w-*`/`mx-auto` utilities to children to redo what the wrapper does.
- Don't use a bordered frame (`FrameLayout`) for mere centering — frames signal instrument regions.
