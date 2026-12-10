# Layout header

The page banner: a semantic `<header>` at the top of a `LayoutFrame`, with a title, optional description, dotmatrix meta and right-aligned actions. It carries a single bottom hairline and roomier padding than an instrument strip, and it can pin itself with `sticky`.

## Layout banner or instrument strip?

- Use `layout-*` headers for the document itself: the top of a page or app shell, where a banner landmark belongs.
- Use `frame-*` headers (`FrameHeader`) as the top strip of a bordered instrument (`FrameLayout`, `FramePanel`), where the muted fill and rule signal a tool region.
- If the region needs a border around it, the header is a frame strip; if the region is the page, it is a layout banner.

## When to use

- Use it once per page shell, inside `LayoutFrame` above `LayoutBody`.
- Use `sticky` for app shells where the banner must stay visible while the body scrolls; it renders an opaque background (`data-sticky`).
- Do not use it inside a bordered panel - that strip is `FrameHeader`.
- Do not use it for navigation bars or marketing hero headings; compose nav and headings in `actions`/`children` instead.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | - | Banner title, truncated on narrow widths |
| `description` | `ReactNode` | - | Secondary line under the title |
| `meta` | `string` | - | Dotmatrix telemetry meta (ids, timestamps) |
| `actions` | `ReactNode` | - | Right-aligned controls (small buttons) |
| `sticky` | `boolean` | `false` | Pin to top of the scroll container (`data-sticky`) |
| `children` | `ReactNode` | - | Extra leading content under the title block |
| `variant` | `"default" \| "quiet" \| "muted"` | `"default"` | Hairline rule and fill |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Banner padding |
| `className` | `string` | - | Merged after the component classes |

Slots: `layout-header`, `layout-header-title`, `layout-header-description`, `layout-header-meta`, `layout-header-actions`.

## Variants

- `default` - background fill with a bottom hairline; the opaque fill also backs `sticky`.
- `quiet` - transparent, no rule (when a surrounding shell already rules).
- `muted` - muted well fill with a bottom hairline.
- Sizes `sm` / `default` / `lg` scale padding only.

## Accessibility

- Renders the page `<header>` banner landmark; use only one per page shell.
- Title truncates instead of overflowing at 390px; actions keep their own visible `focus-visible` rings.
- Colour transitions collapse under `prefers-reduced-motion`; sticky positioning itself is not animated.

## Do / don't

- Do keep `meta` to short telemetry - sentences belong in `description` or the body.
- Do pass real buttons as `actions` so focus and keyboard behaviour come from the primitives.
- Don't nest a `LayoutHeader` inside a `FramePanel` - use `FrameHeader` for instrument strips.
