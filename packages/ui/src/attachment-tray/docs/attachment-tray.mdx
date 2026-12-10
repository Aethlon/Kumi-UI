# Attachment tray

Removable chips for files attached to a prompt. Chips enter with a fade-and-lift and leave through a 180ms eased exit before removal reaches the owner, so the row never snaps while it reflows.

## Installation

```bash
npx shadcn@latest add @kumi/attachment-tray
```

## Usage

```tsx
import { AttachmentTray } from "@kumi/ui/attachment-tray"

export default function AttachmentTrayDemo() {
  const [items, setItems] = useState([
    { id: "1", name: "reference.png", meta: "1.2 MB" },
    { id: "2", name: "brief.md", meta: "8 KB" },
  ])
  return (
    <AttachmentTray
      attachments={items}
      onRemove={(id) => setItems((current) => current.filter((item) => item.id !== id))}
    />
  )
}
```

## API

| Prop | Type | Description |
| --- | --- | --- |
| `attachments` | `{ id: string; name: string; meta?: string }[]` | Files to render as chips |
| `onRemove` | `(id: string) => void` | Fired after the exit tween when a chip's Remove button commits |
| `className` | string | Classes merged onto the list (`role="list"`, `aria-label="Attachments"`) |

## Accessibility

- Each chip's Remove button is named (`Remove reference.png`) and is a 44px target on touch screens.
- Holding a chip (500ms, filling rose bar) or swiping it left past ~48px *reveals* remove — the rose dot and printed hint name the state, a short swipe snaps back, Escape or a right swipe dismisses, and nothing is removed by the gesture itself. Shift+F10 on the Remove button reveals from the keyboard.
- Reduced motion collapses the enter/exit tweens to the end state.

## Motion

- Chips press at `active:scale-[0.98]` (120ms, snappy ease) and keep their 180ms eased exit (`--ease-exit`) before removal reaches the owner.
- While a chip is dragged its position follows the finger 1:1 with no transition; only the release settles back (150ms snappy) or commits.
- The remove hint opens and collapses on an inline `grid-template-rows: 0fr → 1fr` + opacity tween (200ms, `--ease-smooth`), keyed by `data-state` on `[data-slot="attachment-tray-reveal"]`.
- The example calmly adds/removes chips every 2.8s, pausing on hover/focus and stopping permanently on first interaction; no loop under reduced motion.

## When to use

- Composer attachment strips with several small files.

## When not to use

- A single rich file card with thumbnail/enlarge — use `AttachmentPreview`.

## Related

- [`context-meter`](#/docs/context-meter) — Context meter
- [`model-selector`](#/docs/model-selector) — Model selector
