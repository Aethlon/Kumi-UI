# Attachment preview

One attachment card with an image thumbnail (or file icon), an enlarge dialog, and remove. The card is the composer's per-file surface.

## Installation

```bash
npx shadcn@latest add @kumi/attachment-preview
```

## Usage

```tsx
import { AttachmentPreview, type PreviewAttachment } from "@kumi/ui/attachment-preview"

export default function AttachmentPreviewDemo() {
  const [items, setItems] = useState<PreviewAttachment[]>([
    { name: "relay-diagram.png", src: SVG, meta: "640×400 · 18 KB" },
    { name: "session-notes.md", meta: "8 KB" },
  ])

  return (
    <div className="flex flex-wrap gap-3">
      {items.map((attachment) => (
        <AttachmentPreview
          key={attachment.name}
          attachment={attachment}
          onRemove={() =>
            setItems((current) => current.filter((item) => item.name !== attachment.name))
          }
        />
      ))}
    </div>
  )
}
```

## API

| Prop | Type | Description |
| --- | --- | --- |
| `attachment` | `{ name: string; src?: string; meta?: string }` | File name, optional image source and dotmatrix size/meta line |
| `onRemove` | `() => void` | Shows the Remove button; fires only from that button |
| `onOpen` | `() => void` | Fired when the enlarge dialog opens |
| `className` | string | Classes merged onto the card (`data-loaded`, `data-revealed`, `data-holding` expose state) |

## Accessibility

- Enlarge and Remove are named buttons (`Enlarge relay.png`, `Remove relay.png`) with 44px targets at every width; the dialog is labelled by the file name and closes on Escape.
- Holding the card (500ms, filling rose bar; drift, release, or Escape cancels) only *reveals* remove — the rose dot and printed "Remove ready" hint name the state, the visible Remove button commits, and Shift+F10 on a focused control inside the card reveals from the keyboard. Nothing is deleted by the hold itself.
- Thumbnails fade in on load; reduced motion keeps the loaded end state.

## Motion

- Hover/press use the snappy ease (120–200ms) with `active:scale-[0.98]` on the icon buttons; the image cross-fades in on load.
- The remove hint opens on an inline `grid-template-rows: 0fr → 1fr` + opacity tween (200ms, `--ease-smooth`) and collapses back before it unmounts, keyed off `data-state` on `[data-slot="attachment-preview-reveal"]`.
- The example cycles a highlight across attachments every 2.8s, pausing on hover/focus and stopping permanently on first interaction; it stays static under reduced motion.

## When to use

- Composer attachment rows where each file needs a thumbnail, enlarge, and remove.

## When not to use

- A strip of many removable files — use `AttachmentTray` chips instead.

## Related

- [`queued-message-bar`](#/docs/queued-message-bar) — Queued message bar
- [`draft-indicator`](#/docs/draft-indicator) — Draft indicator
