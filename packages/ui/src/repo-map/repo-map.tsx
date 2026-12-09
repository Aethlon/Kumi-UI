import * as React from "react"
import { cn } from "@kumi/utils"

interface RepoMapFile {
  path: string
  lines: number
  agent?: string
  edited?: boolean
}

function RepoMap({
  files,
  title = "Repository map",
  className,
}: {
  files: RepoMapFile[]
  title?: string
  className?: string
}) {
  const [selectedPath, setSelectedPath] = React.useState<string | null>(
    () => files.find((f) => f.agent)?.path ?? files[0]?.path ?? null,
  )
  const totalLines = Math.max(1, files.reduce((sum, f) => sum + f.lines, 0))
  const selected = files.find((f) => f.path === selectedPath)

  return (
    <section
      data-slot="repo-map"
      aria-label={title}
      className={cn(
        "flex w-full max-w-2xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-micro">{title}</p>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {files.length} FILES · {totalLines.toLocaleString()} LOC
        </span>
      </div>

      <div className="flex min-h-36 flex-wrap gap-1.5">
        {files.map((file) => {
          const pct = Math.max(14, (file.lines / totalLines) * 100)
          const active = file.path === selectedPath
          return (
            <button
              key={file.path}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedPath(file.path)}
              style={{ flex: `${pct} 1 ${Math.max(96, pct * 2)}px` }}
              className={cn(
                "flex min-h-16 flex-col justify-between rounded-lg p-2.5 text-left transition-all duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                file.edited
                  ? "bg-muted/85 shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--foreground)_28%,transparent)]"
                  : "bg-muted/35 hover:bg-muted/55",
                active && "ring-2 ring-foreground",
              )}
            >
              <div className="flex items-center justify-between gap-1.5">
                <span className="truncate font-dotmatrix text-[0.7rem] text-foreground">
                  {file.path.split("/").pop()}
                </span>
                {file.agent ? (
                  <span className="shrink-0 rounded bg-foreground px-1.5 py-0.5 font-dotmatrix text-[0.55rem] text-background uppercase">
                    {file.agent}
                  </span>
                ) : null}
              </div>
              <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                {file.lines}L
              </span>
            </button>
          )
        })}
      </div>

      {selected ? (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-muted/40 px-3 py-2 text-xs">
          <span className="truncate font-dotmatrix text-foreground">{selected.path}</span>
          <span className="font-dotmatrix text-muted-foreground">
            {selected.lines} LINES{selected.agent ? ` · ACTIVE: ${selected.agent}` : ""}
          </span>
        </div>
      ) : null}
    </section>
  )
}

export { RepoMap }
export type { RepoMapFile }
