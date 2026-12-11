import * as React from "react"
import {
  CornersOutIcon as CornersOut,
  PauseIcon as Pause,
  PlayIcon as Play,
  SpeakerHighIcon as SpeakerHigh,
  SpeakerSlashIcon as SpeakerSlash,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Progress } from "../progress/progress"
import type { VideoPreviewProps } from "./video-preview.types"
import {
  videoPreviewVariants,
  type VideoPreviewVariantProps,
} from "./video-preview.variants"

const TICK_MS = 250
const TICK_SECONDS = TICK_MS / 1000
const SEEK_STEP_SECONDS = 5
const EQUALIZER_HEIGHTS = [38, 64, 52, 82, 58]

function clampTime(value: number, duration: number) {
  if (!Number.isFinite(value) || value < 0) return 0
  return Math.min(value, Math.max(0, duration))
}

function formatTime(totalSeconds: number) {
  const safe = Math.max(0, Math.floor(totalSeconds))
  const minutes = Math.floor(safe / 60)
  const seconds = safe % 60
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
}

function VideoPreview({
  title = "Generated clip preview",
  meta,
  badge,
  posterLabel = "1280×720 · 16:9",
  duration = 96,
  defaultTime = 0,
  playing: playingProp,
  defaultPlaying = false,
  onPlayingChange,
  muted: mutedProp,
  defaultMuted = false,
  onMutedChange,
  onSeek,
  onFullscreen,
  children,
  variant,
  size,
  className,
  ...props
}: VideoPreviewProps & VideoPreviewVariantProps) {
  const durationSeconds = Math.max(0, duration)
  const thumbRef = React.useRef<HTMLDivElement>(null)

  const [internalPlaying, setInternalPlaying] = React.useState(defaultPlaying)
  const [internalMuted, setInternalMuted] = React.useState(defaultMuted)
  const [elapsed, setElapsed] = React.useState(() =>
    clampTime(defaultTime, durationSeconds),
  )
  const [reduceMotion, setReduceMotion] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  )

  const playing = playingProp ?? internalPlaying
  const muted = mutedProp ?? internalMuted
  const ended = durationSeconds > 0 && elapsed >= durationSeconds
  const percent =
    durationSeconds > 0 ? (elapsed / durationSeconds) * 100 : 0
  const badgeLabel =
    badge ?? (ended && !playing ? "Ended" : playing ? "Playing" : "Preview")

  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduceMotion(query.matches)
    function onChange(event: MediaQueryListEvent) {
      setReduceMotion(event.matches)
    }
    query.addEventListener("change", onChange)
    return () => query.removeEventListener("change", onChange)
  }, [])

  React.useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => {
      setElapsed((current) =>
        clampTime(current + TICK_SECONDS, durationSeconds),
      )
    }, TICK_MS)
    return () => window.clearInterval(id)
  }, [playing, durationSeconds])

  React.useEffect(() => {
    if (playing && durationSeconds > 0 && elapsed >= durationSeconds) {
      setPlaying(false)
    }
    // setPlaying is a stable callback; only the clock/state pair drives this.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, elapsed, durationSeconds])

  function setPlaying(next: boolean) {
    if (playingProp === undefined) setInternalPlaying(next)
    onPlayingChange?.(next)
  }

  function setMuted(next: boolean) {
    if (mutedProp === undefined) setInternalMuted(next)
    onMutedChange?.(next)
  }

  function handleTogglePlay() {
    // Pressing play on a finished clip restarts from zero.
    if (!playing && ended) setElapsed(0)
    setPlaying(!playing)
  }

  function handleToggleMute() {
    setMuted(!muted)
  }

  function seekTo(next: number) {
    const clamped = clampTime(next, durationSeconds)
    setElapsed(clamped)
    onSeek?.(clamped)
  }

  function handleSeekClick(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    if (rect.width <= 0 || durationSeconds <= 0) return
    const ratio = clampTime(
      (event.clientX - rect.left) / rect.width,
      1,
    )
    seekTo(ratio * durationSeconds)
  }

  function handleSeekKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    switch (event.key) {
      case "ArrowRight":
        event.preventDefault()
        seekTo(elapsed + SEEK_STEP_SECONDS)
        break
      case "ArrowLeft":
        event.preventDefault()
        seekTo(elapsed - SEEK_STEP_SECONDS)
        break
      case "Home":
        event.preventDefault()
        seekTo(0)
        break
      case "End":
        event.preventDefault()
        seekTo(durationSeconds)
        break
      default:
        break
    }
  }

  function handleFullscreen() {
    if (onFullscreen) {
      onFullscreen()
      return
    }
    const element = thumbRef.current
    if (!element || typeof element.requestFullscreen !== "function") return
    try {
      const result = element.requestFullscreen() as unknown
      if (result instanceof Promise) {
        void result.catch(() => undefined)
      }
    } catch {
      // Fullscreen is unavailable in this context (iframe/permission) —
      // the preview itself keeps working without it.
    }
  }

  const animateEqualizer = playing && !reduceMotion

  return (
    <div
      data-slot="video-preview"
      data-playing={playing || undefined}
      data-muted={muted || undefined}
      data-ended={ended || undefined}
      className={cn(videoPreviewVariants({ variant, size }), className)}
      {...props}
    >
      <div
        ref={thumbRef}
        data-slot="video-preview-thumb"
        className="relative aspect-video w-full overflow-hidden rounded-lg border border-border/35 bg-muted [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:16px_16px]"
      >
        <div
          aria-hidden
          className="absolute inset-0 flex items-center justify-center px-6"
        >
          <div className="flex flex-col items-center gap-2.5 text-center">
            <span className="flex h-10 items-end gap-1">
              {EQUALIZER_HEIGHTS.map((height, index) => (
                <span
                  key={index}
                  className={cn(
                    "w-1.5 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)]",
                    playing ? "bg-brand" : "bg-muted-foreground/50",
                    animateEqualizer && "s02-breathe",
                  )}
                  style={{
                    height: `${height}%`,
                    animationDelay: animateEqualizer
                      ? `${index * 120}ms`
                      : undefined,
                  }}
                />
              ))}
            </span>
            <span className="font-dotmatrix text-[0.7rem] tracking-widest text-muted-foreground uppercase tabular-nums">
              {posterLabel}
            </span>
          </div>
        </div>

        {children ? (
          <div className="absolute inset-0 px-3 pt-11 pb-3">{children}</div>
        ) : null}

        <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-2.5">
          <Badge
            variant="secondary"
            className="gap-1.5 font-dotmatrix text-[0.65rem] tracking-widest uppercase"
          >
            <span
              aria-hidden
              className={cn(
                "size-1.5 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                playing ? "bg-rx-emerald" : "bg-muted-foreground/60",
                playing && !reduceMotion && "s02-breathe",
              )}
            />
            {badgeLabel}
          </Badge>
          <span
            aria-hidden
            className="shrink-0 rounded-md border border-border/35 bg-card px-2 py-1 font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums"
          >
            {formatTime(durationSeconds)}
          </span>
        </div>

        <div className="absolute inset-0 z-10 flex items-center justify-center">
          <Button
            type="button"
            size="icon-lg"
            aria-label={playing ? "Pause preview" : "Play preview"}
            aria-pressed={playing}
            onClick={handleTogglePlay}
            className={cn(
              "size-12 rounded-full shadow-[var(--shadow-card)] transition-[transform,opacity] duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-95 motion-reduce:transition-none",
              playing && "opacity-90 hover:opacity-100",
            )}
          >
            {playing ? (
              <Pause size={20} weight="light" aria-hidden />
            ) : (
              <Play size={20} weight="fill" aria-hidden />
            )}
          </Button>
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-1 px-0.5">
        <div className="flex items-center gap-2">
          <p className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
            {title}
          </p>
          {meta ? (
            <span className="shrink-0 font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
              {meta}
            </span>
          ) : null}
        </div>

        <div className="flex items-center gap-2">
          <span
            data-slot="video-preview-time"
            className="shrink-0 font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums"
          >
            {formatTime(elapsed)} / {formatTime(durationSeconds)}
          </span>

          <div
            role="slider"
            tabIndex={0}
            aria-label="Seek preview"
            aria-valuemin={0}
            aria-valuemax={Math.round(durationSeconds)}
            aria-valuenow={Math.round(elapsed)}
            aria-valuetext={`${formatTime(elapsed)} of ${formatTime(durationSeconds)}`}
            onClick={handleSeekClick}
            onKeyDown={handleSeekKeyDown}
            className="flex h-11 min-w-0 flex-1 cursor-pointer items-center rounded-full outline-none transition-shadow duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 sm:h-7 [&_[data-slot='progress-indicator']]:bg-brand"
          >
            <Progress
              value={percent}
              aria-label="Playback progress"
              className="pointer-events-none w-full gap-0"
            />
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={muted ? "Unmute preview" : "Mute preview"}
            aria-pressed={muted}
            onClick={handleToggleMute}
            className="size-11 shrink-0 focus-visible:ring-3 focus-visible:ring-ring/50 sm:size-9"
          >
            {muted ? (
              <SpeakerSlash size={16} weight="light" aria-hidden />
            ) : (
              <SpeakerHigh size={16} weight="light" aria-hidden />
            )}
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Fullscreen preview"
            onClick={handleFullscreen}
            className="size-11 shrink-0 focus-visible:ring-3 focus-visible:ring-ring/50 sm:size-9"
          >
            <CornersOut size={16} weight="light" aria-hidden />
          </Button>
        </div>
      </div>
    </div>
  )
}

export { VideoPreview }
