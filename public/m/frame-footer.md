# Frame footer

Bordered instrument footer strip: summary content, dotmatrix meta, and right-aligned actions, separated from the body by a hairline rule. It is a `<footer>` element meant to sit at the bottom of a `FrameLayout` or `FramePanel` — or any bordered instrument box.

## When to use

- Use it as the bottom strip of a bordered frame/panel where a summary, count, or primary action belongs.
- Use `variant="quiet"` when the surrounding frame is already bordered and a second rule would double up.
- Do not use it as a page/site footer with link columns and legal copy — for page structure use `LayoutFooter`.
- Do not use it for sticky form action bars that must follow scroll; keep it in normal flow inside the frame.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | Leading summary content |
| `meta` | `string` | — | Dotmatrix telemetry meta (counts, ids, status) |
| `actions` | `ReactNode` | — | Right-aligned controls |
| `variant` | `"default" \| "quiet" \| "card"` | `"default"` | Strip fill and rule |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Strip padding |
| `className` | `string` | — | Merged after the component classes |

Slots: `frame-footer`, `frame-footer-content`, `frame-footer-meta`, `frame-footer-actions`.

## Variants

- `default` — muted fill with top hairline.
- `quiet` — transparent, no top rule (nested inside an already-ruled frame).
- `card` — card fill with top hairline.
- Sizes `sm` / `default` / `lg` scale strip padding only.

## Accessibility

- Renders a semantic `<footer>` element; scoped inside a panel it is not a page contentinfo landmark.
- Content and actions wrap at 390px instead of overflowing; actions keep their own visible `focus-visible` rings.
- A changed `meta` value re-mounts its cell and settles in with a 200ms tween (`s02-item-in`), so counts and timestamps are readable as they update.
- Colour transitions are eased tweens and collapse under `prefers-reduced-motion`.

## Do / don't

- Do keep `meta` to short telemetry; put sentences in `children`.
- Do pass real buttons as `actions` so focus and keyboard behaviour come from the primitives.
- Don't stack two `FrameFooter`s, and don't place page-level legal/footer links here.
