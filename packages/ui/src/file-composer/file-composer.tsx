import * as React from "react"
import { PaperclipIcon as Paperclip } from "@kumi/icons"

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
      <div
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
          dragging ? "[grid-template-rows:1fr] opacity-100" : "[grid-template-rows:0fr] opacity-0",
        )}
        aria-hidden={!dragging}
      >
        <div className="min-h-0 overflow-hidden">
          <p className="mb-2 flex items-center justify-center gap-2 rounded-lg border border-brand/50 bg-accent px-3 py-2.5 font-dotmatrix text-[0.7rem] text-foreground" aria-live="polite">
            <span aria-hidden className="s02-breathe size-1.5 shrink-0 rounded-full bg-brand" />
            {dragging ? "RELEASE TO ATTACH FILES" : "\u00A0"}
          </p>
        </div>
      </div>
      <div
        data-slot="file-composer-hint"
        data-visible={current.length === 0 && !dragging || undefined}
        aria-hidden={current.length > 0 || dragging}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
          current.length === 0 && !dragging
            ? "[grid-template-rows:1fr] opacity-100"
            : "[grid-template-rows:0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <p className="mb-2 rounded-lg border border-dashed border-border/35 px-3 py-2.5 text-center font-dotmatrix text-[0.7rem] text-muted-foreground">
            DROP FILES HERE OR ATTACH
          </p>
        </div>
      </div>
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
          <Button type="button" variant="secondary" size="sm" disabled={disabled} onClick={attachNext} className="min-h-11 gap-1 sm:min-h-8">
            <Paperclip size={13} weight="light" aria-hidden /> Attach
          </Button>
        }
        footer={
          <span className="truncate transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none" aria-live="polite" data-file-count={current.length}>
            <span key={current.length} className="s02-pop-in inline-block">
              {current.length ? `${current.length} FILE${current.length === 1 ? "" : "S"} ATTACHED \u00b7 ENTER SENDS` : "NO FILES \u00b7 ENTER SENDS"}
            </span>
          </span>
        }
      />
    </div>
  )
}

export { FileComposer }
