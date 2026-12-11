import * as React from "react"
import { PauseIcon as Pause, PlayIcon as Play } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Progress } from "../progress/progress"
import { audioCardVariants, type AudioCardVariantProps } from "./audio-card.variants"
import type { AudioCardProps } from "./audio-card.types"

const DEFAULT_WAVEFORM: readonly number[] = Array.from({ length: 44 }, (_, i) => {
  const a = 0.42 + 0.34 * Math.abs(Math.sin(i * 0.62))
  const b = 0.18 * Math.abs(Math.cos(i * 0.23))
  return Math.min(1, Math.max(0.12, a + b - 0.08))
})

const WAVEFORM_HEIGHTS: Record<string, string> = {
  sm: "h-10",
  md: "h-12",
  lg: "h-14",
}

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min
  return Math.min(max, Math.max(min, value))
}

function normalizeWaveform(waveform: readonly number[] | undefined): readonly number[] {
  if (!waveform || waveform.length === 0) return DEFAULT_WAVEFORM
  return waveform.map((value) =>
    Number.isFinite(value) ? clamp(value, 0.06, 1) : 0.12
  )
}

/** Formats a position/duration in seconds as `m:ss` (or `h:mm:ss` past an hour). */
function formatAudioCardTime(seconds: number): string {
  const total = Math.max(0, Math.floor(seconds))
  const hours = Math.floor(total / 3600)
  const minutes = Math.floor((total % 3600) / 60)
  const secs = total % 60
  const pad = (n: number) => String(n).padStart(2, "0")
  return hours > 0 ? `${hours}:${pad(minutes)}:${pad(secs)}` : `${minutes}:${pad(secs)}`
}

