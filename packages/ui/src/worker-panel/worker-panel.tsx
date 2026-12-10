import * as React from "react"
import { Pause, Play } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"
import { AgentMark, AgentTelemetryStrip } from "../agent-ui"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Progress } from "../progress/progress"
import { WorkerStatus } from "../worker-status/worker-status"
import type { WorkerPanelProps } from "./worker-panel.types"
import { workerPanelVariants, type WorkerPanelVariantProps } from "./worker-panel.variants"

function clampPct(value: number) {
  return Math.max(0, Math.min(100, value))
}

function WorkerPanel({
  worker,
  paused: pausedProp,
  defaultPaused = false,
  onPausedChange,
  onViewTask,
  onAssignTask,
  variant,
  className,
  children,
  ...props
}: WorkerPanelProps & WorkerPanelVariantProps) {
  const [internalPaused, setInternalPaused] = React.useState(defaultPaused)
  const paused = pausedProp ?? internalPaused
  const status = paused ? "paused" : (worker.status ?? "idle")
  const task = worker.task
  const pct = task?.progress === undefined ? undefined : Math.round(clampPct(task.progress))

  function togglePaused() {
    const next = !paused
    if (pausedProp === undefined) setInternalPaused(next)
    onPausedChange?.(next)
  }

  return (
    <section
      data-slot="worker-panel"
      aria-label={worker.name}
      data-status={status}
      className={cn(workerPanelVariants({ variant }), className)}
      {...props}
    >
      <div className="flex min-w-0 flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <AgentMark name={worker.name} size="lg" active={status === "running"} />
          <div className="min-w-0">
            <h3 className="truncate text-sm font-normal text-foreground">{worker.name}</h3>
            {worker.role ? (
              <p className="truncate text-xs font-normal text-muted-foreground">{worker.role}</p>
            ) : null}
          </div>
        </div>
        <WorkerStatus status={status} />
      </div>

      {task ? (
        <div className="flex flex-col gap-2.5 rounded-xl border border-border/25 bg-muted/25 p-3">
          <div className="flex min-w-0 items-baseline justify-between gap-2">
            <p className="truncate text-sm font-normal text-foreground">{task.title}</p>
            {task.elapsed ? (
              <span className="shrink-0 font-dotmatrix text-[0.68rem] text-muted-foreground tabular-nums">
                {task.elapsed}
              </span>
            ) : null}
          </div>
          {task.detail ? (
            <p className="truncate font-dotmatrix text-[0.68rem] text-muted-foreground">
              {task.detail}
            </p>
          ) : null}
          {pct !== undefined ? (
            <div className="flex items-center gap-2.5">
              <Progress
                value={pct}
                aria-label={`${worker.name} task progress`}
                className="min-w-0 flex-1 gap-0"
              />
              <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
                {pct}%
              </span>
            </div>
          ) : null}
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border/25 bg-muted/25 p-3">
          <p className="min-w-0 text-sm font-normal text-muted-foreground">
            No current task — ready for assignment.
          </p>
          {onAssignTask ? (
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={() => onAssignTask(worker)}
              className="min-h-9 sm:min-h-7"
            >
              Assign task
            </Button>
          ) : null}
        </div>
      )}

      {worker.metrics && worker.metrics.length > 0 ? (
        <AgentTelemetryStrip
          cells={worker.metrics.map((metric) => ({
            label: metric.label,
            value: metric.value,
            detail: metric.detail,
          }))}
        />
      ) : null}

      {worker.capabilities && worker.capabilities.length > 0 ? (
        <div className="flex flex-wrap gap-1.5" aria-label="Capabilities">
          {worker.capabilities.map((capability) => (
            <Badge key={capability} variant="outline">
              {capability}
            </Badge>
          ))}
        </div>
      ) : null}

      <div className="flex flex-wrap items-center gap-1.5">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          aria-pressed={paused}
          onClick={togglePaused}
          className="min-h-9 gap-1.5 sm:min-h-7"
        >
          {paused ? (
            <Play size={14} weight="light" aria-hidden data-icon="inline-start" />
          ) : (
            <Pause size={14} weight="light" aria-hidden data-icon="inline-start" />
          )}
          {paused ? "Resume" : "Pause"}
        </Button>
        {task && onViewTask ? (
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => onViewTask(task)}
            className="min-h-9 sm:min-h-7"
          >
            View task
          </Button>
        ) : null}
        {children}
      </div>
    </section>
  )
}

export { WorkerPanel }
