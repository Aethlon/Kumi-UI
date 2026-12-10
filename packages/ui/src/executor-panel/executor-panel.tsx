import { ArrowRight, TerminalWindow, Wrench } from "@phosphor-icons/react"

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
          { label: "Succeeded", value: done },
          { label: "Failed", value: failed },
          { label: "Avg duration", value: averageDuration(runs) },
        ]}
      />

      <Progress value={percent} aria-label={`${done} of ${runs.length} executions succeeded`} />

      {runs.length === 0 ? (
        <p className="text-xs font-normal text-muted-foreground">No tool executions yet.</p>
      ) : (
        <ul className="grid gap-1.5">
          {runs.map((run) => {
            const mapped = PILL_MAP[run.status]
            return (
              <li
                key={run.id}
                className="flex flex-col gap-1 rounded-lg border border-border/25 bg-muted/30 px-2.5 py-2 transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-muted/50 motion-reduce:transition-none"
              >
                <div className="flex items-center gap-2">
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
                    <span className="shrink-0 font-dotmatrix text-[0.65rem] text-rx-rose tabular-nums">
                      EXIT {run.exitCode}
                    </span>
                  ) : null}
                  <AgentStatusPill status={mapped.pill} label={mapped.label} />
                  {onAdvanceRun ? (
                    <Button
                      type="button"
                      size="icon-xs"
                      variant="ghost"
                      aria-label={`Advance run ${run.tool}`}
                      onClick={() => onAdvanceRun(run.id)}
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
