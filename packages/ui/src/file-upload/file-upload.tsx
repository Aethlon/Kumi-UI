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
  onFilesChange,
}: {
  className?: string
  label?: string
  description?: string
  accept?: string
  multiple?: boolean
  onFilesChange?: (files: File[]) => void
}) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = React.useState(false)
  const [files, setFiles] = React.useState<File[]>([])

  function apply(next: File[]) {
    setFiles(next)
    onFilesChange?.(next)
  }

  function addFiles(list: FileList | null) {
    if (!list) return
    const incoming = Array.from(list)
    apply(multiple ? [...files, ...incoming] : incoming.slice(0, 1))
  }

  return (
    <div data-slot="file-upload" className={cn("grid max-w-md gap-3", className)}>
      <div
        role="button"
        tabIndex={0}
        aria-label={label}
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
          "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed px-6 py-8 text-center outline-none transition-colors duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50",
          dragging
            ? "border-brand bg-brand/10"
            : "border-border bg-muted/20 hover:bg-muted/40",
        )}
      >
        <UploadSimple size={20} weight="light" className="text-muted-foreground" />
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
        onChange={(event) => addFiles(event.target.files)}
      />
      {files.length > 0 ? (
        <ul className="grid gap-1.5">
          {files.map((file, index) => (
            <li
              key={`${file.name}-${index}`}
              className="flex items-center gap-3 rounded-lg bg-muted/50 px-3 py-2"
            >
              <span className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
                {file.name}
              </span>
              <span className="font-dotmatrix text-xs text-muted-foreground">
                {formatSize(file.size)}
              </span>
              <button
                type="button"
                aria-label={`Remove ${file.name}`}
                onClick={() => apply(files.filter((_, i) => i !== index))}
                className="inline-flex items-center justify-center rounded-md p-1 text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60"
              >
                <XIcon className="size-3.5" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

export { FileUpload }
