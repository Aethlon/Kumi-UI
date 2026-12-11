import { useEffect, useRef, useState } from "react"
import {
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  PauseIcon as Pause,
  PlayIcon as Play,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { timerDisplayVariants, type TimerDisplayVariantProps } from "./timer-display.variants"
import type { TimerDisplayProps } from "./timer-display.types"

function pad2(n: number) {
  return String(n).padStart(2, "0")
}

function formatElapsed(ms: number, showCentiseconds: boolean) {
  const safe = Math.max(0, ms)
  const centiseconds = Math.floor(safe / 10) % 100
  const totalSeconds = Math.floor(safe / 1000)
  const seconds = totalSeconds % 60
  const minutes = Math.floor(totalSeconds / 60) % 60
  const hours = Math.floor(totalSeconds / 3600)
  const base =
    hours > 0
      ? `${pad2(hours)}:${pad2(minutes)}:${pad2(seconds)}`
      : `${pad2(minutes)}:${pad2(seconds)}`
  return showCentiseconds ? `${base}.${pad2(centiseconds)}` : base
}

const controlClass =
  "inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-border/35 bg-card px-3 text-sm font-normal text-foreground transition-[background-color,color,transform] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"

function TimerDisplay({
  label = "Timer",
  initialMs = 0,
  autoStart = false,
  maxMs,
  showCentiseconds = true,
  intervalMs = 100,
  onTick,
  onComplete,
  onReset,
  className,
  variant,
  size,
  ...props
}: TimerDisplayProps & TimerDisplayVariantProps) {
  const startMs = Math.max(0, initialMs)
  const [elapsedMs, setElapsedMs] = useState(startMs)
  const [running, setRunning] = useState(autoStart)
  const accumulatedRef = useRef(startMs)
  const elapsedRef = useRef(startMs)
  const startedAtRef = useRef<number | null>(null)
  const completedRef = useRef(false)
  const onTickRef = useRef(onTick)
  onTickRef.current = onTick
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  useEffect(() => {
    if (!running) return
    startedAtRef.current = Date.now()
    const cadence = Math.max(10, intervalMs)
    const id = window.setInterval(() => {
      const startedAt = startedAtRef.current
      if (startedAt === null) return
      const raw = accumulatedRef.current + (Date.now() - startedAt)
      const next = maxMs === undefined ? raw : Math.min(raw, Math.max(0, maxMs))
      elapsedRef.current = next
      setElapsedMs(next)
      onTickRef.current?.(next)
      if (maxMs !== undefined && next >= maxMs && !completedRef.current) {
        completedRef.current = true
        accumulatedRef.current = next
        setRunning(false)
        onCompleteRef.current?.()
      }
    }, cadence)
    return () => window.clearInterval(id)
  }, [running, intervalMs, maxMs])

  const handleStartPause = () => {
    if (running) {
      accumulatedRef.current = elapsedRef.current
      setRunning(false)
    } else {
      accumulatedRef.current = elapsedRef.current
      completedRef.current = false
      setRunning(true)
    }
  }

  const handleReset = () => {
    accumulatedRef.current = startMs
    elapsedRef.current = startMs
    completedRef.current = false
    setElapsedMs(startMs)
    setRunning(false)
    onReset?.()
  }

  const formatted = formatElapsed(elapsedMs, showCentiseconds)

  return (
    <div
      data-slot="timer-display"
      data-running={running || undefined}
      className={cn(timerDisplayVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-micro text-muted-foreground">{label}</p>
        <p className="flex items-center gap-1.5 font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase tabular-nums">
          <span
            aria-hidden
            className={cn(
              "size-1.5 rounded-full transition-[background-color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transition-none",
              running ? "bg-rx-emerald s02-breathe motion-reduce:animate-none" : "bg-muted-foreground/50",
            )}
          />
          {running ? "Running" : "Paused"}
        </p>
      </div>
      <p
        role="timer"
        aria-label={`${label}: ${formatted}, ${running ? "running" : "paused"}`}
        data-timer-value
        className="font-dotmatrix text-foreground tabular-nums"
      >
        {formatted}
      </p>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={handleStartPause}
          aria-label={running ? "Pause timer" : "Start timer"}
          className={controlClass}
        >
          {running ? (
            <>
              <Pause size={14} weight="light" aria-hidden /> Pause
            </>
          ) : (
            <>
              <Play size={14} weight="light" aria-hidden /> Start
            </>
          )}
        </button>
        <button type="button" onClick={handleReset} aria-label="Reset timer" className={controlClass}>
          <ArrowCounterClockwise size={14} weight="light" aria-hidden /> Reset
        </button>
      </div>
    </div>
  )
}

export { TimerDisplay }
