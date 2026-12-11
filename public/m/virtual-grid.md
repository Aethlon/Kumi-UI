# Virtual Grid

Scroll-sliced grid: only the visible window (plus overscan) is rendered, with spacer rows preserving the full scroll height. The header sticks inside the scroll region and a status line announces the visible range.

## When to use

- Use for datasets with hundreds or thousands of rows.
- Use `data-grid` for small editable datasets — virtualization keeps values as `ReactNode`, editing is not built in.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| columns | `VirtualGridColumn[]` | `[]` | `{ key, label, align? }` |
| rows | `VirtualGridRowData[]` | `[]` | `{ id, values: Record<string, ReactNode> }` |
| rowHeight | `number` | `37` | Row height in px used for windowing |
| height | `number` | `320` | Viewport height in px |
| overscan | `number` | `8` | Extra rows rendered on each side |
| caption | `ReactNode` | — | Table caption (also the scroll region label when a string) |
| labels | `{ showing? }` | built-in | Status template with `{from}`/`{to}`/`{total}` |
| emptyMessage | `ReactNode` | "No rows." | Shown when empty |

The scroll region is focusable (`tabIndex=0`) so keyboard users can scroll it; at 390px wide it scrolls horizontally inside its own container.

## Interaction & motion

- The footer prints the visible range in words and carries a `--brand` progress fill that tweens its width (300ms, `--ease-smooth`) as the window moves; the root exposes `data-start` / `data-end` / `data-total`.
- Row hover is an eased 150ms background tween. Long content scrolls inside the viewport (`overscroll-contain`) — nothing overflows at 390px.
- Under `prefers-reduced-motion` the progress fill snaps without a transition and the window still renders correctly.
- The living example scrolls one viewport page every 2.6s, pauses on hover/focus, hands over permanently on the first press, wheel or key scroll, and stays static under reduced motion.
