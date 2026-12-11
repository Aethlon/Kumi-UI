import * as React from "react"

import { FileIcon } from "../file-icon/file-icon"
import { ChevronDownIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

export interface DiffTimelineEdit {
  label: string
  added: number
  removed: number
}

export interface DiffTimelineFile {
  path: string
  added: number
  removed: number
  edits?: DiffTimelineEdit[]
}

/* DiffTimeline — bars scale to the largest file so proportions stay readable. */
function DiffTimeline({
  files,
  className,
}: {
  files: DiffTimelineFile[]
  className?: string
}) {
  const baseId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const [expanded, setExpanded] = React.useState<Set<number>>(() =>
    files.length > 0 ? new Set([0]) : new Set(),
  )

  const maxTotal = React.useMemo(
    () =>
      files.reduce(
        (max, file) => Math.max(max, file.added + file.removed),
        0,
      ),
    [files],
  )
  const totalAdded = files.reduce((sum, file) => sum + file.added, 0)
  const totalRemoved = files.reduce((sum, file) => sum + file.removed, 0)

  function toggle(index: number) {
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })
  }

  return (
    <div
      data-slot="diff-timeline"
      className={cn(
        "w-full max-w-xl rounded-2xl bg-card p-2 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-center gap-3 px-3 pt-2 pb-1">
        <span className="text-micro">Changed files</span>
        <span className="ml-auto font-dotmatrix text-xs text-muted-foreground">
          {files.length} {files.length === 1 ? "file" : "files"} ·{" "}
          <span className="text-rx-emerald">+{totalAdded}</span>{" "}
          <span className="text-rx-rose">−{totalRemoved}</span>
        </span>
      </div>

      {files.length === 0 ? (
        <p className="px-3 py-8 text-center text-sm font-normal text-muted-foreground">
          No changed files.
        </p>
      ) : (
        <ul className="flex flex-col">
          {files.map((file, index) => {
            const edits = file.edits ?? []
            const isOpen = expanded.has(index)
            const panelId = `${baseId}-edits-${index}`
            const addWidth =
              maxTotal > 0 ? (file.added / maxTotal) * 100 : 0
            const delWidth =
              maxTotal > 0 ? (file.removed / maxTotal) * 100 : 0

            return (
              <li key={`${file.path}-${index}`}>
                <button
                  type="button"
                  aria-expanded={edits.length > 0 ? isOpen : undefined}
                  aria-controls={edits.length > 0 ? panelId : undefined}
                  disabled={edits.length === 0}
                  onClick={() => toggle(index)}
                  data-open={edits.length > 0 ? isOpen || undefined : undefined}
                  className={cn(
                    "flex min-h-11 w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                    "focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
                    edits.length > 0 &&
                      "hover:bg-accent/60 active:bg-accent disabled:hover:bg-transparent",
                  )}
                >
                  <FileIcon filename={file.path} />
                  <span className="min-w-0 flex-1 truncate font-dotmatrix text-xs text-foreground">
                    {file.path}
                  </span>

                  <span
                    aria-hidden
                    className="flex h-1.5 w-24 shrink-0 overflow-hidden rounded-full bg-muted sm:w-32"
                  >
                    <span
                      className="h-full bg-rx-emerald transition-[width] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none"
                      style={{ width: `${addWidth}%` }}
                    />
                    <span
                      className="h-full bg-rx-rose transition-[width] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none"
                      style={{ width: `${delWidth}%` }}
                    />
                  </span>

                  <span className="shrink-0 font-dotmatrix text-xs whitespace-nowrap">
                    <span className="text-rx-emerald">+{file.added}</span>{" "}
                    <span className="text-rx-rose">−{file.removed}</span>
                  </span>

                  {edits.length > 0 ? (
                    <ChevronDownIcon
                      size={16}
                      aria-hidden
                      className={cn(
                        "shrink-0 text-muted-foreground transition-transform duration-[var(--duration-layout)] ease-[var(--ease-smooth)]",
                        isOpen && "rotate-180",
                      )}
                    />
                  ) : (
                    <span aria-hidden className="w-4 shrink-0" />
                  )}
                </button>

                {edits.length > 0 ? (
                  <div
                    id={panelId}
                    data-open={isOpen || undefined}
                    aria-hidden={!isOpen}
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                  <ul
                    className="mt-1 mb-2 ml-9 flex min-h-0 flex-col gap-0.5 overflow-hidden border-l border-border/30 pl-4"
                  >
                    {edits.map((edit, editIndex) => (
                      <li
                        key={`${edit.label}-${editIndex}`}
                        className="flex items-center gap-3 py-1"
                      >
                        <span className="min-w-0 flex-1 truncate text-sm font-normal text-muted-foreground">
                          {edit.label}
                        </span>
                        <span className="shrink-0 font-dotmatrix text-xs whitespace-nowrap">
                          {edit.added > 0 ? (
                            <span className="text-rx-emerald">
                              +{edit.added}
                            </span>
                          ) : (
                            <span className="text-muted-foreground/60">+0</span>
                          )}{" "}
                          {edit.removed > 0 ? (
                            <span className="text-rx-rose">−{edit.removed}</span>
                          ) : (
                            <span className="text-muted-foreground/60">−0</span>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                  </div>
                ) : null}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export { DiffTimeline }
