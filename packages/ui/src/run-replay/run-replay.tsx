import * as React from "react"
import {
  ClockCounterClockwiseIcon as ClockCounterClockwise,
  PauseIcon as Pause,
  PlayIcon as Play,
  SkipBackIcon as SkipBack,
} from "@kumi/icons"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { AgentStatusPill, AgentSurfaceHeader } from "../agent-ui"
import { cn } from "@kumi/utils"
import { runReplayVariants, type RunReplayVariantProps } from "./run-replay.variants"
import type { RunReplayProps } from "./run-replay.types"

function formatTime(totalSeconds: number) {
  const safe = Math.max(0, Math.round(totalSeconds))
  const minutes = Math.floor(safe / 60)
  const seconds = safe % 60
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
}

function RunReplay({
  durationSeconds = 90,
  initialPosition = 0,
  markers = [],
  title = "Run replay",
  subtitle,
  onScrub,
  onPlayingChange,
  className,
  variant,
  size,
  ...props
}: RunReplayProps & RunReplayVariantProps) {
  const duration = Math.max(1, Math.round(durationSeconds))
  const clamp = React.useCallback(
    (next: number) => Math.min(duration, Math.max(0, Math.round(next))),
    [duration],
  )
  const [position, setPosition] = React.useState(() => clamp(initialPosition))
  const [playing, setPlaying] = React.useState(false)

  const setPlayingState = React.useCallback(
    (next: boolean) => {
      setPlaying(next)
      onPlayingChange?.(next)
    },
    [onPlayingChange],
  )

  React.useEffect(() => {
    if (!playing) return
    // Playback only ever starts from an explicit Play press — never autoplayed —
    // so it stays within reduced-motion expectations.
    const timer = window.setInterval(() => {
      setPosition((current) => {
        const next = current + 1
        if (next >= duration) {
          window.clearInterval(timer)
          setPlayingState(false)
          return duration
        }
        return next
      })
    }, 500)
    return () => window.clearInterval(timer)
  }, [playing, duration, setPlayingState])

  function scrub(next: number) {
    const clamped = clamp(next)
    setPosition(clamped)
    onScrub?.(clamped)
  }

  function togglePlay() {
    if (playing) {
      setPlayingState(false)
      return
    }
    if (position >= duration) scrub(0)
    setPlayingState(true)
  }

  const progressPct = duration > 0 ? (position / duration) * 100 : 0

  return (
    <section
      data-slot="run-replay"
      data-playing={playing}
      data-position={position}
      aria-label={title}
      className={cn(runReplayVariants({ variant, size }), className)}
      {...props}
    >
      <AgentSurfaceHeader
        icon={<ClockCounterClockwise size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={<AgentStatusPill status={playing ? "running" : "paused"} label={playing ? "Playing" : "Paused"} />}
      />

      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <p aria-live={playing ? "off" : "polite"} className="font-dotmatrix text-sm text-foreground tabular-nums">
          {formatTime(position)}
          <span className="text-muted-foreground"> / {formatTime(duration)}</span>
        </p>
        <Badge variant="outline" className="font-dotmatrix text-[0.65rem] tabular-nums">
          {Math.round(progressPct)}%
        </Badge>
      </div>

      <div aria-hidden className="relative h-1 w-full overflow-hidden rounded-full bg-muted">
        <span
          className="absolute inset-y-0 left-0 rounded-full bg-brand transition-[width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
          style={{ width: `${progressPct}%` }}
        />
        {markers.map((marker, index) => (
          <span
            key={marker.id ?? `${marker.label}-${index}`}
            className="absolute top-0 bottom-0 w-px bg-brand/40"
            style={{ left: `${(clamp(marker.at) / duration) * 100}%` }}
          />
        ))}
      </div>

      <div className="flex min-w-0 items-center gap-2">
        <Button
          type="button"
          size="icon-sm"
          variant="ghost"
          aria-label="Back to start"
          disabled={position === 0}
          onClick={() => scrub(0)}
          className="min-h-9 max-sm:min-h-11 sm:min-h-7"
        >
          <SkipBack size={15} weight="light" aria-hidden />
        </Button>
        <Button
          type="button"
          size="sm"
          aria-label={playing ? "Pause replay" : "Play replay"}
          aria-pressed={playing}
          onClick={togglePlay}
          className="min-h-9 gap-1.5 max-sm:min-h-11 sm:min-h-7"
        >
          <span
            key={playing ? "pause" : "play"}
            className="inline-flex motion-safe:animate-[s02-check-pop_240ms_var(--ease-snappy)_both] motion-reduce:animate-none"
          >
            {playing ? (
              <Pause size={13} weight="light" aria-hidden />
            ) : (
              <Play size={13} weight="fill" aria-hidden />
            )}
          </span>
          {playing ? "Pause" : "Play"}
        </Button>
        <input
          type="range"
          aria-label="Replay position"
          aria-valuetext={`${formatTime(position)} of ${formatTime(duration)}`}
          min={0}
          max={duration}
          step={1}
          value={position}
          onChange={(event) => scrub(Number(event.target.value))}
          className="min-h-9 min-w-0 flex-1 cursor-pointer accent-[var(--brand)] outline-none transition-[accent-color] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 max-sm:min-h-11 sm:min-h-7"
        />
      </div>

      {markers.length > 0 ? (
        <div className="s02-list-in flex flex-wrap gap-1.5" role="group" aria-label="Replay markers">
          {markers.map((marker, index) => {
            const at = clamp(marker.at)
            return (
              <Button
                key={marker.id ?? `${marker.label}-${index}`}
                type="button"
                size="xs"
                variant={position === at ? "secondary" : "ghost"}
                aria-pressed={position === at}
                onClick={() => scrub(at)}
                className="font-dotmatrix text-[0.62rem] tabular-nums max-sm:min-h-11"
              >
                {formatTime(at)} · {marker.label}
              </Button>
            )
          })}
        </div>
      ) : null}
    </section>
  )
}

export { RunReplay }
