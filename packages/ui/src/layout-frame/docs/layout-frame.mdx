# Layout frame

The outermost page shell: a borderless flex column that arranges the page landmark slots - `LayoutHeader` (banner), `LayoutBody` (`<main>`), `LayoutFooter` (contentinfo) - top to bottom. It draws no outline of its own; the slots inside it are the structure.

## Layout shell or instrument frame?

- Use `layout-*` for page structure: shells, banners, main regions and footers that describe the document itself. They are borderless or carry a single hairline rule, and they use real landmark elements.
- Use `frame-*` for a contained instrument on a page: a bordered box with a header strip, panels and a footer strip that signals "tool", not "page". See `FrameLayout`.
- Reach for `LayoutFrame` when the whole viewport (or a stage-sized region) is the page; reach for `FrameLayout` when one widget among others needs a boundary.

## When to use

- Use it once at the root of a page or app shell, optionally with `fillHeight` so the body flexes between header and footer.
- Compose `LayoutHeader`, `LayoutBody` and `LayoutFooter` as children; do not rebuild landmarks by hand.
- Do not use it as a bordered card - that is `FrameLayout` (rounded-2xl instrument) or `Card` (content card).
- Do not nest a `LayoutFrame` inside another `LayoutFrame`.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `fillHeight` | `boolean` | `false` | Stretch to parent height (`data-fill`, `min-h-full`) |
| `variant` | `"default" \| "quiet" \| "muted"` | `"default"` | Shell fill: background, transparent, or muted well |
| `children` | `ReactNode` | - | Page landmark slots |
| `className` | `string` | - | Merged after the component classes |

Slot: `layout-frame` (with `data-fill` when `fillHeight` is set).

## Variants

- `default` - background fill, the normal page canvas.
- `quiet` - transparent, lets the surrounding surface show through.
- `muted` - muted well fill for a page region sitting on a card surface.

## Accessibility

- Plain `<div>` - it adds no landmark; `LayoutHeader`, `LayoutBody` and `LayoutFooter` provide banner, main and contentinfo.
- `min-w-0` keeps wide children from overflowing at 390px.
- Fill transitions are eased tweens and collapse under `prefers-reduced-motion`.

## Do / don't

- Do put exactly one `LayoutBody` (main) inside a frame.
- Do use `LayoutWrapper` inside the body for width/gutters instead of max-width utilities on children.
- Don't give a frame a border or radius to make it look like a card - use `FrameLayout` for that signal.
