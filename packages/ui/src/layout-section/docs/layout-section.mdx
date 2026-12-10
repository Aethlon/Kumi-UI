# Layout section

A page-level `<section>` slice inside `LayoutBody`: a heading row (title, description, dotmatrix meta, actions) over a content region. It splits one page main into labelled slices, with hairline dividers between stacked sections when `divided`.

## Layout section or frame section?

- Use `layout-*` sections for document slices: chapters of a page, with page-scale titles and page padding. They are borderless by default.
- Use `frame-*` sections (`FrameSection`) as slices inside a bordered instrument, where compact titles and rules mark tool sub-regions.
- If the slice sits inside a bordered frame, it is a frame section; if it stacks directly in the page main, it is a layout section.

## When to use

- Use it to split one `LayoutBody` into labelled slices (Runs, Usage, Notes).
- Use `variant="divided"` for stacked sections so only the joins draw a rule.
- Use `density="flush"` when the body or a wrapper already owns padding.
- Do not use it as a standalone card on a page - use `LayoutPanel` for a bordered content panel.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | - | Section title |
| `description` | `ReactNode` | - | Supporting line under the title |
| `meta` | `string` | - | Dotmatrix telemetry meta beside the title |
| `actions` | `ReactNode` | - | Right-aligned controls (e.g. collapse toggle) |
| `children` | `ReactNode` | - | Section content |
| `variant` | `"default" \| "muted" \| "divided"` | `"default"` | Fill / divider rule |
| `density` | `"flush" \| "compact" \| "comfortable"` | `"comfortable"` | Padding |
| `className` | `string` | - | Merged after the component classes |

Slots: `layout-section`, `layout-section-header`, `layout-section-title`, `layout-section-description`, `layout-section-meta`, `layout-section-actions`, `layout-section-body`.

## Variants

- `default` - transparent page slice.
- `muted` - muted well fill.
- `divided` - top hairline on every slice except the first (`first:border-t-0`).
- Density controls padding only; `comfortable` is page-scale padding (`sm:px-6`).

## Accessibility

- Renders a semantic `<section>`; give it `aria-label` when the title text is not backed by a real heading.
- Collapse controls belong in `actions` as real buttons with `aria-expanded` and `aria-controls`, so keyboard focus and state come from the primitives. Reveal content with `grid-template-rows: 0fr → 1fr` + opacity (see the example) instead of unmounting it.
- Header actions keep 44px touch targets below `sm`; title/meta truncate or wrap at 390px without overflowing.
- The meta counter pops on change (`s02-pop-in`); the example autoplays a calm variant loop that pauses on hover/focus, hands over on interaction and parks under `prefers-reduced-motion`.

## Do / don't

- Do keep `meta` to short telemetry (counts, ranges).
- Do not nest `LayoutSection` inside `LayoutSection` - use sibling slices with dividers.
- Don't rebuild collapse behaviour with bare divs; wire a `Button` in `actions`.
