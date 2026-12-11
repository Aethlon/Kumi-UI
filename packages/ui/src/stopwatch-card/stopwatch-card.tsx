import * as React from "react"
import {
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  FlagIcon as Flag,
  PauseIcon as Pause,
  PlayIcon as Play,
  TimerIcon as Timer,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { stopwatchCardVariants, type StopwatchCardVariantProps } from "./stopwatch-card.variants"
import type { StopwatchCardProps, StopwatchLap } from "./stopwatch-card.types"

function formatElapsed(ms: number) {
  const safe = Math.max(0, ms)
  const minutes = Math.floor(safe / 60_000)
  const seconds = Math.floor((safe % 60_000) / 1000)
  const tenths = Math.floor((safe % 1000) / 100)
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${tenths}`
}

function StopwatchCard({
  className,
  variant = "default",
  size = "md",
  label = "Stopwatch",
  initialElapsedMs = 0,
  intervalMs = 100,
  running: runningProp,
  defaultRunning = false,
  onRunningChange,
  onLap,
  showControls = true,
  emptyLapsLabel = "No laps yet",
  ...props
}: StopwatchCardProps & StopwatchCardVariantProps) {
  const [internalRunning, setInternalRunning] = React.useState(defaultRunning)
  const running = runningProp ?? internalRunning
  const [elapsedMs, setElapsedMs] = React.useState(Math.max(0, initialElapsedMs))
  const [laps, setLaps] = React.useState<StopwatchLap[]>([])

  React.useEffect(() => {
    if (!running || intervalMs <= 0) return
    const id = window.setInterval(() => {
      setElapsedMs((prev) => prev + intervalMs)
    }, intervalMs)
    return () => window.clearInterval(id)
  }, [intervalMs, running])

  const setRunning = (next: boolean) => {
    if (runningProp === undefined) setInternalRunning(next)
    onRunningChange?.(next)
  }

  const handleLap = () => {
    if (!running) return
    const previous = laps[laps.length - 1]?.elapsedMs ?? Math.max(0, initialElapsedMs)
    const lap: StopwatchLap = {
      index: laps.length + 1,
      elapsedMs,
      deltaMs: Math.max(0, elapsedMs - previous),
    }
    setLaps((prev) => [...prev, lap])
    onLap?.(lap)
  }

  const handleReset = () => {
    setElapsedMs(Math.max(0, initialElapsedMs))
    setLaps([])
    setRunning(false)
  }

  const formatted = formatElapsed(elapsedMs)

  return (
    <div
      data-slot="stopwatch-card"
      data-running={running || undefined}
      role="timer"
      aria-label={`Stopwatch: ${label}: ${formatted} elapsed, ${laps.length} ${laps.length === 1 ? "lap" : "laps"}`}
      className={cn(stopwatchCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-2">
        <p className="flex min-w-0 items-center gap-2 text-sm font-normal text-foreground">
          <Timer size={16} weight="light" aria-hidden="true" className="shrink-0 text-brand" />
          <span className="truncate">{label}</span>
        </p>
        <Badge
          variant="outline"
          className={cn(
            "gap-1.5 font-dotmatrix text-xs transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            running ? "text-brand" : "text-muted-foreground",
          )}
        >
          <span
            aria-hidden
            className={cn("size-1.5 shrink-0 rounded-full", running ? "s02-breathe bg-brand" : "bg-muted-foreground/60")}
          />
          {running ? "RUNNING" : "PAUSED"}
        </Badge>
      </div>

      <p data-stopwatch-value="" className="font-dotmatrix text-3xl text-foreground tabular-nums">
        {formatted}
      </p>

      {showControls ? (
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            size="sm"
            variant="outline"
            aria-pressed={running}
            onClick={() => setRunning(!running)}
          >
            {running ? (
              <>
                <Pause size={16} weight="light" aria-hidden="true" data-icon="inline-start" />
                Pause
              </>
            ) : (
              <>
                <Play size={16} weight="light" aria-hidden="true" data-icon="inline-start" />
                Start
              </>
            )}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={!running}
            onClick={handleLap}
          >
            <Flag size={16} weight="light" aria-hidden="true" data-icon="inline-start" />
            Lap
          </Button>
          <Button type="button" size="sm" variant="ghost" onClick={handleReset}>
            <ArrowCounterClockwise
              size={16}
              weight="light"
              aria-hidden="true"
              data-icon="inline-start"
            />
            Reset
          </Button>
        </div>
      ) : null}

      {laps.length === 0 ? (
        <p className="text-xs text-muted-foreground">{emptyLapsLabel}</p>
      ) : (
        <ol aria-label="Laps" className="s02-list-in flex flex-col gap-1.5">
          {laps.map((lap) => (
            <li
              key={lap.index}
              data-lap={lap.index}
              className="flex min-w-0 items-baseline justify-between gap-3 rounded-lg border border-border/35 bg-muted/40 px-2.5 py-1.5"
            >
              <span className="text-xs text-foreground">Lap {lap.index}</span>
              <span className="font-dotmatrix text-xs text-foreground tabular-nums">
                {formatElapsed(lap.elapsedMs)}
                <span className="text-muted-foreground"> +{formatElapsed(lap.deltaMs)}</span>
              </span>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}

export { StopwatchCard }
