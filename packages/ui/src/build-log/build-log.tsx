import {
  CircleCheckIcon as CheckCircle,
  CircleIcon as Circle,
  Loader2Icon as CircleNotch,
  MinusIcon as Minus,
  OctagonXIcon as XCircle,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { buildLogVariants, type BuildLogVariantProps } from "./build-log.variants"
import type { BuildLogProps, BuildLogStep, BuildLogStepStatus } from "./build-log.types"

function formatDuration(ms: number): string {
  if (ms < 1000) return String(Math.round(ms)) + "ms"
  return (ms / 1000).toFixed(1) + "s"
}

function StatusIcon({ status }: { status: BuildLogStepStatus }) {
  const common = { "aria-hidden": true, size: 15, weight: "light" as const }
  switch (status) {
    case "done":
      return <CheckCircle {...common} className="shrink-0 text-rx-emerald" />
    case "running":
      return <CircleNotch {...common} className="shrink-0 text-rx-sky motion-safe:animate-spin" />
    case "failed":
      return <XCircle {...common} className="shrink-0 text-rx-rose" />
    case "skipped":
      return <Minus {...common} className="shrink-0 text-muted-foreground/60" />
    default:
      return <Circle {...common} className="shrink-0 text-muted-foreground/50" />
  }
}

/*
 * BuildLog — a CI-style step list: status icon, label, optional detail
 * and duration per step, plus a completion summary and progress hairline.
 * Unlike the log family, lines here are steps with an outcome, not a
 * timestamped stream.
 */
function BuildLog({
  steps,
  title = "Build log",
  totalDurationMs,
  onStepClick,
  emptyText = "No build steps yet.",
  variant,
  size,
  className,
  ...props
}: BuildLogProps & BuildLogVariantProps) {
  const done = steps.filter((step) => step.status === "done").length
  const failed = steps.some((step) => step.status === "failed")
  const total = totalDurationMs ?? steps.reduce((sum, step) => sum + (step.durationMs ?? 0), 0)
  const progress = steps.length > 0 ? Math.round((done / steps.length) * 100) : 0

  function renderRow(step: BuildLogStep) {
    return (
      <>
        <StatusIcon status={step.status} />
        <span className="sr-only">({step.status})</span>
        <span className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{step.label}</span>
        {step.detail ? (
          <span className="hidden max-w-40 shrink-0 truncate font-dotmatrix text-[0.65rem] text-muted-foreground md:block">
            {step.detail}
          </span>
        ) : null}
        {step.durationMs !== undefined ? (
          <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">{formatDuration(step.durationMs)}</span>
        ) : null}
      </>
    )
  }

  const rowClass =
    "flex w-full min-w-0 items-center gap-2.5 border-b border-border/25 px-3.5 py-2 text-left transition-colors duration-150 ease-[var(--ease-snappy)] last:border-b-0 motion-reduce:transition-none"

  return (
    <div data-slot="build-log" className={cn(buildLogVariants({ variant, size }), className)} {...props}>
      <div className="flex items-center gap-2 border-b border-border/35 px-3.5 py-2.5">
        <p className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{title}</p>
        <span aria-live="polite" className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
          {done}/{steps.length} · {formatDuration(total)}
        </span>
      </div>
      <div
        role="progressbar"
        aria-label="Build progress"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-1 w-full bg-muted"
      >
        <div
          className={cn("h-full transition-[width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none", failed ? "bg-rx-rose" : "bg-rx-emerald")}
          style={{ width: String(progress) + "%" }}
        />
      </div>
      {steps.length > 0 ? (
        <ol className="s02-list-in flex flex-col">
          {steps.map((step) => (
            <li key={step.id}>
              {onStepClick ? (
                <button type="button" onClick={() => onStepClick(step)} className={cn(rowClass, "min-h-11 hover:bg-accent/60 focus-visible:bg-accent/60 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset active:bg-accent/80 outline-none")}>
                  {renderRow(step)}
                </button>
              ) : (
                <div className={rowClass}>{renderRow(step)}</div>
              )}
            </li>
          ))}
        </ol>
      ) : (
        <p className="px-3.5 py-4 text-sm font-normal text-muted-foreground">{emptyText}</p>
      )}
    </div>
  )
}

export { BuildLog }
