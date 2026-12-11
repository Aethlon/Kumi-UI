import * as React from "react"
import { FileIcon as File, GitDiffIcon as GitDiff } from "@kumi/icons"

import { AgentSurfaceHeader, AgentTelemetryStrip } from "../agent-ui"
import { Badge } from "../badge/badge"
import { cn } from "@kumi/utils"
import { runDiffVariants, type RunDiffVariantProps } from "./run-diff.variants"
import type { RunDiffFile, RunDiffFileStatus, RunDiffProps } from "./run-diff.types"

function statusBadge(status: RunDiffFileStatus) {
  switch (status) {
    case "added":
      return { variant: "outline" as const, className: "text-rx-emerald" }
    case "deleted":
      return { variant: "destructive" as const, className: "" }
    case "renamed":
      return { variant: "outline" as const, className: "text-rx-violet" }
    default:
      return { variant: "secondary" as const, className: "" }
  }
}

function RunDiff({
  files = [],
  runsChanged,
  title = "Run diff",
  subtitle,
  onSelect,
  className,
  variant,
  size,
  ...props
}: RunDiffProps & RunDiffVariantProps) {
  const [selectedIdx, setSelectedIdx] = React.useState(0)
  const selected: RunDiffFile | undefined = files[Math.min(selectedIdx, Math.max(0, files.length - 1))]

  const counts = React.useMemo(() => {
    const tally: Record<RunDiffFileStatus, number> = { added: 0, modified: 0, deleted: 0, renamed: 0 }
    for (const file of files) tally[file.status] += 1
    return tally
  }, [files])

  const additions = files.reduce((sum, file) => sum + Math.max(0, file.additions ?? 0), 0)
  const deletions = files.reduce((sum, file) => sum + Math.max(0, file.deletions ?? 0), 0)

  const cells = [
    { id: "files", label: "Files", value: <span key={files.length} className="s02-pop-in inline-block motion-reduce:animate-none">{files.length}</span> },
    { id: "added", label: "Added", value: <span key={`a-${counts.added}`} className="s02-pop-in inline-block text-rx-emerald motion-reduce:animate-none">{counts.added}</span> },
    { id: "modified", label: "Modified", value: <span key={`m-${counts.modified}`} className="s02-pop-in inline-block text-rx-amber motion-reduce:animate-none">{counts.modified}</span> },
    { id: "deleted", label: "Deleted", value: <span key={`d-${counts.deleted}`} className="s02-pop-in inline-block text-rx-rose motion-reduce:animate-none">{counts.deleted}</span> },
    ...(runsChanged !== undefined ? [{ id: "runs", label: "Runs", value: <span key={`r-${runsChanged}`} className="s02-pop-in inline-block motion-reduce:animate-none">{runsChanged}</span> }] : []),
  ]

  return (
    <section
      data-slot="run-diff"
      data-selected-file={selected?.id ?? selected?.path}
      aria-label={title}
      className={cn(runDiffVariants({ variant, size }), className)}
      {...props}
    >
      <AgentSurfaceHeader
        icon={<GitDiff size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <span className="font-dotmatrix text-[0.68rem] tabular-nums">
            <span className="text-rx-emerald">+{additions}</span>{" "}
            <span className="text-rx-rose">-{deletions}</span>
          </span>
        }
      />

      <AgentTelemetryStrip cells={cells} />

      {files.length > 0 ? (
        <>
          <ol className="flex min-w-0 flex-col gap-1">
            {files.map((file, index) => {
              const badge = statusBadge(file.status)
              const isSelected = selected === file
              return (
                <li
                  key={file.id ?? `${file.path}-${index}`}
                  style={{ animationDelay: `${Math.min(index, 9) * 30}ms` }}
                  className="s02-reveal min-w-0 motion-reduce:animate-none"
                >
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    aria-label={`${file.path}, ${file.status}`}
                    onClick={() => {
                      setSelectedIdx(index)
                      onSelect?.(file, index)
                    }}
                    className={cn(
                      "flex min-h-11 w-full min-w-0 items-center gap-2 rounded-lg px-2 py-1.5 text-left transition-[background-color,transform] duration-150 ease-[var(--ease-snappy)] outline-none active:scale-[0.995] focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none sm:min-h-9",
                      isSelected ? "bg-muted/75 shadow-[var(--shadow-surface)]" : "hover:bg-muted/40",
                    )}
                  >
                    <File size={14} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
                    <span className="min-w-0 flex-1 truncate font-dotmatrix text-[0.7rem] text-foreground">
                      {file.path}
                    </span>
                    <Badge
                      variant={badge.variant}
                      className={cn("shrink-0 font-dotmatrix text-[0.6rem] transition-colors duration-200 ease-[var(--ease-snappy)]", badge.className)}
                    >
                      {file.status.toUpperCase()}
                    </Badge>
                    <span className="shrink-0 font-dotmatrix text-[0.65rem] whitespace-nowrap tabular-nums">
                      <span className="text-rx-emerald">+{file.additions ?? 0}</span>{" "}
                      <span className="text-rx-rose">-{file.deletions ?? 0}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>

          {selected ? (
            <p
              key={selected.id ?? selected.path}
              aria-live="polite"
              className="s02-reveal truncate rounded-lg bg-muted/40 px-3 py-2 font-dotmatrix text-[0.7rem] text-muted-foreground motion-reduce:animate-none"
            >
              {selected.path} · {selected.status.toUpperCase()} · +{selected.additions ?? 0} -{selected.deletions ?? 0}
            </p>
          ) : null}
        </>
      ) : (
        <p className="rounded-lg bg-muted/40 px-3 py-2.5 text-sm font-normal text-muted-foreground">
          No changes in this run.
        </p>
      )}
    </section>
  )
}

export { RunDiff }