function AudioCard({
  title,
  subtitle,
  kind = "Audio",
  waveform,
  duration = 0,
  playing: controlledPlaying,
  defaultPlaying = false,
  currentTime: controlledTime,
  defaultCurrentTime = 0,
  onPlayingChange,
  onCurrentTimeChange,
  onSeek,
  onEnded,
  disabled = false,
  variant,
  size = "md",
  className,
  children,
  ...props
}: AudioCardProps & AudioCardVariantProps) {
  const safeDuration = Number.isFinite(duration) && duration > 0 ? duration : 0
  const bars = React.useMemo(() => normalizeWaveform(waveform), [waveform])

  const [internalPlaying, setInternalPlaying] = React.useState(defaultPlaying)
  const [internalTime, setInternalTime] = React.useState(() =>
    clamp(defaultCurrentTime, 0, safeDuration)
  )

  const isControlledTime = controlledTime !== undefined
  const time = isControlledTime ? clamp(controlledTime, 0, safeDuration) : clamp(internalTime, 0, safeDuration)
  const isPlaying = (controlledPlaying ?? internalPlaying) && !disabled && safeDuration > 0
  const ratio = safeDuration > 0 ? clamp(time / safeDuration, 0, 1) : 0
  const percent = Math.round(ratio * 100)
  const canPlay = !disabled && safeDuration > 0

  const callbacksRef = React.useRef({
    onPlayingChange,
    onCurrentTimeChange,
    onSeek,
    onEnded,
  })
  React.useEffect(() => {
    callbacksRef.current = { onPlayingChange, onCurrentTimeChange, onSeek, onEnded }
  }, [onPlayingChange, onCurrentTimeChange, onSeek, onEnded])

  const timeRef = React.useRef(time)
  timeRef.current = time

  const setPlaying = React.useCallback(
    (next: boolean) => {
      if (controlledPlaying === undefined) setInternalPlaying(next)
      callbacksRef.current.onPlayingChange?.(next)
    },
    [controlledPlaying]
  )

  const seekTo = React.useCallback(
    (seconds: number, { ended = false }: { ended?: boolean } = {}) => {
      const next = clamp(seconds, 0, safeDuration)
      timeRef.current = next
      if (!isControlledTime) setInternalTime(next)
      callbacksRef.current.onCurrentTimeChange?.(next)
      callbacksRef.current.onSeek?.(next)
      if (ended && safeDuration > 0) {
        setPlaying(false)
        callbacksRef.current.onEnded?.()
      }
      return next
    },
    [isControlledTime, safeDuration, setPlaying]
  )

  // Simulated playback: no audio element is loaded. The tick advances the
  // position in 250ms steps; transitions collapse under reduced motion via
  // the motion-reduce utilities on the bars and cursor.
  React.useEffect(() => {
    if (!isPlaying) return
    const id = window.setInterval(() => {
      const next = clamp(timeRef.current + 0.25, 0, safeDuration)
      timeRef.current = next
      if (!isControlledTime) setInternalTime(next)
      callbacksRef.current.onCurrentTimeChange?.(next)
      if (next >= safeDuration) {
        setPlaying(false)
        callbacksRef.current.onEnded?.()
      }
    }, 250)
    return () => window.clearInterval(id)
  }, [isPlaying, safeDuration, isControlledTime, setPlaying])

  const handleToggle = () => {
    if (!canPlay) return
    if (isPlaying) {
      setPlaying(false)
      return
    }
    if (time >= safeDuration) {
      timeRef.current = 0
      if (!isControlledTime) setInternalTime(0)
      callbacksRef.current.onCurrentTimeChange?.(0)
    }
    setPlaying(true)
  }

  const handleWaveformClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!canPlay) return
    const rect = event.currentTarget.getBoundingClientRect()
    let nextRatio: number
    if (rect.width > 0) {
      nextRatio = clamp((event.clientX - rect.left) / rect.width, 0, 1)
    } else {
      // jsdom and other layout-free environments report a zero rect; fall
      // back to the clicked bar so seeking stays testable and deterministic.
      const bar = (event.target as HTMLElement).closest<HTMLElement>("[data-bar-index]")
      const index = bar ? Number(bar.dataset.barIndex) : 0
      nextRatio = bars.length > 0 ? (index + 0.5) / bars.length : 0
    }
    seekTo(nextRatio * safeDuration, { ended: nextRatio >= 1 })
  }

  const handleWaveformKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!canPlay) return
    const step = event.shiftKey ? 1 : 5
    switch (event.key) {
      case "ArrowRight":
        event.preventDefault()
        seekTo(time + step)
        break
      case "ArrowLeft":
        event.preventDefault()
        seekTo(time - step)
        break
      case "Home":
        event.preventDefault()
        seekTo(0)
        break
      case "End":
        event.preventDefault()
        seekTo(safeDuration, { ended: true })
        break
      default:
        break
    }
  }

  const statusLabel = isPlaying
    ? "Playing"
    : time > 0 && time < safeDuration
      ? "Paused"
      : time >= safeDuration && safeDuration > 0
        ? "Ended"
        : "Ready"

  return (
    <div
      data-slot="audio-card"
      data-playing={isPlaying || undefined}
      data-disabled={disabled || undefined}
      className={cn(audioCardVariants({ variant, size }), disabled && "opacity-60", className)}
      {...props}
    >
      <div className="flex min-w-0 items-start gap-3">
        <Button
          type="button"
          variant="default"
          size="icon-lg"
          disabled={!canPlay}
          aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
          aria-pressed={isPlaying}
          onClick={handleToggle}
          className="mt-0.5 min-h-11 min-w-11 shrink-0 rounded-full focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {isPlaying ? (
            <Pause size={16} weight="light" aria-hidden />
          ) : (
            <Play size={16} weight="light" aria-hidden />
          )}
        </Button>

        <div className="min-w-0 flex-1">
          <p className="text-sm leading-snug font-normal break-words text-foreground">{title}</p>
          {subtitle ? (
            <p className="mt-0.5 truncate text-xs font-normal text-muted-foreground">{subtitle}</p>
          ) : null}
        </div>

        <Badge variant="outline" className="shrink-0 font-dotmatrix">
          {kind}
        </Badge>
      </div>

      <div
        role="slider"
        tabIndex={canPlay ? 0 : -1}
        aria-label={`${title} progress`}
        aria-valuemin={0}
        aria-valuemax={Math.round(safeDuration)}
        aria-valuenow={Math.round(time)}
        aria-valuetext={`${formatAudioCardTime(time)} of ${formatAudioCardTime(safeDuration)}`}
        aria-disabled={!canPlay || undefined}
        data-slot="audio-card-waveform"
        onClick={handleWaveformClick}
        onKeyDown={handleWaveformKeyDown}
        className={cn(
          "s02-list-in group/waveform relative flex min-h-11 w-full cursor-pointer items-center gap-[3px] rounded-lg px-1 outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50",
          WAVEFORM_HEIGHTS[size ?? "md"] ?? WAVEFORM_HEIGHTS.md,
          !canPlay && "cursor-default"
        )}
      >
        {bars.map((amp, index) => {
          const played = ratio > 0 && index < ratio * bars.length
          return (
            <span
              key={index}
              aria-hidden
              data-bar-index={index}
              data-played={played || undefined}
              style={{ height: `${Math.max(14, amp * 100)}%` }}
              className={cn(
                "min-w-0 flex-1 rounded-full transition-[background-color,height] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                played
                  ? "bg-brand"
                  : "bg-muted-foreground/35 group-hover/waveform:bg-muted-foreground/55"
              )}
            />
          )
        })}
        <span
          aria-hidden
          data-slot="audio-card-cursor"
          style={{ left: `${ratio * 100}%` }}
          className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 rounded-full bg-brand transition-[left] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
        />
      </div>

      <Progress
        aria-hidden
        value={percent}
        max={100}
        className="w-full flex-nowrap gap-0 [&_[data-slot=progress-indicator]]:bg-brand"
      />

      <div className="flex items-center justify-between gap-3">
        <span
          data-slot="audio-card-current-time"
          className="font-dotmatrix text-xs text-foreground tabular-nums"
        >
          {formatAudioCardTime(time)}
        </span>
        <span className="inline-flex items-center gap-1.5 text-xs font-normal text-muted-foreground">
          <span
            aria-hidden
            className={cn(
              "size-1.5 shrink-0 rounded-full",
              isPlaying
                ? "animate-pulse bg-rx-emerald motion-reduce:animate-none"
                : "bg-muted-foreground/40"
            )}
          />
          {statusLabel}
        </span>
        <span
          data-slot="audio-card-duration"
          className="font-dotmatrix text-xs text-muted-foreground tabular-nums"
        >
          {formatAudioCardTime(safeDuration)}
        </span>
      </div>

      {children ? <div className="text-xs font-normal text-muted-foreground">{children}</div> : null}
    </div>
  )
}

export { AudioCard }
