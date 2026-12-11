import * as React from "react"

import { Button } from "../button/button"
import {
  OctagonXIcon,
  ArrowClockwiseIcon as ArrowClockwise,
  PauseIcon as Pause,
  PlayIcon as Play,
} from "@kumi/icons"
import { cn } from "@kumi/utils"

type ExecutionState = "running" | "paused" | "done"

const STATE_WORD: Record<ExecutionState, string> = {
  running: "Running",
  paused: "Paused",
  done: "Complete",
}

const STATE_DOT: Record<ExecutionState, string> = {
  running: "bg-brand s02-breathe",
  paused: "bg-rx-amber",
  done: "bg-rx-emerald",
}

function ExecutionControls({
  initialState = "running",
  onPause,
  onResume,
  onCancel,
  onRetry,
  className,
}: {
  initialState?: ExecutionState
  onPause?: () => void
  onResume?: () => void
  onCancel?: () => void
  onRetry?: () => void
  className?: string
}) {
  const [state, setState] = React.useState<ExecutionState>(initialState)
  const statusLabel = STATE_WORD[state]
  const finished = state === "done"

  function toggle() {
    if (finished) return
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
        "flex w-full max-w-full flex-wrap items-center gap-1 rounded-xl border border-border/35 bg-card p-1 shadow-[var(--shadow-surface)] sm:w-fit",
        className,
      )}
    >
      {/* Status: dot + printed word (color never carries the state alone). */}
      <span className="flex min-w-11 items-center px-2 py-1">
        <span
          key={state}
          className="inline-flex motion-safe:animate-[s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:animate-none"
        >
          {/* Mirrors status-indicator's presentation, with execution hues per
              INTERACTION-CONTRACT §7: brand+breathe only while live/running;
              a paused run needs attention (amber); a finished run settles to
              emerald. The printed word carries the state alongside the color. */}
          <span
            data-slot="status-indicator"
            data-status={state}
            role="status"
            title={statusLabel}
            className="inline-flex items-center gap-2 text-sm font-normal text-muted-foreground"
          >
            <span
              aria-hidden
              data-slot="status-indicator-dot"
              className={cn(
                "size-2 shrink-0 rounded-full transition-[background-color,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                STATE_DOT[state],
              )}
            />
            <span key={statusLabel} className="s02-list-in">
              <span>{statusLabel}</span>
            </span>
          </span>
        </span>
      </span>

      <span aria-hidden className="mx-0.5 hidden h-5 w-px bg-border/35 sm:block" />

      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1 sm:flex-none">
        {/* One morphing control: Pause ⇄ Resume with a swappable glyph. */}
        <Button
          size="sm"
          variant="secondary"
          onClick={toggle}
          disabled={finished}
          aria-label={state === "running" ? "Pause" : "Resume"}
          className="min-h-11 min-w-20 justify-center gap-1.5 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40 sm:min-h-7"
        >
          <span
            key={state}
            className="inline-flex items-center gap-1.5 motion-safe:animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
          >
            {state === "running" ? (
              <Pause size={11} weight="fill" aria-hidden />
            ) : (
              <Play size={11} weight="fill" aria-hidden />
            )}
            <span>{state === "running" ? "Pause" : "Resume"}</span>
          </span>
        </Button>

        {onRetry ? (
          <Button
            size="sm"
            variant="ghost"
            onClick={onRetry}
            aria-label="Retry"
            className="min-h-11 gap-1 active:scale-[0.97] active:[&_svg]:rotate-180 sm:min-h-7"
          >
            <ArrowClockwise size={15} weight="light" />
            Retry
          </Button>
        ) : null}

        {onCancel ? (
          <Button
            size="sm"
            variant="ghost"
            onClick={onCancel}
            disabled={finished}
            className="min-h-11 gap-1.5 text-rx-rose hover:bg-rx-rose/10 hover:text-rx-rose active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40 sm:min-h-7"
          >
            <OctagonXIcon className="size-4" aria-hidden />
            Cancel
          </Button>
        ) : null}
      </div>
    </div>
  )
}

export { ExecutionControls }
export type { ExecutionState }
