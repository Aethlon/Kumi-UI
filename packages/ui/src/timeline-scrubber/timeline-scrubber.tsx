"use client"

import * as React from "react"
import { PauseIcon as Pause, PlayIcon as Play } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Slider } from "../slider/slider"
import { timelineScrubberVariants, type TimelineScrubberVariantProps } from "./timeline-scrubber.variants"
import type {
  TimelineMarker,
  TimelineMarkerTone,
  TimelineScrubberProps,
  TimelineTick,
} from "./timeline-scrubber.types"

const MARKER_TONES: Record<TimelineMarkerTone, string> = {
  brand: "bg-brand",
  emerald: "bg-rx-emerald",
  amber: "bg-rx-amber",
  rose: "bg-rx-rose",
  muted: "bg-muted-foreground/50",
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function nearestTick(ticks: TimelineTick[], value: number) {
  return ticks.reduce<TimelineTick | null>(
    (best, tick) =>
      best === null || Math.abs(tick.value - value) < Math.abs(best.value - value)
        ? tick
        : best,
    null,
  )
}

function nearestMarker(markers: TimelineMarker[], value: number) {
  return markers.reduce<TimelineMarker | null>(
    (best, marker) =>
      best === null || Math.abs(marker.value - value) < Math.abs(best.value - value)
        ? marker
        : best,
    null,
  )
}

/*
 * Timeline scrubber - a ruler with tick labels and event markers under a
 * single-thumb slider. The slider thumb is the playhead; the readout carries
 * the formatted value and the nearest event in text so position is never
 * conveyed by the thumb alone. Play advances the playhead in eased steps and
 * stops at the end; every width change collapses under reduced motion.
 */
function TimelineScrubber({
  className,
  variant,
  size,
  label = "Timeline",
  value,
  defaultValue,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  ticks,
  markers = [],
  formatValue = (v) => `${v}`,
  showMarkers = true,
  disabled = false,
  ...props
}: TimelineScrubberProps & TimelineScrubberVariantProps) {
  const [internalValue, setInternalValue] = React.useState(() =>
    clamp(defaultValue ?? min, min, max),
  )
  const [playing, setPlaying] = React.useState(false)
  const controlled = value !== undefined
  const current = clamp(controlled ? value : internalValue, min, max)
  const span = Math.max(max - min, 1)
  const percent = ((current - min) / span) * 100

  const commit = React.useCallback(
    (next: number) => {
      const clamped = clamp(next, min, max)
      if (!controlled) setInternalValue(clamped)
      onValueChange?.(clamped)
    },
    [controlled, max, min, onValueChange],
  )

  React.useEffect(() => {
    if (!playing || disabled) return
    const next = current + step
    if (next >= max) {
      commit(max)
      setPlaying(false)
      return
    }
    const id = window.setInterval(() => commit(next), 140)
    return () => window.clearInterval(id)
    // `current` is the tick source: each advance re-arms the interval.
  }, [playing, disabled, current, step, max, commit])

  const resolvedTicks: TimelineTick[] =
    ticks && ticks.length > 0
      ? ticks
      : Array.from({ length: 5 }, (_, i) => {
          const tickValue = min + (span * i) / 4
          return { value: tickValue, label: formatValue(tickValue) }
        })

  const marker = showMarkers && markers.length > 0 ? nearestMarker(markers, current) : null
  const tick = nearestTick(resolvedTicks, current)
  const atEnd = current >= max

  return (
    <div
      data-slot="timeline-scrubber"
      className={cn(timelineScrubberVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
        <span className="text-sm font-normal text-foreground">{label}</span>
        <span className="flex items-center gap-2">
          {marker ? (
            <Badge variant="outline" className="h-5 gap-1.5 rounded-full px-2 py-0">
              <span
                aria-hidden
                className={cn(
                  "size-1.5 rotate-45 rounded-[1px]",
                  current >= marker.value
                    ? MARKER_TONES[marker.tone ?? "brand"]
                    : "bg-muted-foreground/40",
                )}
              />
              <span className="max-w-40 truncate text-micro leading-none">{marker.label}</span>
            </Badge>
          ) : null}
          <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
            {formatValue(current)}
            {tick && ticks ? <span className="text-brand"> / {tick.label}</span> : null}
          </span>
        </span>
      </div>

      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="secondary"
          size="icon-sm"
          disabled={disabled}
          aria-label={playing ? "Pause timeline" : "Play timeline"}
          aria-pressed={playing}
          onClick={() => {
            if (!playing && atEnd) commit(min)
            setPlaying((p) => !p)
          }}
          className="min-h-11 min-w-11 shrink-0 rounded-full"
        >
          {playing ? (
            <Pause size={14} weight="light" aria-hidden />
          ) : (
            <Play size={14} weight="light" aria-hidden />
          )}
        </Button>
        <Slider
          aria-label={label}
          value={[current]}
          min={min}
          max={max}
          step={step}
          disabled={disabled}
          onValueChange={(next) => commit(Array.isArray(next) ? (next[0] ?? min) : next)}
          className="min-w-0 flex-1"
        />
      </div>

      <div aria-hidden className="relative h-7 min-w-0">
        <span className="absolute inset-x-0 top-0 h-px bg-border/60" />
        {/* Playhead rides the leading edge of a width fill (progress-style
            width tween) instead of animating `left`. */}
        <span
          className="absolute inset-y-0 left-0 transition-[width] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none"
          style={{ width: `${percent}%` }}
        >
          <span aria-hidden className="absolute top-0 right-0 h-2.5 w-px bg-brand" />
        </span>
        {resolvedTicks.map((resolvedTick) => {
          const left = ((resolvedTick.value - min) / span) * 100
          return (
            <span
              key={`${resolvedTick.value}-${resolvedTick.label}`}
              className="absolute top-0"
              style={{ left: `${left}%` }}
            >
              <span className="block h-1.5 w-px bg-muted-foreground/50" />
              <span
                className={cn(
                  "mt-1 block -translate-x-1/2 font-dotmatrix text-[0.6rem] whitespace-nowrap text-muted-foreground uppercase",
                  left <= 2 && "translate-x-0",
                  left >= 98 && "-translate-x-full",
                )}
              >
                {resolvedTick.label}
              </span>
            </span>
          )
        })}
        {showMarkers
          ? markers.map((m) => {
              const left = ((clamp(m.value, min, max) - min) / span) * 100
              const passed = m.value <= current
              return (
                <span
                  key={`${m.value}-${m.label}`}
                  className={cn(
                    "absolute top-3 size-2 -translate-x-1/2 rotate-45 rounded-[1px] transition-[background-color] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                    passed ? MARKER_TONES[m.tone ?? "brand"] : "bg-muted-foreground/30",
                  )}
                  style={{ left: `${left}%` }}
                />
              )
            })
          : null}
      </div>

      <span className="sr-only" role="status">
        {`${label}: ${formatValue(current)}${marker ? `, nearest event ${marker.label}` : ""}`}
      </span>
    </div>
  )
}

export { TimelineScrubber }
