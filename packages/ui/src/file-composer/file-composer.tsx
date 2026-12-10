import * as React from "react"
import { Paperclip } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { AttachmentTray, type Attachment } from "../attachment-tray/attachment-tray"
import { Button } from "../button/button"
import { PromptComposer } from "../prompt-composer/prompt-composer"
import { fileComposerVariants, type FileComposerVariantProps } from "./file-composer.variants"
import type { FileComposerProps } from "./file-composer.types"

const DEFAULT_POOL: Attachment[] = [
  { id: "file-pool-1", name: "brief.md", meta: "8 KB" },
  { id: "file-pool-2", name: "tokens.json", meta: "12 KB" },
  { id: "file-pool-3", name: "relay-logs.txt", meta: "240 KB" },
]

function FileComposer({
  className, variant, size, value, defaultValue, placeholder = "Ask about these files\u2026",
  disabled = false, files, defaultFiles = [], filePool = DEFAULT_POOL,
  onValueChange, onFilesChange, onFilesDropped, onSubmit, id,
}: FileComposerProps & FileComposerVariantProps) {
  const [internalFiles, setInternalFiles] = React.useState<Attachment[]>(defaultFiles)
  const [dragging, setDragging] = React.useState(false)
  const current = files ?? internalFiles

  function setFiles(next: Attachment[]) {
    if (files === undefined) setInternalFiles(next)
    onFilesChange?.(next)
  }

  function attachNext() {
    const next = filePool.find((item) => !current.some((c) => c.id === item.id))
    if (next) setFiles([...current, next])
  }

  return (
    <div
      id={id}
      data-slot="file-composer"
      data-dragging={dragging || undefined}
      className={cn(fileComposerVariants({ variant, size }), dragging && "border-brand/60 bg-accent", className)}
      onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault()
        setDragging(false)
        const dropped = Array.from(e.dataTransfer.files)
        if (dropped.length) onFilesDropped?.(dropped)
      }}
    >
      {current.length === 0 ? (
        <p className="mb-2 rounded-lg border border-dashed border-border/35 px-3 py-2.5 text-center font-dotmatrix text-[0.7rem] text-muted-foreground">
          DROP FILES HERE OR ATTACH
        </p>
      ) : null}
      <PromptComposer
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        onSubmit={(text) => onSubmit?.({ text, files: current })}
        placeholder={placeholder}
        disabled={disabled}
        attachments={
          current.length > 0 ? (
            <AttachmentTray attachments={current} onRemove={(fid) => setFiles(current.filter((f) => f.id !== fid))} />
          ) : undefined
        }
        leftActions={
          <Button type="button" variant="secondary" size="sm" disabled={disabled} onClick={attachNext} className="gap-1">
            <Paperclip size={13} weight="light" aria-hidden /> Attach
          </Button>
        }
        footer={
          <span className="truncate">
            {current.length ? `${current.length} FILE${current.length === 1 ? "" : "S"} ATTACHED \u00b7 ENTER SENDS` : "NO FILES \u00b7 ENTER SENDS"}
          </span>
        }
      />
    </div>
  )
}

export { FileComposer }
