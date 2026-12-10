# File Composer

A prompt composer carrying AttachmentTray file chips, with drag-drop intake. Composer components form the prompt-input surface and its slots.

## Installation

```bash
npx shadcn@latest add @kumi/file-composer
```

## Usage

```tsx
import { FileComposer, type FileComposerPayload } from "@/components/ui/file-composer"

export default function FileComposerExample() {
  const [sent, setSent] = React.useState<FileComposerPayload[]>([])
  const [files, setFiles] = React.useState<Attachment[]>([
    { id: "f1", name: "brief.md", meta: "8 KB" },
  ])
  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <FileComposer
        files={files}
        onFilesChange={setFiles}
        onFilesDropped={(dropped) =>
          setFiles((c) => [
            ...c,
            ...dropped.map((f, i) => ({ id: `drop-${Date.now()}-${i}`, name: f.name })),
          ])
        }
        onSubmit={(p) => setSent((c) => [...c, p])}
      />
      {sent.length ? (
        <ul className="flex flex-col gap-1" aria-label="Submitted file prompts">
          {sent.map((p, i) => (
            <li key={i} className="truncate font-dotmatrix text-[0.7rem] text-muted-foreground">
              [{p.files.map((f) => f.name).join(", ") || "no files"}] {p.text}
            </li>
          ))}
        </ul>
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

- [`full-composer`](#/docs/full-composer) — Full Composer
- [`image-composer`](#/docs/image-composer) — Image Composer
