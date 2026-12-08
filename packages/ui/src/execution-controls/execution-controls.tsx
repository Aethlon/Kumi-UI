import * as React from "react"
import { ArrowClockwise } from "@phosphor-icons/react"

import { Button } from "../button/button"
import { OctagonXIcon } from "@kumi/icons"
import type { Status } from "../status-indicator/status-indicator"
import { StatusIndicator } from "../status-indicator/status-indicator"
import { cn } from "@kumi/utils"

function ExecutionControls({
  initialState = "running",
  onPause,
  onResume,
  onCancel,
  onRetry,
  className,
}: {
  initialState?: "running" | "paused"
  onPause?: () => void
  onResume?: () => void
  onCancel?: () => void
  onRetry?: () => void
  className?: string
}) {
  const [state, setState] = React.useState<"running" | "paused">(initialState)
  const status: Status = state === "running" ? "running" : "paused"

  function toggle() {
    if (state === "running") {
      setState("paused")
      onPause?.()
    } else {
      setState("running")
      onResume?.()
    }
  }

  return (
    <div
      data-slot="execution-controls"
      className={cn(
        "flex w-fit items-center gap-2 rounded-full bg-card p-1.5 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <span className="pl-2">
        <StatusIndicator status={status} />
      </span>
      <Button size="sm" variant="secondary" onClick={toggle}>
        {state === "running" ? "Pause" : "Resume"}
      </Button>
      {onRetry ? (
        <Button size="sm" variant="ghost" onClick={onRetry} aria-label="Retry">
          <ArrowClockwise size={16} weight="light" />
          Retry
        </Button>
      ) : null}
      {onCancel ? (
        <Button
          size="sm"
          variant="ghost"
          onClick={onCancel}
          className="gap-1.5 text-destructive hover:text-destructive"
        >
          <OctagonXIcon className="size-4" />
          Cancel
        </Button>
      ) : null}
    </div>
  )
}

export { ExecutionControls }
