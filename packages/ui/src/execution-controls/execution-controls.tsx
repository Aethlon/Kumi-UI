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
      data-state={state}
      role="toolbar"
      aria-label="Execution controls"
      className={cn(
        "flex w-full flex-wrap items-center gap-1.5 rounded-xl bg-card p-1.5 shadow-[var(--shadow-card)] sm:w-fit",
        className,
      )}
    >
      <span className="flex min-w-11 items-center pl-2 pr-1">
        <span
          key={status}
          className="inline-flex motion-safe:animate-[s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:animate-none"
        >
          <StatusIndicator status={status} />
        </span>
      </span>
      <Button size="sm" variant="secondary" onClick={toggle} className="min-h-11 sm:min-h-7">
        <span key={state} className="inline-block motion-safe:animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none">
          {state === "running" ? "Pause" : "Resume"}
        </span>
      </Button>
      {onRetry ? (
        <Button size="sm" variant="ghost" onClick={onRetry} aria-label="Retry" className="min-h-11 gap-1 active:[&_svg]:rotate-180 sm:min-h-7">
          <ArrowClockwise size={15} weight="light" />
          Retry
        </Button>
      ) : null}
      {onCancel ? (
        <Button
          size="sm"
          variant="ghost"
          onClick={onCancel}
          className="min-h-11 gap-1.5 text-muted-foreground hover:text-foreground sm:min-h-7"
        >
          <OctagonXIcon className="size-4 text-rx-rose" aria-hidden />
          Cancel
        </Button>
      ) : null}
    </div>
  )
}

export { ExecutionControls }
