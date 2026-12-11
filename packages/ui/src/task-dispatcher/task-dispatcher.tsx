import * as React from "react"
import {
  MinusIcon as Minus,
  PaperPlaneTiltIcon as PaperPlaneTilt,
  PauseIcon as Pause,
  PlayIcon as Play,
  PlusIcon as Plus,
} from "@kumi/icons"

import { cn } from "@kumi/utils"
import { AgentStatusPill } from "../agent-ui"
import { Button } from "../button/button"
import { Progress } from "../progress/progress"
import type { TaskDispatcherProps } from "./task-dispatcher.types"
import {
  taskDispatcherVariants,
  type TaskDispatcherVariantProps,
} from "./task-dispatcher.variants"

function clampCapacity(value: number) {
  return Math.max(1, Math.min(16, Math.round(value)))
}

/* Keyed readouts remount on change so the delta settles in with a 240ms eased
   tween; reduced motion keeps the final number without the animation. */
const ROLL =
  "inline-block tabular-nums motion-safe:animate-[s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:animate-none"

function TaskDispatcher({
  title = "Dispatcher",
  queueDepth: queueDepthProp,
  defaultQueueDepth = 0,
  capacity: capacityProp,
  defaultCapacity = 3,
  runningCount = 0,
  paused: pausedProp,
  defaultPaused = false,
  onPausedChange,
  onCapacityChange,
  onDispatch,
  dispatchLabel = "Dispatch next",
  variant,
  className,
  ...props
}: TaskDispatcherProps & TaskDispatcherVariantProps) {
  const [internalDepth, setInternalDepth] = React.useState(() => Math.max(0, defaultQueueDepth))
  const [internalCapacity, setInternalCapacity] = React.useState(() => clampCapacity(defaultCapacity))
  const [internalPaused, setInternalPaused] = React.useState(defaultPaused)
  const [dispatched, setDispatched] = React.useState(0)

  const depth = Math.max(0, queueDepthProp ?? internalDepth)
  const capacity = clampCapacity(capacityProp ?? internalCapacity)
  const paused = pausedProp ?? internalPaused
  const overCapacity = depth > capacity
  const depthPct = Math.round(Math.min(100, (depth / Math.max(1, capacity * 2)) * 100))

  function togglePaused() {
    const next = !paused
    if (pausedProp === undefined) setInternalPaused(next)
    onPausedChange?.(next)
  }

  function changeCapacity(next: number) {
    const clamped = clampCapacity(next)
    if (capacityProp === undefined) setInternalCapacity(clamped)
    onCapacityChange?.(clamped)
  }

  function dispatch() {
    if (paused || depth === 0) return
    setDispatched((count) => count + 1)
    if (queueDepthProp === undefined) setInternalDepth((value) => Math.max(0, value - 1))
    onDispatch?.()
  }

  return (
    <section
      data-slot="task-dispatcher"
      aria-label={title}
      data-paused={paused || undefined}
      data-depth={depth}
      className={cn(taskDispatcherVariants({ variant }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border/25 pb-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden
            className="grid size-8 shrink-0 place-items-center rounded-lg border border-border/35 bg-muted/45 text-brand transition-colors duration-200"
          >
            <PaperPlaneTilt size={16} weight="light" />
          </span>
          <div className="min-w-0">
            <h3 className="truncate text-sm font-normal text-foreground">{title}</h3>
            <p className="truncate text-xs font-normal text-muted-foreground">
              Dispatch controls · queue depth
            </p>
          </div>
        </div>
        <AgentStatusPill
          status={paused ? "paused" : runningCount > 0 ? "running" : "idle"}
          label={paused ? "Paused" : runningCount > 0 ? `${runningCount} active` : "Idle"}
          className="transition-colors duration-200 motion-reduce:transition-none"
        />
      </div>

      <div
        className={cn(
          "flex flex-col gap-2 rounded-xl border border-border/25 bg-muted/25 p-3 transition-opacity duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
          paused && "opacity-70",
        )}
      >
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-micro">Queue depth</span>
          <span className="font-dotmatrix text-[0.68rem] text-muted-foreground tabular-nums">
            capacity {capacity}
            {overCapacity ? (
              <span className="s02-pop-in text-rx-amber motion-reduce:animate-none">
                {" "}
                · above capacity
              </span>
            ) : null}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span
            data-slot="task-dispatcher-depth"
            aria-live="polite"
            className="shrink-0 font-dotmatrix text-2xl text-foreground tabular-nums"
          >
            <span key={depth} className={ROLL}>
              {depth}
            </span>
          </span>
          <Progress
            value={depthPct}
            aria-label={`Queue depth ${depth}, capacity ${capacity}`}
            className={cn(
              "min-w-0 flex-1 gap-0",
              overCapacity
                ? "[&_[data-slot=progress-indicator]]:bg-rx-amber"
                : "[&_[data-slot=progress-indicator]]:bg-brand",
            )}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <Button
          type="button"
          size="sm"
          disabled={paused || depth === 0}
          onClick={dispatch}
          className="min-h-11 gap-1.5 sm:min-h-7"
        >
          <PaperPlaneTilt size={14} weight="light" aria-hidden data-icon="inline-start" />
          {dispatchLabel}
        </Button>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          aria-pressed={paused}
          onClick={togglePaused}
          className="min-h-11 gap-1.5 sm:min-h-7"
        >
          <span key={paused ? "play" : "pause"} className="s02-check-pop motion-reduce:animate-none">
            {paused ? (
              <Play size={14} weight="light" aria-hidden data-icon="inline-start" />
            ) : (
              <Pause size={14} weight="light" aria-hidden data-icon="inline-start" />
            )}
          </span>
          {paused ? "Resume" : "Pause"}
        </Button>
        <div className="inline-flex items-center rounded-lg border border-border/35 bg-muted/35 px-1">
          <button
            type="button"
            aria-label="Decrease capacity"
            disabled={capacity <= 1}
            onClick={() => changeCapacity(capacity - 1)}
            className="grid size-11 place-items-center rounded-md text-muted-foreground outline-none transition-[color,background-color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-muted/60 hover:text-foreground active:scale-90 focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-40 sm:size-6"
          >
            <Minus size={14} weight="light" aria-hidden />
          </button>
          <span
            aria-label={`Capacity ${capacity}`}
            className="min-w-6 text-center font-dotmatrix text-xs text-foreground tabular-nums"
          >
            <span key={capacity} className={ROLL}>
              {capacity}
            </span>
          </span>
          <button
            type="button"
            aria-label="Increase capacity"
            disabled={capacity >= 16}
            onClick={() => changeCapacity(capacity + 1)}
            className="grid size-11 place-items-center rounded-md text-muted-foreground outline-none transition-[color,background-color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-muted/60 hover:text-foreground active:scale-90 focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-40 sm:size-6"
          >
            <Plus size={14} weight="light" aria-hidden />
          </button>
        </div>
      </div>

      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.68rem] tracking-widest text-muted-foreground uppercase"
      >
        Depth {depth} · dispatched {dispatched} · capacity {capacity}
      </p>
    </section>
  )
}

export { TaskDispatcher }
