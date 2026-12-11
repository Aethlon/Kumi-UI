import * as React from "react"
import {
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  PauseIcon as Pause,
  PlayIcon as Play,
  SquareIcon as Square,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { AgentStatusPill } from "../agent-ui"
import { Button } from "../button/button"
import { agentControlsVariants, type AgentControlsVariantProps } from "./agent-controls.variants"
import type { AgentControlsProps, AgentControlsStatus } from "./agent-controls.types"

const TERMINAL: AgentControlsStatus[] = ["done", "failed", "stopped"]

function AgentControls({
  agentName = "Agent run",
  status,
  defaultStatus = "running",
  stepLabel,
  elapsed,
  disabled = false,
  onStatusChange,
  onPause,
  onResume,
  onStop,
  onRestart,
  className,
  variant,
  size,
  ...props
}: AgentControlsProps & AgentControlsVariantProps) {
  const [internalStatus, setInternalStatus] = React.useState<AgentControlsStatus>(defaultStatus)
  const current = status ?? internalStatus
  const isPaused = current === "paused"
  const isTerminal = TERMINAL.includes(current)
  const buttonSize = size === "lg" ? "default" : "sm"

  function update(next: AgentControlsStatus) {
    if (status === undefined) setInternalStatus(next)
    onStatusChange?.(next)
  }

  return (
    <div
      data-slot="agent-controls"
      data-status={current}
      data-paused={isPaused || undefined}
      className={cn(
        agentControlsVariants({ variant, size }),
        "[&_[data-slot=button]]:min-h-11 sm:[&_[data-slot=button]]:min-h-0",
        className,
      )}
      {...props}
    >
      <span key={current} data-slot="agent-controls-status" className="s02-check-pop inline-flex">
        <AgentStatusPill
          status={current === "stopped" ? "idle" : current}
          label={current === "stopped" ? "Stopped" : undefined}
        />
      </span>
      <span aria-live="polite" className="sr-only">
        Agent status: {current}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-normal text-foreground">{agentName}</p>
        {stepLabel || elapsed ? (
          <p className="truncate font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
            {[stepLabel, elapsed].filter(Boolean).join(" · ")}
          </p>
        ) : null}
      </div>
      <div className="ml-auto flex shrink-0 flex-wrap items-center gap-1.5">
        {isPaused ? (
          <Button
            type="button"
            size={buttonSize}
            disabled={disabled || isTerminal}
            aria-label={`Resume ${agentName}`}
            onClick={() => {
              update("running")
              onResume?.()
            }}
          >
            <span key="play" data-icon="inline-start" className="s02-check-pop inline-flex">
              <Play weight="light" aria-hidden="true" />
            </span>
            <span key="resume" className="s02-pop-in inline-block">Resume</span>
          </Button>
        ) : (
          <Button
            type="button"
            variant="secondary"
            size={buttonSize}
            disabled={disabled || isTerminal}
            aria-label={`Pause ${agentName}`}
            onClick={() => {
              update("paused")
              onPause?.()
            }}
          >
            <span key="pause" data-icon="inline-start" className="s02-check-pop inline-flex">
              <Pause weight="light" aria-hidden="true" />
            </span>
            <span key="pause-label" className="s02-pop-in inline-block">Pause</span>
          </Button>
        )}
        <Button
          type="button"
          variant="ghost"
          size={buttonSize}
          disabled={disabled}
          aria-label={`Restart ${agentName}`}
          onClick={() => {
            update("running")
            onRestart?.()
          }}
        >
          <ArrowCounterClockwise weight="light" data-icon="inline-start" aria-hidden="true" />
          Restart
        </Button>
        <Button
          type="button"
          variant="destructive"
          size={buttonSize}
          disabled={disabled || isTerminal}
          aria-label={`Stop ${agentName}`}
          onClick={() => {
            update("stopped")
            onStop?.()
          }}
        >
          <Square weight="light" data-icon="inline-start" aria-hidden="true" />
          Stop
        </Button>
      </div>
    </div>
  )
}

export { AgentControls }
