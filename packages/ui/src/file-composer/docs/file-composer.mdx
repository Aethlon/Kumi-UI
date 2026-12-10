# File Composer

A prompt composer that carries file chips. Attached files sit in an `AttachmentTray` above the field, the attach button cycles a candidate pool when uncontrolled, and browser file drops are reported to the owner. The drop banner and empty hint reveal with a height tween instead of snapping.

## Installation

```bash
npx shadcn@latest add @kumi/file-composer
```

## Usage

```tsx
import { FileComposer, type FileComposerPayload } from "@kumi/ui/file-composer"
import type { Attachment } from "@kumi/ui/attachment-tray"

export default function FileComposerExample() {
  const [sent, setSent] = React.useState<FileComposerPayload[]>([])
  const [files, setFiles] = React.useState<Attachment[]>([{ id: "f1", name: "brief.md", meta: "8 KB" }])
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <FileComposer
        files={files}
        onFilesChange={setFiles}
        onFilesDropped={(dropped) =>
          setFiles((current) => [
            ...current,
            ...dropped.map((file, index) => ({ id: `drop-${index}`, name: file.name })),
          ])
        }
        onSubmit={(payload) => setSent((current) => [...current, payload])}
      />
      {sent.length ? <p className="text-xs text-muted-foreground">{sent.length} sent</p> : null}
    </div>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` / `onValueChange` | `string` / handler | — | Prompt text; forwarded to `PromptComposer` |
| `files` / `defaultFiles` / `onFilesChange` | `Attachment[]` / handler | `[]` | Attached chips; controlled or internal |
| `filePool` | `Attachment[]` | 3 demo files | Candidates the attach button cycles when uncontrolled |
| `onFilesDropped` | `(files: File[]) => void` | — | Browser `File` objects from a drag-drop |
| `onSubmit` | `(payload: FileComposerPayload) => void` | — | Receives `{ text, files }` |
| `placeholder` / `disabled` | `string` / `boolean` | `Ask about these files…` / `false` | Field state |
| `variant` / `size` | `default \| quiet` / `sm \| md` | `default` / `md` | Shell and density |
| `className` / `id` | `string` | — | Root classes and id |

## Accessibility

- The prompt field is labelled `Prompt`; the attach control is a named button; each chip's remove button names its file (`Remove brief.md`).
- The footer count is a polite live region and mirrors `data-file-count`, so a screen reader hears `1 FILE ATTACHED` as files come and go.
- Dragging is announced in the drop banner (`RELEASE TO ATTACH FILES`) as well as shown, so the state never depends on color.

## Motion

- The drop banner and empty hint use `grid-template-rows: 0fr → 1fr` plus opacity, driven by `data-dragging` and the file count (200ms, `--ease-snappy`).
- The brand dot in the banner breathes while dragging; the footer count and chip changes are eased, and every transition is disabled under `prefers-reduced-motion`.
- The attach button keeps a 44px target on touch screens (`min-h-11`) and presses to `scale(0.98)`.

## Do / Don't

- Do keep `files` controlled when your upload queue owns the list.
- Don't rely on the drop zone alone for keyboard users: the attach button is the equivalent path.
