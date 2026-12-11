import * as React from "react"
import { PauseIcon as Pause, PlayIcon as Play } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { audioSpectrumVariants, type AudioSpectrumVariantProps } from "./audio-spectrum.variants"
import type { AudioSpectrumProps } from "./audio-spectrum.types"

function clamp01(value: number) {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0))
}

function formatTime(totalSeconds: number) {
  const seconds = Math.max(0, Math.floor(totalSeconds))
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`
}

function bandHz(index: number, count: number) {
  if (count <= 1) return 20
  // Log-spaced 20 Hz..20 kHz, rounded for display.
  return Math.round(20 * Math.pow(1000, index / (count - 1)))
}

function formatHz(hz: number) {
  return hz >= 1000 ? `${(hz / 1000).toFixed(hz >= 10000 ? 0 : 1)} kHz` : `${hz} Hz`
}

function sampleValues(count = 36) {
  return Array.from({ length: count }, (_, index) => {
    const falloff = 1 - (index / count) * 0.45
    const bump = 0.55 + 0.35 * Math.sin(index / 3.4)
    const noise = Math.abs(Math.sin(index * 12.9898) * 43758.5453) % 1
    return clamp01(falloff * bump * (0.45 + noise * 0.65))
  })
}

function AudioSpectrum({
  className,
  variant = "default",
  size = "md",
  title = "Spectrum",
  values,
  progress: progressProp,
  defaultProgress = 0,
  onProgressChange,
  duration,
  playing: playingProp,
  onPlayingChange,
  label = "Audio spectrum",
  onBandHover,
  children,
  ...props
}: AudioSpectrumProps & AudioSpectrumVariantProps) {
  const [internalProgress, setInternalProgress] = React.useState(() => clamp01(defaultProgress))
  const [internalPlaying, setInternalPlaying] = React.useState(false)
  const [hovered, setHovered] = React.useState<number | null>(null)

  const bands = React.useMemo(() => (values?.length ? values.map(clamp01) : sampleValues()), [values])
  const progress = clamp01(progressProp ?? internalProgress)
  const playing = playingProp ?? internalPlaying
  const chartHeight = size === "sm" ? "h-20" : size === "lg" ? "h-32" : "h-24"

  const setProgress = (next: number) => {
    const clamped = clamp01(next)
    setInternalProgress(clamped)
    onProgressChange?.(clamped)
  }

  const togglePlaying = () => {
    const next = !playing
    setInternalPlaying(next)
    onPlayingChange?.(next)
  }

  const activeBand = hovered !== null ? bands[hovered] : undefined
  const activeLabel =
    hovered !== null && activeBand !== undefined
      ? `${formatHz(bandHz(hovered, bands.length))} - ${Math.round(activeBand * 100)}%`
      : `${Math.round(progress * 100)}% played`

  return (
    <div data-slot="audio-spectrum" className={cn(audioSpectrumVariants({ variant, size }), className)} {...props}>
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="truncate text-sm font-normal text-foreground">{title}</p>
        <p className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {duration ? `${formatTime(progress * duration)} / ${formatTime(duration)}` : activeLabel}
        </p>
      </div>

      <div className="flex min-w-0 items-center gap-3">
        <Button
          type="button"
          size="icon"
          variant="outline"
          aria-label={playing ? "Pause spectrum" : "Play spectrum"}
          aria-pressed={playing || undefined}
          onClick={togglePlaying}
          className="size-11 shrink-0 transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] active:scale-[0.97] motion-reduce:transition-none"
        >
          {playing ? <Pause size={16} weight="light" aria-hidden /> : <Play size={16} weight="light" aria-hidden />}
        </Button>

        <div className="min-w-0 flex-1">
          <div
            role="group"
            aria-label={label}
            data-slot="audio-spectrum-bars"
            className={cn("relative flex w-full min-w-0 items-end gap-[3px] border-b border-border/35", chartHeight)}
          >
            {bands.map((value, index) => {
              const bandProgress = bands.length > 1 ? index / (bands.length - 1) : 0
              const played = bandProgress <= progress
              const hz = bandHz(index, bands.length)
              const bandLabel = `${formatHz(hz)}, ${Math.round(value * 100)} percent`
              return (
                <button
                  key={index}
                  type="button"
                  data-slot="audio-spectrum-bar"
                  data-played={played || undefined}
                  title={bandLabel}
                  aria-label={bandLabel}
                  onMouseEnter={() => {
                    setHovered(index)
                    onBandHover?.(index, value)
                  }}
                  onFocus={() => {
                    setHovered(index)
                    onBandHover?.(index, value)
                  }}
                  onBlur={() => setHovered(null)}
                  onClick={() => setProgress(bandProgress)}
                  className="flex h-full min-w-0 flex-1 items-end justify-center rounded-sm bg-transparent transition-opacity duration-150 ease-[var(--ease-snappy)] hover:opacity-80 focus-visible:bg-brand/10 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:opacity-60 motion-reduce:transition-none"
                >
                  <span
                    aria-hidden
                    className={cn(
                      "w-full max-w-2 rounded-t-sm transition-[height,background-color] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                      played ? "bg-brand" : "bg-muted-foreground/35",
                      playing && played && "s02-breathe",
                    )}
                    style={{
                      height: `${Math.max(6, value * 96)}%`,
                      animationDelay: playing ? `${(index % 6) * 30}ms` : undefined,
                    }}
                  />
                </button>
              )
            })}
            <span
              aria-hidden
              data-slot="audio-spectrum-playhead"
              className="pointer-events-none absolute top-0 bottom-0 w-px bg-foreground transition-[left] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
              style={{ left: `${progress * 100}%` }}
            />
          </div>

          <div className="mt-1.5 flex items-center justify-between font-dotmatrix text-xs text-muted-foreground tabular-nums">
            <span>20 HZ</span>
            <span aria-live="polite" className="truncate">
              {activeLabel}
            </span>
            <span>20 KHZ</span>
          </div>
        </div>
      </div>

      {children}
    </div>
  )
}

export { AudioSpectrum }
