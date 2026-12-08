# Attachment preview

One attachment card with image thumbnail, enlarge dialog and remove. Composer components form the prompt-input surface and its slots.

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
            setItems((current) =>
              current.filter((item) => item.name !== attachment.name),
            )
          }
        />
      ))}
      {items.length === 0 ? (
        <p className="text-sm font-normal text-muted-foreground">
          All attachments removed.
        </p>
      ) : null}
    </div>
  )
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- The textarea carries an aria-label; send state is disabled (not just dimmed) when empty.
- Focus-within lifts the whole surface so keyboard users can see where they are.
- Keyboard: `Enter` — Send the prompt; `Shift+Enter` — Insert a newline.

## Motion

- The surface lifts its shadow on focus-within (200ms, ease-smooth); the textarea auto-grows to its content.
- Send / stop states cross-fade in the same control — the bar never changes size.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- Prompt input is a system: tray, modes, model and send state.
- Keep the bar under ~72px tall on mobile.

## When not to use

- For plain comments between people — a simple textarea is enough.

## Related

- [`queued-message-bar`](#/docs/queued-message-bar) — Queued message bar
- [`draft-indicator`](#/docs/draft-indicator) — Draft indicator
