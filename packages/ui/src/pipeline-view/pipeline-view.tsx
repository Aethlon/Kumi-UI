import * as React from "react"
import {
  CircleCheckIcon as CheckCircle,
  Loader2Icon as CircleNotch,
  ClockIcon as Clock,
  GitBranchIcon as GitBranch,
  SkipForwardIcon as SkipForward,
  OctagonXIcon as XCircle,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { pipelineViewVariants, type PipelineViewVariantProps } from "./pipeline-view.variants"
import type { PipelineStage, PipelineStageStatus, PipelineViewProps } from "./pipeline-view.types"

const DEFAULT_STAGES: PipelineStage[] = [
  { id: "install", label: "Install dependencies", status: "passed", duration: "48s", detail: "Cached 1.2 GB layer" },
  { id: "lint", label: "Lint", status: "passed", duration: "1m 12s", detail: "0 warnings" },
  { id: "test", label: "Unit tests", status: "passed", duration: "3m 44s", detail: "312 passed, 0 failed" },
  { id: "build", label: "Build", status: "running", duration: "2m 05s", detail: "Bundling production assets" },
  { id: "deploy", label: "Deploy preview", status: "queued", detail: "Waits for build" },
]

const STATUS_META: Record<PipelineStageStatus, { label: string; className: string }> = {
  passed: { label: "Passed", className: "text-rx-emerald" },
  running: { label: "Running", className: "text-brand" },
  failed: { label: "Failed", className: "text-rx-rose" },
  queued: { label: "Queued", className: "text-muted-foreground" },
  skipped: { label: "Skipped", className: "text-muted-foreground" },
}

function StatusIcon({ status }: { status: PipelineStageStatus }) {
  if (status === "passed") return <CheckCircle size={18} weight="light" aria-hidden className="shrink-0 text-rx-emerald" />
  if (status === "running") {
    return (
      <CircleNotch
        size={18}
        weight="light"
        aria-hidden
        className="shrink-0 animate-spin text-brand motion-reduce:animate-none"
      />
    )
  }
  if (status === "failed") return <XCircle size={18} weight="light" aria-hidden className="shrink-0 text-rx-rose" />
  if (status === "skipped") return <SkipForward size={18} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
  return <Clock size={18} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
}

function PipelineView({
  title = "CI pipeline",
  runId = "#4821",
  stages = DEFAULT_STAGES,
  selectedId,
  onSelectStage,
  className,
  variant,
  size,
  ...props
}: PipelineViewProps & PipelineViewVariantProps) {
  const resolved = stages.map((stage) => ({ stage, status: stage.status ?? ("queued" as PipelineStageStatus) }))
  const passedCount = resolved.filter((entry) => entry.status === "passed").length
  const failedCount = resolved.filter((entry) => entry.status === "failed").length

  const runningStage = resolved.find((entry) => entry.status === "running")
  const firstIncomplete = resolved.find((entry) => entry.status !== "passed")
  const [internalSelected, setInternalSelected] = React.useState<string | undefined>(undefined)
  const activeId = selectedId ?? internalSelected ?? runningStage?.stage.id ?? firstIncomplete?.stage.id
  const selected = resolved.find((entry) => entry.stage.id === activeId) ?? runningStage ?? firstIncomplete

  return (
    <div data-slot="pipeline-view" className={cn(pipelineViewVariants({ variant, size }), className)} {...props}>
      <div className="flex min-w-0 flex-wrap items-start justify-between gap-x-3 gap-y-1">
        <div className="flex min-w-0 items-center gap-2.5">
          <GitBranch size={18} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <div className="min-w-0">
            <p className="truncate text-sm font-normal text-foreground">{title}</p>
            <p className="mt-0.5 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">RUN {runId}</p>
          </div>
        </div>
        <span aria-live="polite" className="shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          {passedCount}/{resolved.length} PASSED{failedCount > 0 ? ` · ${failedCount} FAILED` : ""}
        </span>
      </div>

      {resolved.length === 0 ? (
        <p className="py-1 text-sm font-normal text-muted-foreground">No pipeline stages yet.</p>
      ) : (
        <>
          <ol className="s02-list-in flex flex-col overflow-hidden rounded-lg border border-border/35 bg-muted/30">
            {resolved.map(({ stage, status }, index) => {
              const isSelected = selected?.stage.id === stage.id
              return (
                <li key={stage.id} className={cn(index > 0 && "border-t border-border/35")}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    aria-label={`${stage.label}, ${STATUS_META[status].label.toLowerCase()}${stage.duration ? `, took ${stage.duration}` : ""}`}
                    onClick={() => {
                      setInternalSelected(stage.id)
                      onSelectStage?.(stage, index)
                    }}
                    className={cn(
                      "flex min-h-11 w-full min-w-0 items-center gap-3 px-3 py-2.5 text-left outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] focus-visible:bg-accent/60 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset active:scale-[0.99] motion-reduce:transition-none motion-reduce:active:scale-100",
                      isSelected ? "bg-accent/60 text-foreground" : "text-foreground hover:bg-accent/40",
                    )}
                  >
                    <StatusIcon status={status} />
                    <span className="min-w-0 flex-1">
                      <span
                        className={cn(
                          "block truncate text-sm font-normal",
                          status === "queued" || status === "skipped" ? "text-muted-foreground" : "text-foreground",
                        )}
                      >
                        {stage.label}
                      </span>
                      {stage.meta ? (
                        <span className="block truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
                          {stage.meta}
                        </span>
                      ) : null}
                    </span>
                    <span className={cn("shrink-0 font-dotmatrix text-[0.65rem] whitespace-nowrap tabular-nums", STATUS_META[status].className)}>
                      {STATUS_META[status].label.toUpperCase()}
                    </span>
                    {stage.duration ? (
                      <span className="shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
                        {stage.duration}
                      </span>
                    ) : null}
                  </button>
                </li>
              )
            })}
          </ol>

          {selected ? (
            <div
              key={selected.stage.id}
              data-status={selected.status}
              aria-live="polite"
              className="flex min-w-0 flex-wrap items-center gap-2 rounded-lg border border-border/35 bg-muted/30 px-3 py-2 transition-[background-color,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
            >
              <StatusIcon status={selected.status} />
              <span className="text-sm font-normal text-foreground">{selected.stage.label}</span>
              {selected.stage.detail ? (
                <span className="truncate text-xs font-normal text-muted-foreground">{selected.stage.detail}</span>
              ) : null}
              {selected.stage.duration ? (
                <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">{selected.stage.duration}</span>
              ) : null}
              <Badge variant="outline" className="ml-auto h-5 rounded-md px-1.5 py-0">
                <span className="font-dotmatrix text-[0.65rem] leading-none">
                  {STATUS_META[selected.status].label.toUpperCase()}
                </span>
              </Badge>
            </div>
          ) : null}
        </>
      )}
    </div>
  )
}

export { PipelineView }
