# Block Card

A generic content block card for page builders: a preview area with a block type badge, a drag handle affordance, duplicate/delete actions, and a visibility toggle.

## When to use

- Use it for each movable block in a page builder canvas that needs a preview, a type label, and block-level actions.
- Do not use it as a general-purpose card for content that never moves — use `Card` instead.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| title | string | — | Block name in the header; also names the actions |
| blockType | string | — | Block type label rendered as a badge |
| blockId | string | — | Telemetry ID shown in dotmatrix type |
| description | string | — | Secondary line under the title |
| visible | boolean | — | Controlled visibility; omit for internal state |
| defaultVisible | boolean | true | Initial visibility when uncontrolled |
| onVisibleChange | (visible: boolean) => void | — | Fired when the visibility switch changes |
| onDuplicate | () => void | — | When provided, renders a duplicate button |
| onDelete | () => void | — | When provided, renders a delete button |
| dragHandleLabel | string | "Drag to reorder block" | Accessible name for the grip affordance |
| disabled | boolean | false | Disables the switch and actions |
| variant | "default" \| "muted" | "default" | Card surface |
| size | "sm" \| "md" | "md" | Header and preview padding |
| state | "visible" \| "hidden" | derived | `hidden` renders a dashed hairline; derived from `visible` when omitted |
| children | ReactNode | — | Preview content; dimmed while the block is hidden |

## Variants

- **variant** — `default` (card surface) or `muted` (quiet well).
- **size** — `sm` or `md` padding.
- **state** — `visible` or `hidden` (dashed border). The preview area dims to 50% opacity while hidden; the header controls stay full strength.

## Accessibility

- The grip is a decorative affordance with an accessible name (`dragHandleLabel`, exposed as an `img` role) so assistive tech announces that the block can be reordered; actual reordering is owned by the page builder.
- Visibility is a real `Switch` with an `aria-label` naming the block ("Show Hero block"), so the toggle is operable by keyboard and announced on/off.
- Duplicate and delete are icon buttons with block-specific `aria-label`s and visible focus rings.
- The preview dimming transitions with an eased tween and collapses under `prefers-reduced-motion`.

## Motion & touch

- Visibility changes tween the preview dim and the status-dot tone (emerald visible / amber hidden, always paired with the printed `Visible`/`Hidden` word) over an eased 200ms; everything collapses under `prefers-reduced-motion`.
- Duplicate/delete and the drag affordance grow to 44px targets on coarse pointers (`pointer-coarse:min-h-11`); the switch keeps its locked geometry.
- The example autoplays a calm 2.6s visibility cycle, pauses on hover/focus, hands over permanently on the first interaction, and stays static under reduced motion.

## Do / Don't

- Do pass `onDuplicate`/`onDelete` only when the builder supports those operations — absent handlers hide the buttons.
- Do keep preview children short; the preview is a thumbnail, not the editor.
- Don't nest interactive editors inside the preview — the header already owns the block's actions.
