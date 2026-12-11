import * as React from "react"
import {
  ArrowClockwiseIcon as ArrowClockwise,
  PauseIcon as Pause,
  PlayIcon as Play,
  SquareIcon as Square,
} from "@kumi/icons"

import { AgentStatusPill, AgentSurfaceHeader } from "../agent-ui"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"
import { runControlsBarVariants, type RunControlsBarVariantProps } from "./run-controls-bar.variants"
import type { RunControlsBarProps, RunControlsBarState } from "./run-controls-bar.types"

function pillStatus(state: RunControlsBarState) {
  if (state === "running") return "running" as const
  if (state === "paused") return "paused" as const
  if (state === "done") return "done" as const
  return "idle" as const
}

function RunControlsBar({
  runId = "RUN-0420",
  title = "Run controls",
  subtitle,
  initialState = "running",
  disabled = false,
  onPause,
  onResume,
  onStop,
  onRestart,
  onStateChange,
  className,
  variant,
  size,
  ...props
}: RunControlsBarProps & RunControlsBarVariantProps) {
  const [state, setState] = React.useState<RunControlsBarState>(initialState)
  const terminal = state === "stopped" || state === "done"

  function go(next: RunControlsBarState) {
    setState(next)
    onStateChange?.(next)
  }

  return (
    <section
      data-slot="run-controls-bar"
      data-state={state}
      aria-label={title}
      className={cn(runControlsBarVariants({ variant, size }), className)}
      {...props}
    >
      <AgentSurfaceHeader
        title={title}
        subtitle={subtitle ?? runId}
        right={<AgentStatusPill status={pillStatus(state)} label={state} />}
      />

      <div className="flex flex-wrap items-center gap-2">
        <p aria-live="polite" className="min-w-0 font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
          <span key={state} className="s02-pop-in inline-block motion-reduce:animate-none">
            {runId} · {state.toUpperCase()}
          </span>
        </p>
        <Badge
          variant="outline"
          className={cn(
            "font-dotmatrix text-[0.65rem] transition-colors duration-200 ease-[var(--ease-snappy)]",
            state === "running" && "text-rx-sky",
            state === "paused" && "text-rx-amber",
            state === "done" && "text-rx-emerald",
            state === "stopped" && "text-muted-foreground",
          )}
        >
          {state === "running" ? "LIVE" : state === "paused" ? "HELD" : state === "done" ? "ENDED" : "STOPPED"}
        </Badge>
      </div>

      <div role="group" aria-label="Run transport controls" className="flex flex-wrap items-center gap-1.5">
        {state === "running" ? (
          <Button
            size="sm"
            variant="secondary"
            disabled={disabled}
            onClick={() => {
              go("paused")
              onPause?.()
            }}
            className="min-h-11 gap-1.5 active:scale-[0.98] sm:min-h-7"
          >
            <Pause size={13} weight="light" aria-hidden />
            Pause
          </Button>
        ) : (
          <Button
            size="sm"
            disabled={disabled}
            onClick={() => {
              go("running")
              onResume?.()
            }}
            className="min-h-11 gap-1.5 active:scale-[0.98] sm:min-h-7"
          >
            <Play size={13} weight="fill" aria-hidden />
            Resume
          </Button>
        )}

        <Button
          size="sm"
          variant="ghost"
          disabled={disabled || terminal}
          onClick={() => {
            go("stopped")
            onStop?.()
          }}
          className="min-h-11 gap-1.5 active:scale-[0.98] sm:min-h-7"
        >
          <Square size={11} weight="fill" aria-hidden />
          Stop
        </Button>

        <Button
          size="sm"
          variant="ghost"
          disabled={disabled}
          onClick={() => {
            go("running")
            onRestart?.()
          }}
          className="min-h-11 gap-1.5 active:scale-[0.98] sm:min-h-7"
        >
          <ArrowClockwise size={14} weight="light" aria-hidden />
          Restart
        </Button>
      </div>
    </section>
  )
}

export { RunControlsBar }
