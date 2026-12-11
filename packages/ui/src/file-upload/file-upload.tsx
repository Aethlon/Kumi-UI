import * as React from "react"
import { UploadSimple } from "@phosphor-icons/react"

import { XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function FileUpload({
  className,
  label = "Drop files here, or click to browse",
  description,
  accept,
  multiple = true,
  files: filesProp,
  onFilesChange,
}: {
  className?: string
  label?: string
  description?: string
  accept?: string
  multiple?: boolean
  /** Controlled queued files. Omit for the built-in uncontrolled list. */
  files?: File[]
  onFilesChange?: (files: File[]) => void
}) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = React.useState(false)
  const [internalFiles, setInternalFiles] = React.useState<File[]>([])
  const files = filesProp ?? internalFiles

  function apply(next: File[]) {
    if (filesProp === undefined) setInternalFiles(next)
    onFilesChange?.(next)
  }

  function addFiles(list: FileList | null) {
    if (!list) return
    const incoming = Array.from(list)
    apply(multiple ? [...files, ...incoming] : incoming.slice(0, 1))
  }

  return (
    <div data-slot="file-upload" data-dragging={dragging || undefined} className={cn("grid w-full max-w-md min-w-0 gap-3", className)}>
      <div
        role="button"
        tabIndex={0}
        aria-label={label}
        data-dragging={dragging || undefined}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault()
            inputRef.current?.click()
          }
        }}
        onDragOver={(event) => {
          event.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault()
          setDragging(false)
          addFiles(event.dataTransfer.files)
        }}
        className={cn(
          "flex min-h-11 cursor-pointer touch-manipulation flex-col items-center justify-center gap-2 rounded-2xl border border-dashed px-6 py-8 text-center outline-none transition-[background-color,border-color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99]",
          dragging
            ? "border-brand bg-brand/10"
            : "border-border bg-muted/20 hover:border-brand/50 hover:bg-muted/40 focus-visible:bg-muted/40",
        )}
      >
        <UploadSimple
          size={20}
          weight="light"
          aria-hidden
          className={cn(
            "text-muted-foreground transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            dragging ? "-translate-y-0.5 text-brand" : null,
          )}
        />
        <p className="text-sm font-normal text-foreground">{label}</p>
        {description ? (
          <p className="text-xs font-normal text-muted-foreground">{description}</p>
        ) : null}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        className="sr-only"
        onChange={(event) => {
          addFiles(event.target.files)
          event.target.value = ""
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        <span key={files.length} className="s02-pop-in inline-block">
          {files.length} file{files.length === 1 ? "" : "s"} queued
        </span>
      </p>
      <div
        data-slot="file-upload-list"
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-250 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          files.length > 0 ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          {files.length > 0 ? (
            <ul className="s02-list-in grid gap-1.5">
              {files.map((file, index) => (
                <li
                  key={`${file.name}-${index}`}
                  className="flex min-h-11 items-center gap-3 rounded-lg bg-muted/50 px-3 py-2 transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-muted/70"
                >
                  <span className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
                    {file.name}
                  </span>
                  <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground">
                    {formatSize(file.size)}
                  </span>
                  <button
                    type="button"
                    aria-label={`Remove ${file.name}`}
                    onClick={() => apply(files.filter((_, i) => i !== index))}
                    className="inline-flex size-11 min-h-11 min-w-11 shrink-0 touch-manipulation items-center justify-center rounded-md text-muted-foreground outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-muted hover:text-foreground focus-visible:bg-muted focus-visible:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.92]"
                  >
                    <XIcon className="size-3.5" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export { FileUpload }
