import * as React from "react"
import { FilmStripIcon as FilmStrip } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Slider } from "../slider/slider"
import { videoScrubberVariants, type VideoScrubberVariantProps } from "./video-scrubber.variants"
import type { VideoScrubberFrame, VideoScrubberProps } from "./video-scrubber.types"

function clamp(value: number, min: number, max: number) {
  return Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : min
}

function formatTime(totalSeconds: number) {
  const seconds = Math.max(0, Math.floor(totalSeconds))
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`
}

function sliderValue(value: number | readonly number[]) {
  return Array.isArray(value) ? (value[0] ?? 0) : value
}

function VideoScrubber({
  className,
  variant = "default",
  size = "md",
  title = "Scrub",
  frames: framesProp,
  duration = 60,
  position: positionProp,
  defaultPosition = 0,
  onPositionChange,
  onFrameHover,
  disabled = false,
  children,
  ...props
}: VideoScrubberProps & VideoScrubberVariantProps) {
  const [internalPosition, setInternalPosition] = React.useState(defaultPosition)
  const [hovered, setHovered] = React.useState<number | null>(null)

  const safeDuration = Math.max(0, duration)
  const position = clamp(positionProp ?? internalPosition, 0, Math.max(safeDuration, 0))

  const frames = React.useMemo<VideoScrubberFrame[]>(() => {
    if (framesProp?.length) return framesProp
    return Array.from({ length: 8 }, (_, index) => ({
      label: `Frame ${index + 1}`,
      time: safeDuration > 0 && index > 0 ? Math.round((index / 7) * safeDuration) : 0,
    }))
  }, [framesProp, safeDuration])

  const frameTime = (frame: VideoScrubberFrame, index: number) =>
    clamp(
      frame.time ?? (frames.length > 1 ? (index / (frames.length - 1)) * safeDuration : 0),
      0,
      Math.max(safeDuration, 0),
    )

  let activeIndex = 0
  frames.forEach((frame, index) => {
    if (frameTime(frame, index) <= position) activeIndex = index
  })

  const shownIndex = hovered ?? activeIndex
  const shownFrame = frames[shownIndex]

  const setPosition = (next: number) => {
    const clamped = clamp(next, 0, Math.max(safeDuration, 0))
    setInternalPosition(clamped)
    onPositionChange?.(clamped)
  }

  return (
    <div
      data-slot="video-scrubber"
      data-position={Math.round(position)}
      data-active-frame={activeIndex}
      className={cn(videoScrubberVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-baseline justify-between gap-3">
        <p className="flex min-w-0 items-center gap-2 text-sm font-normal text-foreground">
          <FilmStrip size={16} weight="light" aria-hidden className="shrink-0 text-brand" />
          <span className="truncate">{title}</span>
        </p>
        <p className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {formatTime(position)} / {formatTime(safeDuration)}
        </p>
      </div>

      <div className="relative">
        <div
          role="group"
          aria-label="Video frames"
          className="flex gap-1.5 overflow-x-auto overscroll-contain pb-1 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          tabIndex={0}
        >
          {frames.map((frame, index) => {
            const time = frameTime(frame, index)
            const label = `${frame.label ?? `Frame ${index + 1}`} at ${formatTime(time)}`
            const isActive = index === activeIndex
            return (
              <button
                key={frame.id ?? `${index}-${label}`}
                type="button"
                data-slot="video-scrubber-frame"
                data-active={isActive || undefined}
                title={label}
                aria-label={`Seek to ${label}`}
                aria-pressed={isActive || undefined}
                disabled={disabled}
                onMouseEnter={() => {
                  setHovered(index)
                  onFrameHover?.(frame, index)
                }}
                onFocus={() => {
                  setHovered(index)
                  onFrameHover?.(frame, index)
                }}
                onBlur={() => setHovered(null)}
                onMouseLeave={() => setHovered((current) => (current === index ? null : current))}
                onClick={() => setPosition(time)}
                style={{ animationDelay: `${Math.min(index * 30, 90)}ms` }}
                className={cn(
                  "relative aspect-video min-h-11 w-24 shrink-0 overflow-hidden rounded-lg border border-border/35 transition-[border-color,opacity,transform] duration-150 ease-[var(--ease-snappy)] hover:-translate-y-0.5 hover:opacity-90 focus-visible:-translate-y-0.5 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 motion-safe:[animation:s02-fade-in_200ms_var(--ease-smooth)_both] motion-reduce:transform-none motion-reduce:animate-none motion-reduce:active:scale-100 sm:w-28",
                  isActive ? "border-brand ring-2 ring-brand/40" : "bg-muted",
                )}
              >
                {frame.src ? (
                  <img src={frame.src} alt={frame.alt ?? ""} className="size-full object-cover" />
                ) : (
                  <span aria-hidden className="flex size-full items-center justify-center bg-muted text-muted-foreground">
                    <FilmStrip size={20} weight="light" />
                  </span>
                )}
                <span className="absolute right-1 bottom-1 rounded-sm bg-background/85 px-1 font-dotmatrix text-[0.625rem] text-foreground tabular-nums">
                  {formatTime(time)}
                </span>
              </button>
            )
          })}
        </div>

        <div className="absolute right-2 bottom-3 left-2 rounded-lg border border-border/35 bg-card/95 px-3 py-1.5 shadow-[var(--shadow-surface)]">
          <Slider
            value={[position]}
            min={0}
            max={Math.max(safeDuration, 1)}
            step={1}
            disabled={disabled}
            aria-label="Seek video"
            onValueChange={(value) => setPosition(sliderValue(value))}
          />
        </div>
      </div>

      <p aria-live="polite" className="truncate font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {shownFrame ? (
          <span
            key={shownIndex}
            className="inline-block motion-safe:[animation:s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
          >
            {`${shownFrame.label ?? `Frame ${shownIndex + 1}`} - ${formatTime(frameTime(shownFrame, shownIndex))}`}
          </span>
        ) : (
          "No frames"
        )}
      </p>

      {children}
    </div>
  )
}

export { VideoScrubber }
