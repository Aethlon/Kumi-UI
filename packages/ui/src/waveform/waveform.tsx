import * as React from "react"
import { PauseIcon as Pause, PlayIcon as Play } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { waveformVariants, type WaveformVariantProps } from "./waveform.variants"
import type { WaveformProps } from "./waveform.types"

function clamp01(value: number) {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0))
}

function formatTime(totalSeconds: number) {
  const seconds = Math.max(0, Math.floor(totalSeconds))
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`
}

function sampleValues(count = 48) {
  return Array.from({ length: count }, (_, index) => {
    const envelope = 0.45 + 0.4 * Math.sin(index / 7)
    const noise = Math.abs(Math.sin(index * 12.9898) * 43758.5453) % 1
    return clamp01(0.12 + envelope * (0.35 + noise * 0.65))
  })
}

function Waveform({
  className,
  variant = "default",
  size = "md",
  title,
  values,
  progress: progressProp,
  defaultProgress = 0,
  onProgressChange,
  duration,
  playing: playingProp,
  onPlayingChange,
  label = "Waveform",
  onBarHover,
  children,
  ...props
}: WaveformProps & WaveformVariantProps) {
  const [internalProgress, setInternalProgress] = React.useState(() => clamp01(defaultProgress))
  const [internalPlaying, setInternalPlaying] = React.useState(false)
  const [hovered, setHovered] = React.useState<number | null>(null)

  const bars = React.useMemo(() => (values?.length ? values.map(clamp01) : sampleValues()), [values])
  const progress = clamp01(progressProp ?? internalProgress)
  const playing = playingProp ?? internalPlaying

  const setProgress = (next: number, index?: number) => {
    const clamped = clamp01(next)
    setInternalProgress(clamped)
    onProgressChange?.(clamped)
    if (index !== undefined) onBarHover?.(index, clamped)
  }

  const togglePlaying = () => {
    const next = !playing
    setInternalPlaying(next)
    onPlayingChange?.(next)
  }

  const barHeight = size === "sm" ? "h-16" : size === "lg" ? "h-28" : "h-20"
  const shownIndex = hovered
  const shownProgress = shownIndex !== null && bars.length ? (shownIndex + 0.5) / bars.length : progress

  return (
    <div data-slot="waveform" className={cn(waveformVariants({ variant, size }), className)} {...props}>
      {title ? (
        <div className="flex min-w-0 items-center justify-between gap-3">
          <p className="truncate text-sm font-normal text-foreground">{title}</p>
          <p className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
            {duration ? `${formatTime(shownProgress * duration)} / ${formatTime(duration)}` : `${Math.round(shownProgress * 100)}%`}
          </p>
        </div>
      ) : null}

      <div className="flex min-w-0 items-center gap-3">
        <Button
          type="button"
          size="icon"
          variant="outline"
          aria-label={playing ? "Pause waveform" : "Play waveform"}
          aria-pressed={playing || undefined}
          onClick={togglePlaying}
          className="min-h-11 min-w-11 shrink-0 active:scale-[0.98] motion-reduce:active:scale-100"
        >
          {playing ? <Pause size={16} weight="light" aria-hidden /> : <Play size={16} weight="light" aria-hidden />}
        </Button>

        <div className="min-w-0 flex-1">
          <div
            role="group"
            aria-label={label}
            data-slot="waveform-bars"
            data-progress={progress.toFixed(3)}
            onMouseLeave={() => setHovered(null)}
            data-playing={playing || undefined}
            className={cn(
              "relative flex w-full min-w-0 items-center gap-[3px] motion-safe:[animation:s02-fade-in_240ms_var(--ease-smooth)_both] motion-reduce:animate-none",
              barHeight,
            )}
          >
            {bars.map((value, index) => {
              const barProgress = bars.length > 1 ? index / (bars.length - 1) : 0
              const played = barProgress <= progress
              const seekLabel = duration
                ? `Seek to ${formatTime(barProgress * duration)}`
                : `Seek to ${Math.round(barProgress * 100)} percent`
              return (
                <button
                  key={index}
                  type="button"
                  data-slot="waveform-bar"
                  data-played={played || undefined}
                  title={seekLabel}
                  aria-label={seekLabel}
                  onMouseEnter={() => {
                    setHovered(index)
                    onBarHover?.(index, barProgress)
                  }}
                  onFocus={() => {
                    setHovered(index)
                    onBarHover?.(index, barProgress)
                  }}
                  onBlur={() => setHovered(null)}
                  onClick={() => setProgress(barProgress, index)}
                  className="flex h-full min-h-11 min-w-0 flex-1 items-center justify-center rounded-sm bg-transparent transition-opacity duration-150 ease-[var(--ease-snappy)] hover:opacity-80 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:active:scale-100"
                >
                  <span
                    aria-hidden
                    data-hovered={hovered === index || undefined}
                    className={cn(
                      "w-full max-w-2 rounded-full transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                      played ? "bg-brand" : "bg-muted-foreground/35",
                      hovered === index && (played ? "scale-y-110 bg-brand" : "scale-y-110 bg-foreground/70"),
                      playing && played && "s02-breathe",
                    )}
                    style={{ height: `${Math.max(10, value * 92)}%`, animationDelay: playing ? `${index * 60}ms` : undefined }}
                  />
                </button>
              )
            })}
            <span
              aria-hidden
              data-slot="waveform-playhead"
              className="pointer-events-none absolute top-0 bottom-0 w-px bg-foreground transition-[left] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
              style={{ left: `${progress * 100}%` }}
            />
          </div>

          <div className="mt-1.5 flex items-center justify-between font-dotmatrix text-xs text-muted-foreground tabular-nums">
            <span aria-label={duration ? `Elapsed ${formatTime(progress * duration)}` : undefined}>
              {duration ? formatTime(progress * duration) : `${Math.round(progress * 100)}%`}
            </span>
            <span aria-live="polite">{hovered !== null ? `BAR ${hovered + 1}/${bars.length}` : label}</span>
            <span aria-label={duration ? `Duration ${formatTime(duration)}` : undefined}>
              {duration ? formatTime(duration) : `${bars.length} BARS`}
            </span>
          </div>
        </div>
      </div>

      {children}
    </div>
  )
}

export { Waveform }
