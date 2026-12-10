# Layout footer

The page contentinfo footer: a semantic `<footer>` closing a `LayoutFrame`, with summary content, dotmatrix meta and right-aligned actions under a single top hairline. The fill stays transparent by default - the page canvas ends here.

## Layout footer or instrument strip?

- Use `layout-*` footers to close a document: legal lines, page meta and page-level actions.
- Use `frame-*` footers (`FrameFooter`) as the bottom strip of a bordered instrument, where a muted fill and rule mark the end of a tool region mid-page.
- If more page content follows below the footer, it was an instrument strip, not a page footer.

## When to use

- Use it once per page shell, inside `LayoutFrame` below `LayoutBody`.
- Use `variant="muted"` when the page region sits on a card surface and needs separation.
- Do not use it as a panel action bar inside a frame - that is `FrameFooter`.
- Do not use it for sticky form action bars that must follow scroll; keep page footers in normal flow.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | - | Leading summary content, truncated on narrow widths |
| `meta` | `string` | - | Dotmatrix telemetry meta (counts, status) |
| `actions` | `ReactNode` | - | Right-aligned controls |
| `variant` | `"default" \| "quiet" \| "muted"` | `"default"` | Top rule and fill |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Footer padding |
| `className` | `string` | - | Merged after the component classes |

Slots: `layout-footer`, `layout-footer-content`, `layout-footer-meta`, `layout-footer-actions`.

## Variants

- `default` - top hairline, transparent fill (the page canvas shows through).
- `quiet` - transparent, no top rule.
- `muted` - muted well fill with a top hairline.
- Sizes `sm` / `default` / `lg` scale padding only.

## Accessibility

- Renders the page `<footer>` contentinfo landmark; use only one per page.
- Content and actions wrap at 390px instead of overflowing; actions keep their own visible `focus-visible` rings.
- Colour transitions collapse under `prefers-reduced-motion`.

## Do / don't

- Do keep `meta` to short telemetry - sentences belong in `children`.
- Do pass real buttons as `actions` so focus and keyboard behaviour come from the primitives.
- Don't stack two page footers, and don't rebuild a panel action bar with a layout footer.
