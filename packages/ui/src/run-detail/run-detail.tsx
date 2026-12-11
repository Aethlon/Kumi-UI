import { TriangleAlertIcon as Warning } from "@kumi/icons"

import { cn } from "@kumi/utils"
import { AgentTelemetryStrip, type TelemetryCell } from "../agent-ui"
import { Progress } from "../progress/progress"
import { WorkerStatus } from "../worker-status/worker-status"
import type { RunDetailProps, RunDetailRun } from "./run-detail.types"
import { runDetailVariants, type RunDetailVariantProps } from "./run-detail.variants"

function clampPct(value: number) {
  return Math.max(0, Math.min(100, value))
}

function metaCells(run: RunDetailRun): TelemetryCell[] {
  const cells: TelemetryCell[] = []
  if (run.startedAt) cells.push({ label: "Started", value: run.startedAt })
  if (run.duration) cells.push({ label: "Duration", value: run.duration })
  if (run.steps) cells.push({ label: "Steps", value: run.steps })
  if (run.tokens !== undefined) {
    cells.push({ label: "Tokens", value: run.tokens.toLocaleString() })
  }
  if (run.cost) cells.push({ label: "Cost", value: run.cost })
  if (run.model) cells.push({ label: "Model", value: run.model })
  if (run.environment) cells.push({ label: "Environment", value: run.environment })
  return cells
}

function RunDetail({
  run,
  variant,
  className,
  children,
  ...props
}: RunDetailProps & RunDetailVariantProps) {
  const pct = run.progress === undefined ? undefined : Math.round(clampPct(run.progress))
  const cells = metaCells(run)
  const showError = run.status === "failed" && Boolean(run.error)

  return (
    <section
      data-slot="run-detail"
      aria-label={run.title}
      data-status={run.status}
      className={cn(runDetailVariants({ variant }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-baseline gap-2">
          <h3 className="min-w-0 truncate text-sm font-normal text-foreground">{run.title}</h3>
          {run.id ? (
            <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground">{run.id}</span>
          ) : null}
        </div>
        <WorkerStatus key={run.status} status={run.status} size="md" />
      </div>

      {run.summary ? (
        <p className="text-sm font-normal text-muted-foreground">{run.summary}</p>
      ) : null}

      {pct !== undefined ? (
        <div className="flex flex-col gap-1.5">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-micro">Progress</span>
            <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
              <span key={pct} className="s02-pop-in inline-block motion-reduce:animate-none">
                {pct}%
              </span>
            </span>
          </div>
          <Progress value={pct} aria-label={`${run.title} progress`} className="gap-0" />
        </div>
      ) : null}

      {cells.length > 0 ? <AgentTelemetryStrip cells={cells} className="s02-reveal motion-reduce:animate-none" /> : null}

      {showError ? (
        <p
          role="alert"
          className="s02-pop-in flex min-w-0 items-start gap-2 rounded-xl border border-rx-rose/30 bg-rx-rose/[0.06] px-3 py-2.5 text-sm font-normal text-foreground motion-reduce:animate-none"
        >
          <Warning size={16} weight="light" aria-hidden className="mt-0.5 shrink-0 text-rx-rose" />
          <span className="min-w-0">
            Run failed
            <span className="block truncate font-dotmatrix text-[0.68rem] text-muted-foreground">
              {run.error}
            </span>
          </span>
        </p>
      ) : null}

      {children}
    </section>
  )
}

export { RunDetail }
