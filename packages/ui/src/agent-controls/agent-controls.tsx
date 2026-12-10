import * as React from "react"
import { ArrowCounterClockwise, Pause, Play, Square } from "@phosphor-icons/react"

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
      className={cn(agentControlsVariants({ variant, size }), className)}
      {...props}
    >
      <AgentStatusPill
        status={current === "stopped" ? "idle" : current}
        label={current === "stopped" ? "Stopped" : undefined}
      />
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
            <Play weight="light" data-icon="inline-start" aria-hidden="true" />
            Resume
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
            <Pause weight="light" data-icon="inline-start" aria-hidden="true" />
            Pause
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
