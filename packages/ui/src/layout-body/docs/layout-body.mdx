# Layout body

The page `<main>` region: flexible content between `LayoutHeader` and `LayoutFooter` inside a `LayoutFrame`. It owns page padding (density) and optional vertical scrolling, but no border - the shell owns the structure.

## Layout body or frame body?

- Use `layout-*` bodies for the document's main landmark: one per page, inside a page shell.
- Use `frame-*` bodies (`FrameBody`) as the middle region of a bordered instrument, between its header and footer strips.
- If the region needs a visible outline around it, it lives in a frame; if it is the primary content of the page, it is a layout body.

## When to use

- Use it exactly once per page, as the `<main>` inside `LayoutFrame`.
- Use `scroll` in a filled app shell (`LayoutFrame fillHeight` with a bounded height) so only the body scrolls while header/footer stay pinned.
- Use `density="flush"` when a `LayoutWrapper` or sections already own padding.
- Do not use it inside a `FrameLayout`/`FramePanel` - that middle region is `FrameBody`.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | - | Page content |
| `scroll` | `boolean` | `false` | Enable vertical scrolling (`data-scroll`, `overflow-y-auto`) |
| `variant` | `"default" \| "muted" \| "card"` | `"default"` | Body fill |
| `density` | `"flush" \| "compact" \| "comfortable"` | `"comfortable"` | Padding and gap |
| `className` | `string` | - | Merged after the component classes |

Slot: `layout-body` (with `data-scroll` when scrolling is enabled).

## Variants

- `variant`: `default` (transparent page canvas), `muted` (muted well), `card` (card fill for a well region).
- `density`: `flush` (no padding/gap), `compact`, `comfortable` (page padding, wider on `sm` and up).

## Accessibility

- Renders the page `<main>` landmark; use one per page so assistive navigation has a single main target.
- Scrolling content stays keyboard-reachable when it contains focusable controls; content wraps at 390px (`min-w-0`).
- Transitions collapse under `prefers-reduced-motion`.

## Do / don't

- Do give the parent frame a bounded height when using `scroll`, otherwise the body simply grows.
- Do keep header/footer outside the body so they stay fixed while it scrolls.
- Don't render a second `<main>` for a sidebar region - use `LayoutPanel`/`LayoutSection` inside the one body.
