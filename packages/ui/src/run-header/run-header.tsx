import * as React from "react"
import { ArrowCounterClockwise, CaretLeft, Pause, Play, X } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"
import { Button } from "../button/button"
import { WorkerStatus } from "../worker-status/worker-status"
import type { RunHeaderProps } from "./run-header.types"
import { runHeaderVariants, type RunHeaderVariantProps } from "./run-header.variants"

function RunHeader({
  title,
  runId,
  status = "idle",
  statusLabel,
  subtitle,
  meta,
  showControls = true,
  paused: pausedProp,
  defaultPaused = false,
  onPausedChange,
  onRetry,
  onCancel,
  onBack,
  variant,
  className,
  children,
  ...props
}: RunHeaderProps & RunHeaderVariantProps) {
  const [internalPaused, setInternalPaused] = React.useState(defaultPaused)
  const paused = pausedProp ?? internalPaused
  const effectiveStatus = paused ? "paused" : status
  const metaLine = [subtitle, meta].filter(Boolean).join(" · ")

  function togglePaused() {
    const next = !paused
    if (pausedProp === undefined) setInternalPaused(next)
    onPausedChange?.(next)
  }

  return (
    <header
      data-slot="run-header"
      data-status={effectiveStatus}
      className={cn(runHeaderVariants({ variant }), className)}
      {...props}
    >
      <div className="flex min-w-0 flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-1.5">
          {onBack ? (
            <Button
              type="button"
              size="icon-sm"
              variant="ghost"
              onClick={onBack}
              aria-label="Back to runs"
              className="min-h-9 min-w-9 shrink-0 sm:min-h-7 sm:min-w-7"
            >
              <CaretLeft size={16} weight="light" aria-hidden />
            </Button>
          ) : null}
          <div className="flex min-w-0 flex-col gap-0.5">
            <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <h2 className="min-w-0 truncate text-base font-normal text-foreground">{title}</h2>
              {runId ? (
                <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground">{runId}</span>
              ) : null}
            </div>
            {metaLine ? (
              <p className="truncate font-dotmatrix text-[0.68rem] text-muted-foreground tabular-nums">
                {metaLine}
              </p>
            ) : null}
          </div>
        </div>
        <WorkerStatus status={effectiveStatus} label={paused ? "Paused" : statusLabel} size="md" />
      </div>

      {showControls || children ? (
        <div className="flex flex-wrap items-center gap-1.5">
          {showControls ? (
            <>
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
              {onRetry ? (
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  onClick={onRetry}
                  className="min-h-9 gap-1.5 sm:min-h-7"
                >
                  <ArrowCounterClockwise size={14} weight="light" aria-hidden data-icon="inline-start" />
                  Retry
                </Button>
              ) : null}
              {onCancel ? (
                <Button
                  type="button"
                  size="sm"
                  variant="destructive"
                  onClick={onCancel}
                  className="min-h-9 gap-1.5 sm:min-h-7"
                >
                  <X size={14} weight="light" aria-hidden data-icon="inline-start" />
                  Cancel run
                </Button>
              ) : null}
            </>
          ) : null}
          {children}
        </div>
      ) : null}
    </header>
  )
}

export { RunHeader }
