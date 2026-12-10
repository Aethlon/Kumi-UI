import * as React from "react"

import { FileComposer, type FileComposerPayload } from "@kumi/ui/file-composer"
import type { Attachment } from "@kumi/ui/attachment-tray"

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
