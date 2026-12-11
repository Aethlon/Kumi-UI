import * as React from "react"
import { CheckIcon as Check, ClockIcon as Clock, XIcon as X } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { stageTrackerVariants, type StageTrackerVariantProps } from "./stage-tracker.variants"
import type { StageTrackerProps, StageTrackerStage, StageTrackerStatus } from "./stage-tracker.types"

const DEFAULT_STAGES: StageTrackerStage[] = [
  { id: "queued", label: "Queued", status: "complete", meta: "08:31", detail: "Run #4821 entered the queue" },
  { id: "build", label: "Build", status: "complete", meta: "08:38", detail: "Image built in 2m 14s" },
  { id: "test", label: "Test", status: "complete", meta: "08:42", detail: "312 passed, 0 failed" },
  { id: "deploy", label: "Deploy", status: "current", meta: "RUNNING", detail: "Rolling out to production" },
  { id: "verify", label: "Verify", status: "pending", detail: "Health checks after deploy" },
]

const STATUS_META: Record<StageTrackerStatus, { label: string }> = {
  complete: { label: "Complete" },
  current: { label: "Current" },
  pending: { label: "Pending" },
  failed: { label: "Failed" },
}

function resolveStatus(stage: StageTrackerStage, index: number, currentIndex: number | undefined): StageTrackerStatus {
  if (stage.status) return stage.status
  if (currentIndex === undefined) return "pending"
  if (index < currentIndex) return "complete"
  if (index === currentIndex) return "current"
  return "pending"
}

function StageTracker({
  label = "Pipeline stages",
  stages = DEFAULT_STAGES,
  currentIndex,
  selectedId,
  onSelectStage,
  className,
  variant,
  size,
  ...props
}: StageTrackerProps & StageTrackerVariantProps) {
  const resolved = stages.map((stage, index) => ({
    stage,
    index,
    status: resolveStatus(stage, index, currentIndex),
  }))
  const completeCount = resolved.filter((entry) => entry.status === "complete").length
  const reachedIndex = resolved.reduce(
    (best, entry, position) =>
      entry.status === "complete" || entry.status === "current" ? Math.max(best, position) : best,
    -1,
  )
  const fillPercent = resolved.length > 1 && reachedIndex >= 0 ? (reachedIndex / (resolved.length - 1)) * 100 : 0

  const currentStage = resolved.find((entry) => entry.status === "current") ?? resolved[resolved.length - 1]
  const [internalSelected, setInternalSelected] = React.useState<string | undefined>(undefined)
  const activeId = selectedId ?? internalSelected ?? currentStage?.stage.id
  const selected = resolved.find((entry) => entry.stage.id === activeId) ?? currentStage

  const summary =
    resolved.length === 0
      ? `${label}. No stages.`
      : `${label}. ${completeCount} of ${resolved.length} complete. ${resolved
          .map((entry) => `${entry.stage.label} (${STATUS_META[entry.status].label.toLowerCase()})`)
          .join(", ")}.`

  return (
    <div
      data-slot="stage-tracker"
      data-selected={selected?.stage.id}
      role="figure"
      aria-label={summary}
      className={cn(stageTrackerVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <span className="text-sm font-normal text-foreground">{label}</span>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {completeCount}/{resolved.length} COMPLETE
        </span>
      </div>

      {resolved.length === 0 ? (
        <p className="py-1 text-sm font-normal text-muted-foreground">No stages yet.</p>
      ) : (
        <>
          <div className="relative min-w-0">
            <span aria-hidden className="absolute inset-x-4 top-[1.375rem] h-0.5 -translate-y-1/2 rounded-full bg-muted" />
            <span
              aria-hidden
              className="absolute top-[1.375rem] left-4 h-0.5 max-w-[calc(100%-2rem)] -translate-y-1/2 rounded-full bg-brand transition-[width] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none"
              style={{ width: `${fillPercent}%` }}
            />
            <ol className="relative grid min-w-0" style={{ gridTemplateColumns: `repeat(${resolved.length}, minmax(0, 1fr))` }}>
              {resolved.map(({ stage, index, status }) => {
                const isSelected = selected?.stage.id === stage.id
                return (
                  <li key={stage.id} className="flex min-w-0 flex-col items-center gap-1.5 px-0.5">
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      aria-label={`${stage.label}, ${STATUS_META[status].label.toLowerCase()}${stage.meta ? `, ${stage.meta}` : ""}`}
                      onClick={() => {
                        setInternalSelected(stage.id)
                        onSelectStage?.(stage, index)
                      }}
                      className="flex min-h-11 min-w-11 items-center justify-center rounded-full outline-none transition-transform duration-150 ease-[var(--ease-snappy)] hover:scale-105 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-95 motion-reduce:transition-none"
                    >
                      <span
                        aria-hidden
                        className={cn(
                          "flex size-8 items-center justify-center rounded-full border transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                          status === "complete" && "border-rx-emerald/60 bg-rx-emerald text-background",
                          status === "current" && "border-brand bg-brand text-brand-foreground ring-2 ring-brand/40",
                          status === "pending" && "border-border/60 bg-background text-muted-foreground",
                          status === "failed" && "border-rx-rose/60 bg-rx-rose text-background",
                          isSelected && "scale-110",
                        )}
                      >
                        {status === "complete" ? (
                          <Check size={14} weight="light" aria-hidden />
                        ) : status === "failed" ? (
                          <X size={14} weight="light" aria-hidden />
                        ) : status === "current" ? (
                          <Clock size={14} weight="light" aria-hidden className="s02-breathe" />
                        ) : (
                          <span aria-hidden className="size-1.5 rounded-full bg-muted-foreground/60" />
                        )}
                      </span>
                    </button>
                    <span
                      className={cn(
                        "max-w-full truncate text-xs font-normal",
                        isSelected || status === "complete" || status === "current"
                          ? "text-foreground"
                          : "text-muted-foreground",
                      )}
                    >
                      {stage.label}
                    </span>
                    {stage.meta ? (
                      <span className="font-dotmatrix text-[0.65rem] whitespace-nowrap text-muted-foreground tabular-nums">
                        {stage.meta}
                      </span>
                    ) : null}
                  </li>
                )
              })}
            </ol>
          </div>

          {selected ? (
            <div
              key={selected.stage.id}
              aria-live="polite"
              className="s02-dialog-in flex min-w-0 flex-wrap items-center gap-2 rounded-lg border border-border/35 bg-muted/30 px-3 py-2"
            >
              <span className="text-sm font-normal text-foreground">{selected.stage.label}</span>
              {selected.stage.detail ? (
                <span className="truncate text-xs font-normal text-muted-foreground">{selected.stage.detail}</span>
              ) : null}
              {selected.stage.meta ? (
                <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">{selected.stage.meta}</span>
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

export { StageTracker }
