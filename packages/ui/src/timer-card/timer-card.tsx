import * as React from "react"
import {
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  PauseIcon as Pause,
  PlayIcon as Play,
  TimerIcon as Timer,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Progress } from "../progress/progress"
import { timerCardVariants, type TimerCardVariantProps } from "./timer-card.variants"
import type { TimerCardProps } from "./timer-card.types"

function clampMs(value: number, duration: number) {
  if (!Number.isFinite(value)) return duration
  return Math.min(Math.max(0, value), Math.max(0, duration))
}

function formatRemaining(ms: number) {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000))
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  const mm = String(minutes).padStart(2, "0")
  const ss = String(seconds).padStart(2, "0")
  return hours > 0 ? `${String(hours).padStart(2, "0")}:${mm}:${ss}` : `${mm}:${ss}`
}

function TimerCard({
  className,
  variant = "default",
  size = "md",
  label = "Timer",
  durationMs,
  initialRemainingMs,
  intervalMs = 1000,
  running: runningProp,
  defaultRunning = false,
  onRunningChange,
  onComplete,
  showControls = true,
  ...props
}: TimerCardProps & TimerCardVariantProps) {
  const duration = Math.max(0, durationMs)
  const [internalRunning, setInternalRunning] = React.useState(defaultRunning)
  const running = runningProp ?? internalRunning
  const [remainingMs, setRemainingMs] = React.useState(() =>
    clampMs(initialRemainingMs ?? durationMs, durationMs),
  )
  const completedRef = React.useRef(false)
  const onCompleteRef = React.useRef(onComplete)
  onCompleteRef.current = onComplete
  const seenDurationRef = React.useRef(durationMs)

  React.useEffect(() => {
    if (seenDurationRef.current !== durationMs) {
      seenDurationRef.current = durationMs
      completedRef.current = false
      setRemainingMs(Math.max(0, durationMs))
    }
  }, [durationMs])

  const setRunning = React.useCallback(
    (next: boolean) => {
      if (runningProp === undefined) setInternalRunning(next)
      onRunningChange?.(next)
    },
    [onRunningChange, runningProp],
  )

  const complete = remainingMs <= 0 && duration > 0
  const hasRemaining = remainingMs > 0

  React.useEffect(() => {
    if (!running || !hasRemaining || intervalMs <= 0) return
    const id = window.setInterval(() => {
      setRemainingMs((prev) => Math.max(0, prev - intervalMs))
    }, intervalMs)
    return () => window.clearInterval(id)
  }, [hasRemaining, intervalMs, running])

  React.useEffect(() => {
    if (complete && !completedRef.current) {
      completedRef.current = true
      if (runningProp === undefined) setInternalRunning(false)
      onRunningChange?.(false)
      onCompleteRef.current?.()
    }
    if (!complete) completedRef.current = false
  }, [complete, onRunningChange, runningProp])

  const handleToggle = () => {
    if (complete) {
      completedRef.current = false
      setRemainingMs(duration)
      setRunning(true)
      return
    }
    setRunning(!running)
  }

  const handleReset = () => {
    completedRef.current = false
    setRemainingMs(clampMs(initialRemainingMs ?? durationMs, durationMs))
    setRunning(false)
  }

  const percent = duration > 0 ? Math.round(((duration - remainingMs) / duration) * 100) : 100
  const status = complete ? "Complete" : running ? "Running" : "Paused"
  const statusTone = complete ? "text-rx-emerald" : running ? "text-brand" : "text-muted-foreground"
  const formatted = formatRemaining(remainingMs)

  return (
    <div
      data-slot="timer-card"
      data-running={running || undefined}
      data-complete={complete || undefined}
      role="timer"
      aria-label={
        complete
          ? `${label}: complete`
          : `${label}: ${formatted} remaining, ${running ? "running" : "paused"}`
      }
      className={cn(timerCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-2">
        <p className="flex min-w-0 items-center gap-2 text-sm font-normal text-foreground">
          <Timer size={16} weight="light" aria-hidden="true" className="shrink-0 text-brand" />
          <span className="truncate">{label}</span>
        </p>
        <Badge
          variant="outline"
          className={cn("gap-1.5 font-dotmatrix text-xs transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none", statusTone)}
        >
          <span
            aria-hidden
            className={cn(
              "size-1.5 shrink-0 rounded-full",
              complete ? "bg-rx-emerald" : running ? "s02-breathe bg-brand" : "bg-muted-foreground/60",
            )}
          />
          {status}
        </Badge>
      </div>

      <p
        data-timer-value=""
        className="font-dotmatrix text-3xl text-foreground tabular-nums"
      >
        {formatted}
      </p>

      <Progress
        value={percent}
        aria-label={`${label} progress ${percent} percent`}
        className="[&_[data-slot=progress-indicator]]:duration-300 [&_[data-slot=progress-indicator]]:bg-brand motion-reduce:[&_[data-slot=progress-indicator]]:transition-none"
      />

      {showControls ? (
        <div className="flex flex-wrap gap-2">
          <Button type="button" size="sm" variant="outline" onClick={handleToggle}>
            {running && !complete ? (
              <>
                <Pause size={16} weight="light" aria-hidden="true" data-icon="inline-start" />
                Pause
              </>
            ) : (
              <>
                <Play size={16} weight="light" aria-hidden="true" data-icon="inline-start" />
                {complete ? "Restart" : "Start"}
              </>
            )}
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
    </div>
  )
}

export { TimerCard }
