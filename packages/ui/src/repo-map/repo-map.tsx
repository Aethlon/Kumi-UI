import * as React from "react"
import { FolderOpenIcon as FolderOpen } from "@kumi/icons"

import {
  AgentMark,
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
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
  subtitle,
  showTelemetry = true,
  selectedPath,
  onSelectPath,
  className,
}: {
  files: RepoMapFile[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  selectedPath?: string | null
  onSelectPath?: (path: string) => void
  className?: string
}) {
  const [internalSelectedPath, setInternalSelectedPath] = React.useState<string | null>(
    () => files.find((f) => f.agent)?.path ?? files[0]?.path ?? null,
  )
  const activePath = selectedPath ?? internalSelectedPath
  const totalLines = Math.max(1, files.reduce((sum, f) => sum + f.lines, 0))
  const editedCount = files.filter((f) => f.edited).length
  const activeAgents = new Set(files.map((f) => f.agent).filter(Boolean)).size
  const selected = files.find((f) => f.path === activePath)

  return (
    <AgentSurface
      data-slot="repo-map"
      aria-label={title}
      className={cn("max-w-2xl", className)}
    >
      <AgentSurfaceHeader
        icon={<FolderOpen size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <AgentStatusPill
            status={activeAgents > 0 ? "running" : "done"}
            label={activeAgents > 0 ? `${activeAgents} Active` : "Idle"}
          />
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Files", value: files.length },
            { label: "Lines", value: totalLines.toLocaleString() },
            { label: "Modified", value: editedCount },
            { label: "Agents", value: activeAgents },
          ]}
        />
      ) : null}

      <div className="flex min-h-36 flex-wrap gap-1.5">
        {files.map((file) => {
          const pct = Math.max(14, (file.lines / totalLines) * 100)
          const active = file.path === activePath
          return (
            <button
              key={file.path}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setInternalSelectedPath(file.path)
                onSelectPath?.(file.path)
              }}
              style={{ flex: `${pct} 1 ${Math.max(96, pct * 2)}px` }}
              className={cn(
                "flex min-h-16 flex-col justify-between rounded-lg p-2.5 text-left transition-[background-color,color,transform,box-shadow] duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-muted/55 focus-visible:bg-muted/55 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99] motion-reduce:transition-none motion-reduce:active:scale-100",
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
                  <span className="inline-flex shrink-0 items-center gap-1 rounded bg-foreground px-1.5 py-0.5 font-dotmatrix text-[0.55rem] text-background uppercase">
                    <AgentMark name={file.agent} solid active size="sm" className="scale-75" />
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
        <div
          aria-live="polite"
          data-selected-path={selected.path}
          className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-muted/40 px-3 py-2 text-xs transition-[background-color,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
        >
          <span className="truncate font-dotmatrix text-foreground">{selected.path}</span>
          <span className="font-dotmatrix text-muted-foreground tabular-nums">
            {selected.lines} LINES{selected.agent ? ` · ACTIVE: ${selected.agent}` : ""}
          </span>
        </div>
      ) : null}
    </AgentSurface>
  )
}

export { RepoMap }
export type { RepoMapFile }
