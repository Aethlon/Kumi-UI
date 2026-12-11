import {
  ArrowRightIcon as ArrowRight,
  TerminalWindowIcon as TerminalWindow,
  WrenchIcon as Wrench,
} from "@kumi/icons"

import {
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
  type AgentPillStatus,
} from "../agent-ui"
import { Button } from "../button/button"
import { Progress } from "../progress/progress"
import { cn } from "@kumi/utils"

import { executorPanelVariants, type ExecutorPanelVariantProps } from "./executor-panel.variants"
import type { ExecutorPanelProps, ExecutorRunStatus } from "./executor-panel.types"

const PILL_MAP: Record<ExecutorRunStatus, { pill: AgentPillStatus; label: string }> = {
  pending: { pill: "idle", label: "Queued" },
  running: { pill: "running", label: "Running" },
  done: { pill: "done", label: "Succeeded" },
  failed: { pill: "failed", label: "Failed" },
}

const STATUS_DOT: Record<ExecutorRunStatus, string> = {
  pending: "bg-muted-foreground/50",
  running: "bg-rx-sky s02-breathe",
  done: "bg-rx-emerald",
  failed: "bg-rx-rose",
}

function averageDuration(runs: ExecutorPanelProps["runs"]): string {
  const values = runs
    .map((r) => Number.parseFloat(r.duration ?? ""))
    .filter((n) => Number.isFinite(n))
  if (values.length === 0) return "—"
  const avg = values.reduce((sum, n) => sum + n, 0) / values.length
  return `${avg.toFixed(1)}s`
}

function ExecutorPanel({
  title = "Tool executions",
  subtitle,
  runs,
  onAdvanceRun,
  variant,
  size,
  className,
}: ExecutorPanelProps & ExecutorPanelVariantProps) {
  const done = runs.filter((r) => r.status === "done").length
  const failed = runs.filter((r) => r.status === "failed").length
  const percent = runs.length > 0 ? Math.round((done / runs.length) * 100) : 0
  const aggregate: AgentPillStatus =
    failed > 0
      ? "failed"
      : runs.some((r) => r.status === "running")
        ? "running"
        : runs.length > 0 && done === runs.length
          ? "done"
          : "idle"

  return (
    <AgentSurface
      data-slot="executor-panel"
      aria-label={title}
      className={cn(executorPanelVariants({ variant, size }), "max-w-xl", className)}
    >
      <AgentSurfaceHeader
        icon={
          <span className="grid size-7 shrink-0 place-items-center rounded-md bg-muted/80 text-foreground shadow-[var(--shadow-surface)]">
            <Wrench size={15} weight="light" aria-hidden />
          </span>
        }
        title={title}
        subtitle={subtitle}
        right={<AgentStatusPill status={aggregate} />}
      />

      <AgentTelemetryStrip
        cells={[
          { label: "Runs", value: runs.length },
          {
            label: "Succeeded",
            value: <span key={`done-${done}`} className="s02-check-pop inline-block motion-reduce:animate-none">{done}</span>,
          },
          {
            label: "Failed",
            value: <span key={`failed-${failed}`} className="s02-check-pop inline-block motion-reduce:animate-none">{failed}</span>,
          },
          { label: "Avg duration", value: averageDuration(runs) },
        ]}
      />

      <div className="flex items-center justify-between gap-3">
        <span className="font-dotmatrix text-[0.6rem] tracking-[0.14em] text-muted-foreground uppercase">
          Executions
        </span>
        <span key={percent} className="s02-check-pop font-dotmatrix text-[0.65rem] text-foreground tabular-nums motion-reduce:animate-none">
          {percent}%
        </span>
      </div>
      <Progress value={percent} aria-label={`${done} of ${runs.length} executions succeeded`} />

      {runs.length === 0 ? (
        <p className="s02-reveal text-xs font-normal text-muted-foreground">No tool executions yet.</p>
      ) : (
        <ul key={runs.length} className="s02-list-in grid gap-1.5 motion-reduce:[&>*]:animate-none motion-reduce:[&>*]:opacity-100">
          {runs.map((run) => {
            const mapped = PILL_MAP[run.status]
            return (
              <li
                key={run.id}
                data-status={run.status}
                className="flex flex-col gap-1 rounded-lg border border-border/25 bg-muted/30 px-2.5 py-2 transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-muted/50 focus-within:ring-1 focus-within:ring-border/50 motion-reduce:transition-none"
              >
                <div className="flex min-w-0 flex-wrap items-center gap-2">
                  <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none", STATUS_DOT[run.status])} />
                  <TerminalWindow
                    size={14}
                    weight="light"
                    aria-hidden
                    className="shrink-0 text-muted-foreground"
                  />
                  <p className="shrink-0 font-dotmatrix text-xs text-foreground">{run.tool}</p>
                  {run.summary ? (
                    <p className="min-w-0 flex-1 truncate text-xs font-normal text-muted-foreground">
                      {run.summary}
                    </p>
                  ) : (
                    <span className="flex-1" />
                  )}
                  {run.duration ? (
                    <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                      {run.duration}
                    </span>
                  ) : null}
                  {run.exitCode !== undefined ? (
                    <span className="shrink-0 rounded bg-rx-rose/12 px-1.5 py-0.5 font-dotmatrix text-[0.65rem] text-rx-rose tabular-nums">
                      EXIT {run.exitCode}
                    </span>
                  ) : null}
                  <span key={run.status} className="s02-check-pop inline-flex motion-reduce:animate-none">
                    <AgentStatusPill status={mapped.pill} label={mapped.label} />
                  </span>
                  {onAdvanceRun ? (
                    <Button
                      type="button"
                      size="icon-xs"
                      variant="ghost"
                      aria-label={`Advance run ${run.tool}`}
                      onClick={() => onAdvanceRun(run.id)}
                      className="min-h-11 min-w-11 active:scale-95 sm:min-h-6 sm:min-w-6"
                    >
                      <ArrowRight size={12} weight="light" aria-hidden />
                    </Button>
                  ) : null}
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </AgentSurface>
  )
}

export { ExecutorPanel }
