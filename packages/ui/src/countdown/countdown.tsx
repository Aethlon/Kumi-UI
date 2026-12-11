import { useEffect, useMemo, useRef, useState } from "react"

import { cn } from "@kumi/utils"

import { countdownVariants, type CountdownVariantProps } from "./countdown.variants"
import type { CountdownProps } from "./countdown.types"

function toTargetMs(target: Date | number | string) {
  const ms = target instanceof Date ? target.getTime() : typeof target === "string" ? Date.parse(target) : target
  return Number.isFinite(ms) ? ms : Date.now()
}

function pad2(n: number) {
  return String(n).padStart(2, "0")
}

function Countdown({
  target,
  label = "Countdown",
  paused = false,
  intervalMs = 1000,
  onComplete,
  completeLabel = "Complete",
  className,
  variant,
  size,
  ...props
}: CountdownProps & CountdownVariantProps) {
  const targetMs = useMemo(() => toTargetMs(target), [target])
  const [remainingMs, setRemainingMs] = useState(() => Math.max(0, targetMs - Date.now()))
  const lastTickRef = useRef<number | null>(null)
  const completedRef = useRef(false)
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  // Re-arm when the target changes.
  useEffect(() => {
    completedRef.current = false
    lastTickRef.current = null
    setRemainingMs(Math.max(0, targetMs - Date.now()))
  }, [targetMs])

  const expired = remainingMs <= 0

  useEffect(() => {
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
  }, [paused, expired, intervalMs])

  useEffect(() => {
    if (expired && !completedRef.current) {
      completedRef.current = true
      onCompleteRef.current?.()
    }
  }, [expired])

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

  const summary = expired
    ? `${label}: ${completeLabel}`
    : `${label}: ${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds remaining${paused ? ", paused" : ""}`

  return (
    <div
      data-slot="countdown"
      data-expired={expired || undefined}
      data-paused={paused || undefined}
      role="timer"
      aria-label={summary}
      className={cn(countdownVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-micro text-muted-foreground">{label}</p>
        <p
          className={cn(
            "font-dotmatrix text-xs tracking-widest uppercase tabular-nums transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            expired ? "text-rx-emerald" : "text-muted-foreground",
          )}
        >
          {expired ? completeLabel : paused ? "Paused" : "Remaining"}
        </p>
      </div>
      <div className="flex items-stretch gap-1.5">
        {units.map((unit, index) => (
          <div key={unit.label} className="flex min-w-0 flex-1 items-stretch gap-1.5">
            {index > 0 ? (
              <span aria-hidden className="self-center text-lg text-muted-foreground">
                :
              </span>
            ) : null}
            <div className="flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-lg border border-border/35 bg-muted/50 px-1 py-2">
              <span
                key={unit.value}
                data-countdown-value
                className="s02-overlay-in font-dotmatrix text-2xl text-foreground tabular-nums motion-reduce:animate-none"
              >
                {unit.value}
              </span>
              <span className="text-micro text-muted-foreground">{unit.label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export { Countdown }
