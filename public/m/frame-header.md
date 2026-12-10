# Frame header

Bordered instrument header strip: title, optional description, dotmatrix meta, and right-aligned actions, separated from the body by a hairline rule. It is a `<header>` element meant to sit at the top of a `FrameLayout` or `FramePanel` — or any bordered instrument box.

## When to use

- Use it as the top strip of a bordered frame/panel (`FrameLayout`, `FramePanel`, or a hand-bordered container) where the title and telemetry meta need a fixed strip.
- Use `variant="quiet"` when the surrounding frame is already bordered on all sides and a second rule would double up.
- Do not use it as a page/site header or navigation bar — for page structure use a plain `<header>` inside `LayoutFrame`, and for nav use the navigation primitives.
- Do not use it for marketing section headings — use `SectionBlock` for eyebrow + heading + description hierarchy.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | Strip title, truncated on narrow widths |
| `description` | `ReactNode` | — | Secondary line under the title |
| `meta` | `string` | — | Dotmatrix telemetry meta (ids, counts, timestamps) |
| `actions` | `ReactNode` | — | Right-aligned controls (small buttons) |
| `children` | `ReactNode` | — | Extra leading content under the title block |
| `variant` | `"default" \| "quiet" \| "card"` | `"default"` | Strip fill and rule |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Strip padding |
| `className` | `string` | — | Merged after the component classes |

Slots: `frame-header`, `frame-header-title`, `frame-header-description`, `frame-header-meta`, `frame-header-actions`.

## Variants

- `default` — muted fill with bottom hairline.
- `quiet` — transparent, no bottom rule (nested inside an already-ruled frame).
- `card` — card fill with bottom hairline.
- Sizes `sm` / `default` / `lg` scale strip padding only.

## Accessibility

- Renders a semantic `<header>` element; when scoped inside a bordered panel it is not a page banner.
- Title text truncates rather than overflowing at 390px; actions keep their own visible `focus-visible` rings from the button primitives.
- A changed `meta` value re-mounts its cell and settles in with a 200ms tween (`s02-item-in`), so counters and timestamps are readable as they update.
- Colour transitions are eased tweens and collapse under `prefers-reduced-motion`.

## Do / don't

- Do keep `meta` short telemetry (ids, counts) — long copy belongs in `description` or the body.
- Do pass real buttons as `actions` so focus and keyboard behaviour come from the primitives.
- Don't nest a `FrameHeader` inside another `FrameHeader`, and don't use it as the only heading of a document section — add a real heading in the body if the title needs heading semantics.
