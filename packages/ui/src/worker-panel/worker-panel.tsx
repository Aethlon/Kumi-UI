import * as React from "react"
import { PauseIcon as Pause, PlayIcon as Play } from "@kumi/icons"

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

/* Color carries the run state on the progress indicator only; the status pill
   and its printed word stay the primary signal. */
const PROGRESS_TONE: Record<string, string> = {
  running: "[&_[data-slot=progress-indicator]]:bg-brand",
  waiting: "[&_[data-slot=progress-indicator]]:bg-rx-amber",
  queued: "[&_[data-slot=progress-indicator]]:bg-rx-sky/60",
  done: "[&_[data-slot=progress-indicator]]:bg-rx-emerald",
  failed: "[&_[data-slot=progress-indicator]]:bg-rx-rose",
  paused: "[&_[data-slot=progress-indicator]]:bg-muted-foreground/50",
  idle: "[&_[data-slot=progress-indicator]]:bg-muted-foreground/50",
  offline: "[&_[data-slot=progress-indicator]]:bg-muted-foreground/40",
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
      className={cn(workerPanelVariants({ variant }), "s02-list-in", className)}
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
        <WorkerStatus status={status} className="transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none" />
      </div>

      <div key={task ? "task" : "empty"} className="animate-[s02-item-in_0.24s_var(--ease-snappy)_both] motion-reduce:animate-none">
        {task ? (
          <div className="flex flex-col gap-2.5 rounded-xl border border-border/25 bg-muted/25 p-3 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none">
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
                  className={cn(
                    "min-w-0 flex-1 gap-0 [&_[data-slot=progress-indicator]]:transition-[width,background-color] [&_[data-slot=progress-indicator]]:duration-500 [&_[data-slot=progress-indicator]]:ease-[var(--ease-smooth)] [&_[data-slot=progress-indicator]]:motion-reduce:transition-none",
                    PROGRESS_TONE[status],
                  )}
                />
                <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
                  <span
                    key={pct}
                    className="inline-block animate-[s02-item-in_0.24s_var(--ease-snappy)_both] motion-reduce:animate-none"
                  >
                    {pct}%
                  </span>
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
                className="min-h-11 sm:min-h-7"
              >
                Assign task
              </Button>
            ) : null}
          </div>
        )}
      </div>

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
            <Badge
              key={capability}
              variant="outline"
              className="transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
            >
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
          className="min-h-11 gap-1.5 sm:min-h-7"
        >
          <span key={paused ? "play" : "pause"} className="s02-check-pop inline-flex" aria-hidden>
            {paused ? (
              <Play size={14} weight="light" />
            ) : (
              <Pause size={14} weight="light" />
            )}
          </span>
          <span aria-live="polite">{paused ? "Resume" : "Pause"}</span>
        </Button>
        {task && onViewTask ? (
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => onViewTask(task)}
            className="min-h-11 sm:min-h-7"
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
