# Frame panel

A single bordered instrument panel: header strip (`FrameHeader`), padded body, and optional footer strip (`FrameFooter`), at an inner `rounded-lg` radius so panels can nest inside a `FrameLayout`.

## When to use

- Use it as one cell/unit inside a `FrameLayout` grid or any dashboard row — one metric, log, or tool per panel.
- Use the `title`/`meta`/`actions` and `footer`/`footerMeta` props for built-in strips; compose `FrameSection`s inside the body for sub-slices.
- Do not use it as the outermost page frame — that is `FrameLayout` (`rounded-2xl`, holds several panels).
- Do not use it for generic marketing/content cards — use `Card` for those; a panel signals an instrument region.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | Header strip title |
| `description` | `ReactNode` | — | Header strip secondary line |
| `meta` | `string` | — | Header dotmatrix meta |
| `actions` | `ReactNode` | — | Header right-aligned controls |
| `footer` | `ReactNode` | — | Footer strip content |
| `footerMeta` | `string` | — | Footer dotmatrix meta |
| `children` | `ReactNode` | — | Body content |
| `variant` | `"default" \| "quiet" \| "muted"` | `"default"` | Panel fill/outline |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Body padding and strip padding |
| `className` | `string` | — | Merged after the component classes |

Slots: `frame-panel`, `frame-panel-body`, plus the nested `frame-header` / `frame-footer` strips when present.

## Variants

- `default` — card fill, hairline `/35` outline.
- `quiet` — background fill, fainter `/25` outline (nested inside a muted frame).
- `muted` — muted fill for secondary panels.
- Sizes `sm` / `default` / `lg` scale body padding and matching strip padding together.

## Accessibility

- Renders a `<section>`; pass `aria-label` when the panel needs a landmark name distinct from its visible title.
- Header/footer actions are real buttons with visible focus rings; body copy truncates/wraps at 390px.
- Header and footer strips collapse and expand with an inline `grid-template-rows` reveal (320ms in, 200ms out); collapsed strips are `inert` while their exit finishes.
- Transitions collapse under `prefers-reduced-motion`.

## Do / don't

- Do keep one instrument concern per panel; split dense regions into `FrameSection`s or sibling panels.
- Do not nest `FramePanel` inside `FramePanel` — nest one level inside `FrameLayout` at most.
- Don't rebuild the header/footer strips by hand — use the props so rules and spacing stay aligned.
