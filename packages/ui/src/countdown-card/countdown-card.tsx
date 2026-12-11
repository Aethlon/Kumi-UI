import * as React from "react"
import {
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  HourglassIcon as Hourglass,
  PauseIcon as Pause,
  PlayIcon as Play,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Progress } from "../progress/progress"
import { countdownCardVariants, type CountdownCardVariantProps } from "./countdown-card.variants"
import type { CountdownCardProps } from "./countdown-card.types"

function toTargetMs(target: Date | number | string) {
  const ms =
    target instanceof Date ? target.getTime() : typeof target === "string" ? Date.parse(target) : target
  return Number.isFinite(ms) ? ms : Date.now()
}

function pad2(value: number) {
  return String(value).padStart(2, "0")
}

function CountdownCard({
  className,
  variant = "default",
  size = "md",
  target,
  label = "Countdown",
  durationMs,
  intervalMs = 1000,
  paused: pausedProp,
  defaultPaused = false,
  onPausedChange,
  onComplete,
  completeLabel = "Complete",
  showControls = true,
  ...props
}: CountdownCardProps & CountdownCardVariantProps) {
  const targetMs = React.useMemo(() => toTargetMs(target), [target])
  const [internalPaused, setInternalPaused] = React.useState(defaultPaused)
  const paused = pausedProp ?? internalPaused
  const [remainingMs, setRemainingMs] = React.useState(() => Math.max(0, targetMs - Date.now()))
  const initialRemainingRef = React.useRef(remainingMs)
  const lastTickRef = React.useRef<number | null>(null)
  const completedRef = React.useRef(false)
  const onCompleteRef = React.useRef(onComplete)
  onCompleteRef.current = onComplete

  // Re-arm when the target changes.
  React.useEffect(() => {
    completedRef.current = false
    lastTickRef.current = null
    const next = Math.max(0, targetMs - Date.now())
    initialRemainingRef.current = next
    setRemainingMs(next)
  }, [targetMs])

  const expired = remainingMs <= 0

  React.useEffect(() => {
    if (paused || expired) {
      lastTickRef.current = null
      return
    }
    lastTickRef.current = Date.now()
    const cadence = Math.max(16, intervalMs)
    const id = window.setInterval(() => {
      const now = Date.now()
      const delta = lastTickRef.current === null ? cadence : now - lastTickRef.current
      lastTickRef.current = now
      setRemainingMs((prev) => Math.max(0, prev - delta))
    }, cadence)
    return () => window.clearInterval(id)
  }, [expired, intervalMs, paused])

  React.useEffect(() => {
    if (expired && !completedRef.current) {
      completedRef.current = true
      onCompleteRef.current?.()
    }
  }, [expired])

  const setPaused = (next: boolean) => {
    if (pausedProp === undefined) setInternalPaused(next)
    onPausedChange?.(next)
  }

  const handleReset = () => {
    completedRef.current = false
    lastTickRef.current = null
    setRemainingMs(durationMs !== undefined ? Math.max(0, durationMs) : initialRemainingRef.current)
    setPaused(false)
  }

  const totalSeconds = Math.ceil(remainingMs / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  const units = [
    { value: pad2(days), label: "Days" },
    { value: pad2(hours), label: "Hours" },
    { value: pad2(minutes), label: "Min" },
    { value: pad2(seconds), label: "Sec" },
  ]

  const percent =
    durationMs !== undefined && durationMs > 0
      ? Math.min(100, Math.max(0, Math.round(((durationMs - remainingMs) / durationMs) * 100)))
      : null

  const summary = expired
    ? `${label}: ${completeLabel}`
    : `${label}: ${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds remaining${paused ? ", paused" : ""}`

  return (
    <div
      data-slot="countdown-card"
      data-expired={expired || undefined}
      data-paused={paused || undefined}
      role="timer"
      aria-label={summary}
      className={cn(countdownCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-2">
        <p className="flex min-w-0 items-center gap-2 text-sm font-normal text-foreground">
          <Hourglass size={16} weight="light" aria-hidden="true" className="shrink-0 text-brand" />
          <span className="truncate">{label}</span>
        </p>
        <Badge
          key={expired ? "complete" : paused ? "paused" : "remaining"}
          variant="outline"
          className={cn(
            "s02-pop-in font-dotmatrix text-xs transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            expired ? "text-rx-emerald" : "text-muted-foreground",
          )}
        >
          {expired ? completeLabel : paused ? "PAUSED" : "REMAINING"}
        </Badge>
      </div>

      <div className="flex items-stretch gap-1.5">
        {units.map((unit, index) => (
          <div key={unit.label} className="flex min-w-0 flex-1 items-stretch gap-1.5">
            {index > 0 ? (
              <span aria-hidden="true" className="self-center text-lg text-muted-foreground">
                :
              </span>
            ) : null}
            <div className="flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-lg border border-border/35 bg-muted/50 px-1 py-2.5">
              <span key={unit.value} data-countdown-value="" className="s02-overlay-in font-dotmatrix text-3xl text-foreground tabular-nums">
                {unit.value}
              </span>
              <span className="text-xs text-muted-foreground">{unit.label}</span>
            </div>
          </div>
        ))}
      </div>

      {percent !== null ? (
        <Progress
          value={percent}
          aria-label={`${label} elapsed ${percent} percent`}
          className="motion-reduce:[&_[data-slot=progress-indicator]]:transition-none [&_[data-slot=progress-indicator]]:bg-brand"
        />
      ) : null}

      {showControls ? (
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="min-h-11 px-3"
            aria-pressed={paused}
            disabled={expired}
            onClick={() => setPaused(!paused)}
          >
            {paused ? (
              <>
                <Play size={16} weight="light" aria-hidden="true" data-icon="inline-start" />
                Resume
              </>
            ) : (
              <>
                <Pause size={16} weight="light" aria-hidden="true" data-icon="inline-start" />
                Pause
              </>
            )}
          </Button>
          <Button type="button" size="sm" variant="ghost" className="min-h-11 px-3" onClick={handleReset}>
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

export { CountdownCard }
