import { useEffect, useMemo, useState } from "react"
import { ClockIcon as Clock } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { clockDisplayVariants, type ClockDisplayVariantProps } from "./clock-display.variants"
import type { ClockDisplayProps } from "./clock-display.types"

function toMs(value: Date | number | string) {
  const ms = value instanceof Date ? value.getTime() : typeof value === "string" ? Date.parse(value) : value
  return Number.isFinite(ms) ? ms : Date.now()
}

function ClockDisplay({
  label = "Local time",
  now,
  showSeconds = true,
  showDate = true,
  hour12 = false,
  locale,
  timeZone,
  intervalMs = 1000,
  className,
  variant,
  size,
  ...props
}: ClockDisplayProps & ClockDisplayVariantProps) {
  const fixedMs = now === undefined ? undefined : toMs(now)
  const [liveMs, setLiveMs] = useState(() => Date.now())

  useEffect(() => {
    if (fixedMs !== undefined || intervalMs <= 0) return
    const id = window.setInterval(() => setLiveMs(Date.now()), intervalMs)
    return () => window.clearInterval(id)
  }, [fixedMs, intervalMs])

  const displayMs = fixedMs ?? liveMs
  const date = useMemo(() => new Date(displayMs), [displayMs])

  const timeText = useMemo(
    () =>
      new Intl.DateTimeFormat(locale, {
        hour: "2-digit",
        minute: "2-digit",
        ...(showSeconds ? { second: "2-digit" as const } : {}),
        hourCycle: hour12 ? undefined : "h23",
        timeZone,
      }).format(date),
    [date, hour12, locale, showSeconds, timeZone],
  )

  const dateText = useMemo(
    () =>
      showDate
        ? new Intl.DateTimeFormat(locale, {
            weekday: "short",
            day: "numeric",
            month: "short",
            year: "numeric",
            timeZone,
          }).format(date)
        : null,
    [date, locale, showDate, timeZone],
  )

  const spoken = dateText ? `${label}: ${dateText}, ${timeText}` : `${label}: ${timeText}`
  const isLive = fixedMs === undefined

  return (
    <div
      data-slot="clock-display"
      data-live={isLive || undefined}
      data-fixed={!isLive || undefined}
      role="timer"
      aria-label={spoken}
      className={cn(clockDisplayVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="flex items-center gap-1.5 text-micro text-muted-foreground">
          <Clock size={14} weight="light" aria-hidden className="shrink-0" />
          {label}
        </p>
        <span className="inline-flex shrink-0 items-center gap-1.5 text-micro text-muted-foreground">
          <span
            aria-hidden
            className={cn(
              "size-1.5 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              isLive ? "s02-breathe bg-rx-emerald" : "bg-muted-foreground",
            )}
          />
          {isLive ? "Live" : "Fixed"}
        </span>
      </div>
      <p data-clock-time className="font-dotmatrix text-foreground tabular-nums">
        {timeText}
      </p>
      {dateText ? <p className="text-sm font-normal text-muted-foreground">{dateText}</p> : null}
    </div>
  )
}

export { ClockDisplay }
