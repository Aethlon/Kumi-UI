import * as React from "react"
import {
  ArrowClockwiseIcon as ArrowClockwise,
  FileTextIcon as FileText,
  UploadSimpleIcon as UploadSimple,
  XIcon as X,
} from "@kumi/icons"

import { Button } from "../button/button"
import { Progress } from "../progress/progress"
import { cn } from "@kumi/utils"

interface DropzoneFile {
  id: string
  name: string
  ext: string
  size: string
  progress: number
  status: "uploading" | "done" | "error"
  eta?: string
}

function Dropzone({
  initialFiles = [
    { id: "f1", name: "trace-eu-west.json", ext: "JSON", size: "1.4 MB", progress: 100, status: "done" },
    { id: "f2", name: "architecture-spec.pdf", ext: "PDF", size: "3.8 MB", progress: 64, status: "uploading", eta: "4s left" },
    { id: "f3", name: "spans-corrupt.csv", ext: "CSV", size: "820 KB", progress: 22, status: "error" },
  ],
  className,
}: {
  initialFiles?: DropzoneFile[]
  className?: string
}) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [files, setFiles] = React.useState<DropzoneFile[]>(initialFiles)
  const [dragOver, setDragOver] = React.useState(false)

  function addFileList(list: FileList | null) {
    if (!list) return
    const next: DropzoneFile[] = Array.from(list).map((file, idx) => {
      const ext = (file.name.split(".").pop() ?? "FILE").toUpperCase()
      return {
        id: `up-${Date.now()}-${idx}`,
        name: file.name,
        ext,
        size: `${Math.max(1, Math.round(file.size / 1024))} KB`,
        progress: 100,
        status: "done",
      }
    })
    setFiles((prev) => [...next, ...prev])
  }

  return (
    <section
      data-slot="dropzone"
      aria-label="File dropzone"
      className={cn("flex w-full max-w-md flex-col gap-3", className)}
    >
      <div
        onDragOver={(e) => {
          e.preventDefault()
          setDragOver(true)
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragOver(false)
          addFileList(e.dataTransfer.files)
        }}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            inputRef.current?.click()
          }
        }}
        data-drag-over={dragOver || undefined}
        className={cn(
          "flex cursor-pointer flex-col items-center gap-2 rounded-2xl border border-dashed border-border/50 bg-card px-5 py-7 text-center shadow-[var(--shadow-card)] transition-[background-color,border-color,transform] duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-muted/35 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99] motion-reduce:transition-none",
          dragOver ? "border-foreground bg-muted/65" : "hover:bg-muted/35",
        )}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          className="sr-only"
          aria-label="Choose files to upload"
          onChange={(e) => addFileList(e.target.files)}
        />
        <span className="grid size-10 place-items-center rounded-xl bg-muted/65 text-foreground shadow-[var(--shadow-surface)]">
          <UploadSimple size={18} weight="light" aria-hidden />
        </span>
        <p className="text-sm text-foreground">Drop files here or tap to browse</p>
        <p className="font-dotmatrix text-[0.65rem] text-muted-foreground">
          JSON · PDF · CSV UP TO 25 MB
        </p>
      </div>

      {files.length > 0 ? (
        <ul className="grid gap-1.5">
          {files.map((file) => (
            <li
              key={file.id}
              data-status={file.status}
              className="s02-list-in flex flex-col gap-1.5 rounded-xl bg-card p-3 shadow-[var(--shadow-surface)]"
            >
              <div className="flex items-center gap-2.5">
                <span className="grid size-7 shrink-0 place-items-center rounded-md bg-muted font-dotmatrix text-[0.6rem] text-foreground">
                  {file.ext}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs text-foreground">{file.name}</p>
                  <p className="flex flex-wrap items-center gap-x-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground">
                    <span>
                      {file.size}
                      {file.eta ? ` · ${file.eta}` : ""}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span
                        aria-hidden
                        className={cn(
                          "size-1.5 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                          file.status === "done" && "bg-rx-emerald",
                          file.status === "uploading" && "bg-rx-sky",
                          file.status === "error" && "bg-rx-rose",
                        )}
                      />
                      {file.status === "done"
                        ? "DONE"
                        : file.status === "uploading"
                          ? `UPLOADING ${file.progress}%`
                          : "FAILED"}
                    </span>
                  </p>
                </div>
                {file.status === "error" ? (
                  <Button
                    size="icon-xs"
                    variant="secondary"
                    className="min-h-11 min-w-11 sm:min-h-6 sm:min-w-6"
                    aria-label={`Retry ${file.name}`}
                    onClick={() =>
                      setFiles((prev) =>
                        prev.map((f) =>
                          f.id === file.id ? { ...f, status: "done", progress: 100 } : f,
                        ),
                      )
                    }
                  >
                    <ArrowClockwise size={12} weight="light" />
                  </Button>
                ) : (
                  <FileText size={13} weight="light" className="text-muted-foreground" aria-hidden />
                )}
                <Button
                  size="icon-xs"
                  variant="ghost"
                  className="min-h-11 min-w-11 sm:min-h-6 sm:min-w-6"
                  aria-label={`Remove ${file.name}`}
                  onClick={() => setFiles((prev) => prev.filter((f) => f.id !== file.id))}
                >
                  <X size={12} weight="light" />
                </Button>
              </div>
              {file.status === "uploading" ? <Progress value={file.progress} /> : null}
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  )
}

export { Dropzone }
export type { DropzoneFile }
