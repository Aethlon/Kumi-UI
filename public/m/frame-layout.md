# Frame layout

The outer bordered instrument frame on a page: a `rounded-2xl` shell with an optional header strip (`FrameHeader`), an unpadded body region, and an optional footer strip (`FrameFooter`). It arranges inner parts — `FramePanel`s, `FrameSection`s, a `FrameBody` — inside one clearly bounded instrument.

## When to use

- Use it when a whole tool/instrument region needs one outer boundary with strips (dashboards, consoles, inspectors).
- Fill the body with `FramePanel`s (inner units, `rounded-lg`) and/or `FrameSection`s; let `FrameBody` own scroll/padding when needed.
- Do not use it as page structure — for page shells with landmarks use `LayoutFrame`. A frame is a contained instrument on a page, not the page itself.
- Do not use it for a single simple card — use `FramePanel` (one unit) or `Card` (content card) instead.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | Header strip title |
| `description` | `ReactNode` | — | Header strip secondary line |
| `meta` | `string` | — | Header dotmatrix meta |
| `actions` | `ReactNode` | — | Header right-aligned controls |
| `footer` | `ReactNode` | — | Footer strip content |
| `footerMeta` | `string` | — | Footer dotmatrix meta |
| `children` | `ReactNode` | — | Body content, rendered unpadded |
| `variant` | `"default" \| "quiet" \| "muted"` | `"default"` | Frame fill/outline |
| `className` | `string` | — | Merged after the component classes |

Slots: `frame-layout`, `frame-layout-body`, plus the nested `frame-header` / `frame-footer` strips when present.

## Variants

- `default` — card fill, hairline `/35` outline, soft card shadow ring.
- `quiet` — background fill, fainter `/25` outline.
- `muted` — muted fill for frames sitting on a card surface.

## Accessibility

- Renders a `<section>`; pass `aria-label` to name the instrument region.
- Header/footer actions are real buttons with visible focus rings; body content wraps/truncates at 390px (panel grids stack).
- Transitions collapse under `prefers-reduced-motion`.

## Motion

- Header and footer strips expand and collapse with an inline reveal (`grid-template-rows` `0fr → 1fr` plus opacity): 320ms decelerating in, 200ms accelerating out, reversible mid-tween.
- A collapsed strip stays mounted but `inert`, so its exit has real content to collapse and nothing hidden stays reachable.

## Do / don't

- Do nest at most one panel level: `FrameLayout` → `FramePanel`/`FrameSection` → content.
- Do put custom strips via the props instead of hand-rolling bordered divs, so rules stay aligned.
- Don't use it as a site/page shell, and don't nest a `FrameLayout` inside another `FrameLayout`.
