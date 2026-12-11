import * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import {
  CircleCheckIcon as CheckCircle,
  Loader2Icon as CircleNotch,
  ClockIcon as Clock,
  RocketIcon as Rocket,
  OctagonXIcon as XCircle,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { ProgressIndicator, ProgressTrack } from "../progress/progress"
import { deployProgressVariants, type DeployProgressVariantProps } from "./deploy-progress.variants"
import type { DeployProgressProps, DeployStep, DeployStepStatus } from "./deploy-progress.types"

const DEFAULT_STEPS: DeployStep[] = [
  { id: "build", label: "Build", status: "complete", duration: "2m 14s" },
  { id: "test", label: "Test", status: "complete", duration: "4m 02s" },
  { id: "push", label: "Push image", status: "running", duration: "—" },
  { id: "verify", label: "Verify health", status: "pending" },
  { id: "announce", label: "Announce", status: "pending" },
]

const STATUS_META: Record<DeployStepStatus, { label: string; text: string }> = {
  complete: { label: "Complete", text: "text-rx-emerald" },
  running: { label: "Running", text: "text-brand" },
  pending: { label: "Pending", text: "text-muted-foreground" },
  failed: { label: "Failed", text: "text-rx-rose" },
}

function resolveStatus(step: DeployStep, index: number, currentIndex: number | undefined): DeployStepStatus {
  if (step.status) return step.status
  if (currentIndex === undefined) return "pending"
  if (index < currentIndex) return "complete"
  if (index === currentIndex) return "running"
  return "pending"
}

function StatusIcon({ status }: { status: DeployStepStatus }) {
  if (status === "complete") {
    return <CheckCircle size={18} weight="light" aria-hidden className="shrink-0 text-rx-emerald" />
  }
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
  if (status === "failed") {
    return <XCircle size={18} weight="light" aria-hidden className="shrink-0 text-rx-rose" />
  }
  return <Clock size={18} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
}

function DeployProgress({
  title = "Deploy to production",
  version = "v1.24.0",
  steps = DEFAULT_STEPS,
  currentIndex,
  selectedId,
  onSelectStep,
  onAdvance,
  advanceLabel = "Advance step",
  className,
  variant,
  size,
  ...props
}: DeployProgressProps & DeployProgressVariantProps) {
  const resolved = steps.map((step, index) => ({ step, index, status: resolveStatus(step, index, currentIndex) }))
  const completeCount = resolved.filter((entry) => entry.status === "complete").length
  const failed = resolved.some((entry) => entry.status === "failed")
  const percent = resolved.length > 0 ? Math.round((completeCount / resolved.length) * 100) : 0
  const fill = failed ? "bg-rx-rose" : percent >= 100 ? "bg-rx-emerald" : "bg-brand"

  const runningStep = resolved.find((entry) => entry.status === "running")
  const firstIncomplete = resolved.find((entry) => entry.status !== "complete")
  const [internalSelected, setInternalSelected] = React.useState<string | undefined>(undefined)
  const activeId = selectedId ?? internalSelected ?? runningStep?.step.id ?? firstIncomplete?.step.id
  const selected = resolved.find((entry) => entry.step.id === activeId) ?? runningStep ?? firstIncomplete

  return (
    <div data-slot="deploy-progress" data-percent={percent} data-complete={percent >= 100 || undefined} className={cn(deployProgressVariants({ variant, size }), className)} {...props}>
      <div className="flex min-w-0 items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <Rocket size={18} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <div className="min-w-0">
            <p className="truncate text-sm font-normal text-foreground">{title}</p>
            <p className="mt-0.5 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">{version}</p>
          </div>
        </div>
        <span aria-live="polite" className="shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          {completeCount}/{resolved.length} · {percent}%
        </span>
      </div>

      <ProgressPrimitive.Root
        value={percent}
        min={0}
        max={100}
        aria-label={`${title} progress`}
        aria-valuetext={`${percent}% complete, ${completeCount} of ${resolved.length} steps done`}
        className="w-full"
      >
        <ProgressTrack className="h-2">
          <ProgressIndicator className={cn(fill, "motion-reduce:transition-none [&>span]:hidden")} />
        </ProgressTrack>
      </ProgressPrimitive.Root>

      {resolved.length === 0 ? (
        <p className="py-1 text-sm font-normal text-muted-foreground">No deploy steps yet.</p>
      ) : (
        <ol className="flex flex-col">
          {resolved.map(({ step, index, status }, rowIndex) => {
            const isSelected = selected?.step.id === step.id
            return (
              <li key={step.id} className="flex min-w-0 gap-3">
                <div className="flex flex-col items-center">
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    aria-label={`${step.label}, ${STATUS_META[status].label.toLowerCase()}${step.duration ? `, took ${step.duration}` : ""}`}
                    onClick={() => {
                      setInternalSelected(step.id)
                      onSelectStep?.(step, index)
                    }}
                    className="flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.95] motion-reduce:transition-none"
                  >
                    <StatusIcon status={status} />
                  </button>
                  {rowIndex < resolved.length - 1 ? (
                    <span
                      aria-hidden
                      className={cn(
                        "w-px flex-1 transition-colors duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                        status === "complete" ? "bg-rx-emerald/60" : "bg-border/60",
                      )}
                    />
                  ) : null}
                </div>
                <div className="flex min-w-0 flex-1 items-center justify-between gap-2 pb-3">
                  <span
                    className={cn(
                      "truncate text-sm font-normal",
                      isSelected ? "text-foreground" : status === "pending" ? "text-muted-foreground" : "text-foreground",
                    )}
                  >
                    {step.label}
                  </span>
                  <span className="flex shrink-0 items-center gap-2">
                    <span className={cn("font-dotmatrix text-[0.65rem] whitespace-nowrap tabular-nums transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none", STATUS_META[status].text)}>
                      {STATUS_META[status].label.toUpperCase()}
                    </span>
                    {step.duration ? (
                      <span className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
                        {step.duration}
                      </span>
                    ) : null}
                  </span>
                </div>
              </li>
            )
          })}
        </ol>
      )}

      {selected ? (
        <div
          key={`${selected.step.id}:${selected.status}`}
          aria-live="polite"
          className="s02-pop-in flex min-w-0 flex-wrap items-center gap-2 rounded-lg border border-border/35 bg-muted/30 px-3 py-2"
        >
          <StatusIcon status={selected.status} />
          <span className="text-sm font-normal text-foreground">{selected.step.label}</span>
          {selected.step.detail ? (
            <span className="truncate text-xs font-normal text-muted-foreground">{selected.step.detail}</span>
          ) : null}
          {selected.step.duration ? (
            <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">{selected.step.duration}</span>
          ) : null}
          <Badge variant="outline" className="ml-auto h-5 rounded-md px-1.5 py-0">
            <span className="font-dotmatrix text-[0.65rem] leading-none">{STATUS_META[selected.status].label.toUpperCase()}</span>
          </Badge>
        </div>
      ) : null}

      {onAdvance ? (
        <div className="flex">
          <Button type="button" size="sm" variant="secondary" className="min-h-11 px-3" onClick={onAdvance} disabled={percent >= 100 || failed}>
            {advanceLabel}
          </Button>
        </div>
      ) : null}
    </div>
  )
}

export { DeployProgress }
