# Frame body

The middle region of a bordered instrument frame: a flexible column that sits between `FrameHeader` and `FrameFooter` strips inside a `FrameLayout` or `FramePanel`. It owns padding/density and optional vertical scrolling, but no border of its own — the parent frame owns the outline.

## When to use

- Use it inside `FrameLayout` / `FramePanel` (or a hand-bordered frame) as the content region between strips.
- Use `scroll` when the frame has a fixed height and only the body should scroll.
- Use `density="flush"` when children (rows, tables, sections) draw their own padding and rules.
- Do not use it as a page `<main>` — for page structure use `LayoutBody`.
- Do not use it for page sections with headings — use `FrameSection` inside the body.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | Body content |
| `scroll` | `boolean` | `false` | Enable vertical scrolling (`data-scroll`, `overflow-y-auto`, contained overscroll, keyboard-focusable region) |
| `variant` | `"default" \| "muted" \| "card"` | `"default"` | Body fill |
| `density` | `"flush" \| "compact" \| "comfortable"` | `"comfortable"` | Padding and gap |
| `className` | `string` | — | Merged after the component classes |

Slot: `frame-body` (with `data-scroll` when scrolling is enabled).

## Variants

- `variant`: `default` (transparent), `muted` (muted well), `card` (card fill).
- `density`: `flush` (no padding/gap), `compact`, `comfortable`.

## Accessibility

- Plain `<div>` region — give the parent frame an accessible name if the body needs one. With `scroll`, the region itself becomes a keyboard stop (`tabIndex 0`, inset `focus-visible` ring) so arrow keys scroll it even when its content has nothing focusable, and `overscroll-behavior: contain` stops the page from scrolling past its end.
- Rows truncate at 390px (`min-w-0` + `truncate`) instead of overflowing.
- Transitions collapse under `prefers-reduced-motion`.

## Do / don't

- Do set a bounded height on the parent frame when using `scroll`, otherwise the body simply grows.
- Do keep header/footer strips outside the body so they stay fixed while it scrolls.
- Don't nest a bordered `FrameBody` inside another `FrameBody` without a frame between them.
